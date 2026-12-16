import pLimit from 'p-limit';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { assertSafePublicUrl, normalizeUrl } from '../utils/url.utils';
import { inspectRobotsAndSitemap, RobotsAndSitemapResult } from './robots.service';
import { fetchPageWithRedirects, FetchPageResult } from './fetcher.service';
import { parseHtmlDocument, ParsedPageData } from './parser.service';

export interface CrawledPageContext {
  pageId: string;
  fetchResult: FetchPageResult;
  parsed: ParsedPageData | null;
}

export interface CrawlExecutionResult {
  robotsInfo: RobotsAndSitemapResult;
  pages: CrawledPageContext[];
  allDiscoveredLinks: { sourceUrl: string; destinationUrl: string; anchorText: string; isInternal: boolean }[];
}

export async function runWebsiteCrawl(
  auditId: string,
  targetUrl: string,
  maxPages: number,
  maxDepth: number
): Promise<CrawlExecutionResult> {
  const safeUrl = await assertSafePublicUrl(targetUrl);
  const startNormalized = normalizeUrl(safeUrl.toString()) || safeUrl.toString();

  await prisma.audit.update({
    where: { id: auditId },
    data: {
      status: 'CRAWLING',
      progress: 5,
      currentStage: 'Checking robots.txt and sitemap.xml',
      startedAt: new Date(),
    },
  });

  const robotsInfo = await inspectRobotsAndSitemap(startNormalized, 8000);

  const visited = new Set<string>([startNormalized]);
  const queue: { url: string; depth: number }[] = [{ url: startNormalized, depth: 0 }];

  for (const smUrl of robotsInfo.sitemapUrls.slice(0, 5)) {
    if (!visited.has(smUrl) && visited.size < maxPages) {
      visited.add(smUrl);
      queue.push({ url: smUrl, depth: 1 });
    }
  }

  const limit = pLimit(env.CRAWL_CONCURRENCY);
  const crawledContexts: CrawledPageContext[] = [];
  const allDiscoveredLinks: {
    sourceUrl: string;
    destinationUrl: string;
    anchorText: string;
    isInternal: boolean;
  }[] = [];

  while (queue.length > 0 && crawledContexts.length < maxPages) {
    const remainingSlots = maxPages - crawledContexts.length;
    const batch = queue.splice(0, Math.min(env.CRAWL_CONCURRENCY, remainingSlots));

    await Promise.all(
      batch.map((item) =>
        limit(async () => {
          if (!robotsInfo.isAllowed(item.url)) return;

          const fetchResult = await fetchPageWithRedirects(item.url, env.CRAWL_TIMEOUT_MS);
          const parsed =
            fetchResult.html && fetchResult.statusCode > 0 && fetchResult.statusCode < 400
              ? parseHtmlDocument(fetchResult.html, fetchResult.finalUrl)
              : null;

          const savedPage = await prisma.crawledPage.create({
            data: {
              auditId,
              url: fetchResult.finalUrl,
              normalizedUrl: item.url,
              depth: item.depth,
              statusCode: fetchResult.statusCode || null,
              redirectChain: fetchResult.redirectChain as unknown as object,
              contentType: fetchResult.contentType || null,
              responseTimeMs: fetchResult.responseTimeMs,
              pageSizeBytes: fetchResult.pageSizeBytes,
              title: parsed?.title ?? null,
              metaDescription: parsed?.metaDescription ?? null,
              canonicalUrl: parsed?.canonicalUrl ?? null,
              robotsMeta: parsed?.robotsMeta ?? null,
              xRobotsTag: fetchResult.xRobotsTag ?? null,
              h1Tags: parsed?.h1Tags ?? [],
              h2Count: parsed?.h2Count ?? 0,
              wordCount: parsed?.wordCount ?? 0,
              imagesTotal: parsed?.imagesTotal ?? 0,
              imagesMissingAlt: parsed?.imagesMissingAlt ?? 0,
              internalLinks: parsed?.internalLinksCount ?? 0,
              externalLinks: parsed?.externalLinksCount ?? 0,
              hasViewport: parsed?.hasViewport ?? false,
              hasLangAttr: parsed?.hasLangAttr ?? false,
              jsonLdValid: parsed?.jsonLdValid ?? null,
            },
          });

          crawledContexts.push({ pageId: savedPage.id, fetchResult, parsed });

          if (parsed) {
            for (const link of parsed.links) {
              allDiscoveredLinks.push({
                sourceUrl: fetchResult.finalUrl,
                destinationUrl: link.url,
                anchorText: link.anchorText,
                isInternal: link.isInternal,
              });

              if (
                link.isInternal &&
                item.depth + 1 <= maxDepth &&
                !visited.has(link.url) &&
                visited.size < maxPages
              ) {
                visited.add(link.url);
                queue.push({ url: link.url, depth: item.depth + 1 });
              }
            }
          }

          const crawlPercent = Math.min(55, 10 + Math.round((crawledContexts.length / maxPages) * 45));

          await prisma.audit.update({
            where: { id: auditId },
            data: {
              pagesDiscovered: visited.size,
              pagesCrawled: crawledContexts.length,
              progress: crawlPercent,
              currentStage: `Crawled ${crawledContexts.length} of ${visited.size} discovered pages`,
            },
          });
        })
      )
    );
  }

  return { robotsInfo, pages: crawledContexts, allDiscoveredLinks };
}