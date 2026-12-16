import pLimit from 'p-limit';
import { IssueSeverity } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { CrawlExecutionResult } from '../crawler/crawler.engine';
import { assertSafePublicUrl, normalizeUrl } from '../utils/url.utils';
import { GeneratedSeoIssue } from './seo.auditor';

export interface InspectedImageItem {
  imageUrl: string;
  sourcePageUrl: string;
  altText: string | null;
  format: string;
  sizeBytes: number;
  sizeKb: number;
  status: 'OPTIMAL' | 'LEGACY_FORMAT' | 'WARNING_HEAVY' | 'CRITICAL_TOO_LARGE' | 'ERROR';
  recommendation: string;
}

export interface ImageAuditSummary {
  images: InspectedImageItem[];
  issues: GeneratedSeoIssue[];
}

const MAX_IMAGES_TO_INSPECT = 60;
const IMAGE_CONCURRENCY = 6;
const IMAGE_TIMEOUT_MS = 9000;

function detectFormatFromContentTypeAndUrl(contentType: string, url: string): string {
  const ct = contentType.toLowerCase();
  if (ct.includes('image/webp')) return 'WEBP';
  if (ct.includes('image/avif')) return 'AVIF';
  if (ct.includes('image/jpeg') || ct.includes('image/jpg')) return 'JPEG';
  if (ct.includes('image/png')) return 'PNG';
  if (ct.includes('image/svg')) return 'SVG';
  if (ct.includes('image/gif')) return 'GIF';

  const cleanPath = url.split('?')[0].toLowerCase();
  if (cleanPath.endsWith('.webp')) return 'WEBP';
  if (cleanPath.endsWith('.avif')) return 'AVIF';
  if (cleanPath.endsWith('.jpg') || cleanPath.endsWith('.jpeg')) return 'JPEG';
  if (cleanPath.endsWith('.png')) return 'PNG';
  if (cleanPath.endsWith('.svg')) return 'SVG';
  if (cleanPath.endsWith('.gif')) return 'GIF';
  return 'UNKNOWN';
}

async function probeImageAsset(
  imageUrl: string,
  sourcePageUrl: string,
  altText: string | undefined
): Promise<InspectedImageItem> {
  try {
    await assertSafePublicUrl(imageUrl);

    // Try HEAD first to read Content-Length and Content-Type quickly
    let res = await fetch(imageUrl, {
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VanguardPulseImageBot/1.0)' },
      signal: AbortSignal.timeout(IMAGE_TIMEOUT_MS),
    });

    let contentType = res.headers.get('content-type') || '';
    let contentLength = Number(res.headers.get('content-length') || '0');

    // Fallback to GET if HEAD is blocked or omits Content-Length
    if (!res.ok || contentLength === 0) {
      res = await fetch(imageUrl, {
        method: 'GET',
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VanguardPulseImageBot/1.0)' },
        signal: AbortSignal.timeout(IMAGE_TIMEOUT_MS),
      });
      contentType = res.headers.get('content-type') || contentType;
      const buf = await res.arrayBuffer();
      contentLength = buf.byteLength;
    }

    const format = detectFormatFromContentTypeAndUrl(contentType, imageUrl);
    const sizeKb = Math.round((contentLength / 1024) * 10) / 10;

    if (contentLength >= 500 * 1024) {
      return {
        imageUrl,
        sourcePageUrl,
        altText: altText ?? null,
        format,
        sizeBytes: contentLength,
        sizeKb,
        status: 'CRITICAL_TOO_LARGE',
        recommendation: `Image is ${sizeKb} KB (${format}). Compress and convert to WebP/AVIF to bring under 150 KB.`,
      };
    }

    if (contentLength >= 200 * 1024) {
      return {
        imageUrl,
        sourcePageUrl,
        altText: altText ?? null,
        format,
        sizeBytes: contentLength,
        sizeKb,
        status: 'WARNING_HEAVY',
        recommendation: `Heavy image (${sizeKb} KB, ${format}). Resize dimensions and compress to WebP to improve LCP.`,
      };
    }

    if ((format === 'PNG' || format === 'JPEG') && contentLength >= 90 * 1024) {
      return {
        imageUrl,
        sourcePageUrl,
        altText: altText ?? null,
        format,
        sizeBytes: contentLength,
        sizeKb,
        status: 'LEGACY_FORMAT',
        recommendation: `Serve as WebP or AVIF instead of ${format} (${sizeKb} KB) for ~30–50% smaller payload.`,
      };
    }

    return {
      imageUrl,
      sourcePageUrl,
      altText: altText ?? null,
      format,
      sizeBytes: contentLength,
      sizeKb,
      status: 'OPTIMAL',
      recommendation: 'Image size and format are well optimized.',
    };
  } catch {
    return {
      imageUrl,
      sourcePageUrl,
      altText: altText ?? null,
      format: 'UNKNOWN',
      sizeBytes: 0,
      sizeKb: 0,
      status: 'ERROR',
      recommendation: 'Unable to fetch image asset (broken URL, timeout, or hotlink protection).',
    };
  }
}

export async function runImageAssetAudit(
  auditId: string,
  crawlResult: CrawlExecutionResult
): Promise<ImageAuditSummary> {
  const uniqueImages = new Map<
    string,
    { sourcePageUrl: string; pageId: string; altText: string | undefined }
  >();

  for (const ctx of crawlResult.pages) {
    if (!ctx.parsed) continue;
    for (const img of ctx.parsed.imageDetails) {
      if (!img.src || img.src.startsWith('data:')) continue;
      const resolved = normalizeUrl(img.src, ctx.fetchResult.finalUrl);
      if (resolved && !uniqueImages.has(resolved)) {
        uniqueImages.set(resolved, {
          sourcePageUrl: ctx.fetchResult.finalUrl,
          pageId: ctx.pageId,
          altText: img.alt,
        });
      }
    }
  }

  const targets = Array.from(uniqueImages.entries()).slice(0, MAX_IMAGES_TO_INSPECT);
  const limit = pLimit(IMAGE_CONCURRENCY);

  const inspected = await Promise.all(
    targets.map(([imgUrl, meta]) =>
      limit(() => probeImageAsset(imgUrl, meta.sourcePageUrl, meta.altText))
    )
  );

  const issues: GeneratedSeoIssue[] = [];

  for (const item of inspected) {
    const pageMeta = uniqueImages.get(item.imageUrl);
    if (item.status === 'CRITICAL_TOO_LARGE') {
      issues.push({
        crawledPageId: pageMeta?.pageId ?? null,
        category: 'Image Size & Format',
        code: 'IMAGE_TOO_LARGE_500KB',
        title: `Oversized image detected (${item.sizeKb} KB • ${item.format})`,
        description: `Image ${item.imageUrl} weighs ${item.sizeKb} KB in ${item.format} format, slowing page load and LCP.`,
        affectedUrl: item.sourcePageUrl,
        severity: 'HIGH' as IssueSeverity,
        explanation: 'Images over 500 KB significantly delay Largest Contentful Paint (LCP) on mobile connections.',
        recommendation: item.recommendation,
        isInconclusive: false,
      });
    } else if (item.status === 'WARNING_HEAVY') {
      issues.push({
        crawledPageId: pageMeta?.pageId ?? null,
        category: 'Image Size & Format',
        code: 'IMAGE_HEAVY_200KB',
        title: `Heavy image warning (${item.sizeKb} KB • ${item.format})`,
        description: `Image ${item.imageUrl} is ${item.sizeKb} KB (${item.format}).`,
        affectedUrl: item.sourcePageUrl,
        severity: 'MEDIUM' as IssueSeverity,
        explanation: 'Images between 200 KB and 500 KB add unnecessary bandwidth overhead.',
        recommendation: item.recommendation,
        isInconclusive: false,
      });
    } else if (item.status === 'LEGACY_FORMAT') {
      issues.push({
        crawledPageId: pageMeta?.pageId ?? null,
        category: 'Image Size & Format',
        code: 'IMAGE_LEGACY_FORMAT',
        title: `Unoptimized ${item.format} image (${item.sizeKb} KB) — convert to WebP/AVIF`,
        description: `Image ${item.imageUrl} uses ${item.format} instead of next-gen WebP or AVIF.`,
        affectedUrl: item.sourcePageUrl,
        severity: 'LOW' as IssueSeverity,
        explanation: 'Modern WebP and AVIF formats typically reduce file weight by 30–50% at equivalent visual quality.',
        recommendation: item.recommendation,
        isInconclusive: false,
      });
    }
  }

  if (issues.length > 0) {
    await prisma.sEOIssue.createMany({
      data: issues.map((iss) => ({
        auditId,
        crawledPageId: iss.crawledPageId,
        category: iss.category,
        code: iss.code,
        title: iss.title,
        description: iss.description,
        affectedUrl: iss.affectedUrl,
        severity: iss.severity,
        explanation: iss.explanation,
        recommendation: iss.recommendation,
        isInconclusive: false,
      })),
    });
  }

  return { images: inspected, issues };
}