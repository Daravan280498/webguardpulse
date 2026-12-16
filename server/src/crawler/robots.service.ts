import robotsParser from 'robots-parser';
import * as cheerio from 'cheerio';
import { assertSafePublicUrl, isSameSite, normalizeUrl } from '../utils/url.utils';

const USER_AGENT = 'VanguardPulseAuditBot';

export interface RobotsAndSitemapResult {
  robotsFound: boolean;
  robotsRaw: string | null;
  sitemapFound: boolean;
  sitemapUrls: string[];
  isAllowed: (url: string) => boolean;
}

export async function inspectRobotsAndSitemap(
  originUrl: string,
  timeoutMs = 8000
): Promise<RobotsAndSitemapResult> {
  const origin = new URL(originUrl).origin;
  const robotsUrl = `${origin}/robots.txt`;

  let robotsFound = false;
  let robotsRaw: string | null = null;
  let parser: ReturnType<typeof robotsParser> | null = null;
  const discoveredSitemaps = new Set<string>();

  try {
    await assertSafePublicUrl(robotsUrl);
    const res = await fetch(robotsUrl, {
      headers: { 'User-Agent': `${USER_AGENT}/1.0` },
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (res.ok) {
      const text = await res.text();
      if (text && !text.trim().startsWith('<!DOCTYPE')) {
        robotsFound = true;
        robotsRaw = text;
        parser = robotsParser(robotsUrl, text);
        for (const sm of parser.getSitemaps()) discoveredSitemaps.add(sm);
      }
    }
  } catch {}

  if (discoveredSitemaps.size === 0) {
    discoveredSitemaps.add(`${origin}/sitemap.xml`);
  }

  let sitemapFound = false;
  const pageUrlsFromSitemap: string[] = [];

  for (const smUrl of discoveredSitemaps) {
    try {
      await assertSafePublicUrl(smUrl);
      const res = await fetch(smUrl, {
        headers: { 'User-Agent': `${USER_AGENT}/1.0` },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (res.ok) {
        const xml = await res.text();
        if (xml.includes('<urlset') || xml.includes('<sitemapindex')) {
          sitemapFound = true;
          const $ = cheerio.load(xml, { xmlMode: true });
          $('url > loc').each((_idx, el) => {
            const loc = $(el).text().trim();
            const normalized = normalizeUrl(loc);
            if (normalized && isSameSite(normalized, origin)) {
              pageUrlsFromSitemap.push(normalized);
            }
          });
        }
      }
    } catch {}
  }

  return {
    robotsFound,
    robotsRaw,
    sitemapFound,
    sitemapUrls: Array.from(new Set(pageUrlsFromSitemap)).slice(0, 50),
    isAllowed: (targetUrl: string) => {
      if (!parser) return true;
      return parser.isAllowed(targetUrl, USER_AGENT) !== false;
    },
  };
}