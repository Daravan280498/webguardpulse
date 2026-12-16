import * as cheerio from 'cheerio';
import { isSameSite, normalizeUrl } from '../utils/url.utils';

export interface ExtractedLink {
  url: string;
  anchorText: string;
  isInternal: boolean;
}

export interface ParsedPageData {
  title: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  robotsMeta: string | null;
  h1Tags: string[];
  h2Count: number;
  headingsSequence: { level: number; text: string }[];
  wordCount: number;
  imagesTotal: number;
  imagesMissingAlt: number;
  imageDetails: { src: string; alt: string | undefined }[];
  hasViewport: boolean;
  hasLangAttr: boolean;
  hasFavicon: boolean;
  hasOpenGraph: boolean;
  hasMixedContent: boolean;
  jsonLdScripts: string[];
  jsonLdValid: boolean | null;
  links: ExtractedLink[];
  internalLinksCount: number;
  externalLinksCount: number;
}

const SKIP_EXTENSIONS = /\.(pdf|jpg|jpeg|png|gif|webp|svg|ico|css|js|zip|rar|mp4|mp3|woff2?|ttf|eot)$/i;

export function parseHtmlDocument(html: string, pageUrl: string): ParsedPageData {
  const $ = cheerio.load(html);
  const isHttps = pageUrl.startsWith('https://');

  const title = $('head > title').first().text().trim() || null;
  const metaDescription =
    $('meta[name="description"]').attr('content')?.trim() ??
    $('meta[property="og:description"]').attr('content')?.trim() ??
    null;

  const canonicalRaw = $('link[rel="canonical"]').attr('href')?.trim() || null;
  const canonicalUrl = canonicalRaw ? normalizeUrl(canonicalRaw, pageUrl) || canonicalRaw : null;
  const robotsMeta = $('meta[name="robots"]').attr('content')?.trim() || null;

  const h1Tags: string[] = [];
  $('h1').each((_i, el) => {
    h1Tags.push($(el).text().replace(/\s+/g, ' ').trim());
  });

  const h2Count = $('h2').length;

  const headingsSequence: { level: number; text: string }[] = [];
  $('h1, h2, h3, h4, h5, h6').each((_i, el) => {
    const level = Number(el.tagName.toLowerCase().replace('h', ''));
    headingsSequence.push({
      level,
      text: $(el).text().replace(/\s+/g, ' ').trim(),
    });
  });

  const bodyClone = $('body').clone();
  bodyClone.find('script, style, noscript').remove();
  const cleanText = bodyClone.text().replace(/\s+/g, ' ').trim();
  const wordCount = cleanText ? cleanText.split(' ').length : 0;

  let imagesTotal = 0;
  let imagesMissingAlt = 0;
  let hasMixedContent = false;
  const imageDetails: { src: string; alt: string | undefined }[] = [];

  $('img').each((_i, el) => {
    imagesTotal++;
    const src = $(el).attr('src') || '';
    const alt = $(el).attr('alt');
    if (alt === undefined || alt.trim() === '') imagesMissingAlt++;
    if (isHttps && src.trim().toLowerCase().startsWith('http://')) hasMixedContent = true;
    imageDetails.push({ src, alt });
  });

  if (isHttps) {
    $('script[src], link[href]').each((_i, el) => {
      const ref = ($(el).attr('src') || $(el).attr('href') || '').trim().toLowerCase();
      if (ref.startsWith('http://')) hasMixedContent = true;
    });
  }

  const hasViewport = $('meta[name="viewport"]').length > 0;
  const htmlLang = $('html').attr('lang')?.trim();
  const hasLangAttr = Boolean(htmlLang && htmlLang.length > 0);
  const hasFavicon = $('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').length > 0;
  const hasOpenGraph = $('meta[property^="og:"]').length > 0;

  const jsonLdScripts: string[] = [];
  let jsonLdValid: boolean | null = null;
  $('script[type="application/ld+json"]').each((_i, el) => {
    const raw = $(el).html()?.trim() || '';
    if (raw) jsonLdScripts.push(raw);
  });

  if (jsonLdScripts.length > 0) {
    jsonLdValid = jsonLdScripts.every((raw) => {
      try {
        const parsed = JSON.parse(raw);
        return typeof parsed === 'object' && parsed !== null && ('@context' in parsed || '@type' in parsed);
      } catch {
        return false;
      }
    });
  }

  const seenUrls = new Set<string>();
  const links: ExtractedLink[] = [];
  let internalLinksCount = 0;
  let externalLinksCount = 0;

  $('a[href]').each((_i, el) => {
    const rawHref = $(el).attr('href')?.trim();
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:')
    ) {
      return;
    }

    const normalized = normalizeUrl(rawHref, pageUrl);
    if (!normalized || seenUrls.has(normalized)) return;
    seenUrls.add(normalized);

    const internal = isSameSite(normalized, pageUrl);
    if (internal) {
      internalLinksCount++;
      if (SKIP_EXTENSIONS.test(new URL(normalized).pathname)) return;
    } else {
      externalLinksCount++;
    }

    links.push({
      url: normalized,
      anchorText: $(el).text().replace(/\s+/g, ' ').trim().slice(0, 120),
      isInternal: internal,
    });
  });

  return {
    title,
    metaDescription,
    canonicalUrl,
    robotsMeta,
    h1Tags,
    h2Count,
    headingsSequence,
    wordCount,
    imagesTotal,
    imagesMissingAlt,
    imageDetails,
    hasViewport,
    hasLangAttr,
    hasFavicon,
    hasOpenGraph,
    hasMixedContent,
    jsonLdScripts,
    jsonLdValid,
    links,
    internalLinksCount,
    externalLinksCount,
  };
}