import { CheckStatus } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { CrawlExecutionResult } from '../crawler/crawler.engine';
import { assertSafePublicUrl } from '../utils/url.utils';

export interface TechnicalCheckItem {
  checkKey: string;
  checkName: string;
  status: CheckStatus;
  details: string;
  explanation: string;
  recommendation: string;
}

export interface TechnicalSeoSummary {
  checks: TechnicalCheckItem[];
  technicalSeoScore: number;
}

async function checkHttpToHttpsRedirect(targetUrl: string): Promise<CheckStatus> {
  try {
    const parsed = new URL(targetUrl);
    const httpUrl = `http://${parsed.hostname}${parsed.pathname}`;
    await assertSafePublicUrl(httpUrl);

    const res = await fetch(httpUrl, {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(7000),
    });

    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location') || '';
      if (loc.startsWith('https://')) return 'PASSED';
      return 'WARNING';
    }
    return 'FAILED';
  } catch {
    return 'NOT_CHECKED';
  }
}

export async function runTechnicalSeoAudit(
  auditId: string,
  targetUrl: string,
  crawlResult: CrawlExecutionResult
): Promise<TechnicalSeoSummary> {
  const checks: TechnicalCheckItem[] = [];
  const pages = crawlResult.pages;
  const htmlPages = pages.filter((p) => p.parsed !== null);

  // 1. HTTPS Availability
  const isHttps = targetUrl.startsWith('https://');
  checks.push({
    checkKey: 'HTTPS_AVAILABLE',
    checkName: 'HTTPS Encryption Enabled',
    status: isHttps ? 'PASSED' : 'FAILED',
    details: isHttps
      ? 'Target site is served over encrypted HTTPS.'
      : 'Target URL uses unencrypted HTTP.',
    explanation: 'HTTPS protects user privacy, prevents content tampering, and is a confirmed Google search signal.',
    recommendation: 'Install a valid TLS/SSL certificate and serve all pages over HTTPS.',
  });

  // 2. HTTP -> HTTPS Redirect
  const redirectStatus = await checkHttpToHttpsRedirect(targetUrl);
  checks.push({
    checkKey: 'HTTP_TO_HTTPS_REDIRECT',
    checkName: 'HTTP to HTTPS Redirect',
    status: redirectStatus,
    details:
      redirectStatus === 'PASSED'
        ? 'Plain HTTP requests automatically redirect (301/308) to HTTPS.'
        : redirectStatus === 'FAILED'
        ? 'Plain HTTP endpoint responded without redirecting to HTTPS.'
        : 'HTTP port 80 check could not be verified due to network/firewall timeout.',
    explanation: 'Automatic HTTP-to-HTTPS redirection prevents duplicate HTTP/HTTPS indexing and insecure sessions.',
    recommendation: 'Configure a permanent 301 redirect from http:// to https:// at your web server or CDN edge.',
  });

  // 3. Robots.txt
  checks.push({
    checkKey: 'ROBOTS_TXT',
    checkName: 'robots.txt Accessibility',
    status: crawlResult.robotsInfo.robotsFound ? 'PASSED' : 'WARNING',
    details: crawlResult.robotsInfo.robotsFound
      ? 'Valid robots.txt file found and parsed at /robots.txt.'
      : 'No /robots.txt file was found on the domain.',
    explanation: 'robots.txt guides search engine crawlers on permitted paths and advertises XML sitemap locations.',
    recommendation: 'Publish a /robots.txt file declaring crawl directives and your Sitemap URL.',
  });

  // 4. Sitemap.xml
  checks.push({
    checkKey: 'SITEMAP_XML',
    checkName: 'XML Sitemap Discovery',
    status: crawlResult.robotsInfo.sitemapFound ? 'PASSED' : 'WARNING',
    details: crawlResult.robotsInfo.sitemapFound
      ? `Valid XML sitemap discovered (${crawlResult.robotsInfo.sitemapUrls.length} sample URLs parsed).`
      : 'No valid XML sitemap (<urlset> or <sitemapindex>) was detected.',
    explanation: 'XML sitemaps accelerate discovery of deep or newly published pages.',
    recommendation: 'Generate an XML sitemap and reference it inside robots.txt and Google Search Console.',
  });

  // 5. Canonical URLs
  const missingCanonicalCount = htmlPages.filter((p) => !p.parsed?.canonicalUrl).length;
  checks.push({
    checkKey: 'CANONICAL_TAGS',
    checkName: 'Canonical Tag Implementation',
    status:
      htmlPages.length === 0
        ? 'NOT_CHECKED'
        : missingCanonicalCount === 0
        ? 'PASSED'
        : missingCanonicalCount < htmlPages.length
        ? 'WARNING'
        : 'FAILED',
    details: `${htmlPages.length - missingCanonicalCount} of ${htmlPages.length} HTML pages specify a canonical URL.`,
    explanation: 'Canonical tags consolidate ranking signals across parameterized or duplicate URL variations.',
    recommendation: 'Include an absolute self-referencing <link rel="canonical"> tag on every indexable page.',
  });

  // 6. Redirect Chains
  const chainPages = pages.filter((p) => p.fetchResult.redirectChain.length >= 2);
  checks.push({
    checkKey: 'REDIRECT_CHAINS',
    checkName: 'Redirect Chain Hygiene',
    status: chainPages.length === 0 ? 'PASSED' : 'WARNING',
    details:
      chainPages.length === 0
        ? 'No multi-hop redirect chains detected among crawled URLs.'
        : `${chainPages.length} crawled URL(s) required 2 or more redirect hops.`,
    explanation: 'Chained redirects add network round-trips and slow down Time to First Byte (TTFB).',
    recommendation: 'Collapse redirect chains into single-hop 301 redirects.',
  });

  // 7. Broken Internal Pages
  const brokenPages = pages.filter(
    (p) => p.fetchResult.statusCode === 0 || p.fetchResult.statusCode >= 400
  );
  checks.push({
    checkKey: 'BROKEN_INTERNAL_PAGES',
    checkName: 'Internal Page HTTP Status Health',
    status: brokenPages.length === 0 ? 'PASSED' : 'FAILED',
    details:
      brokenPages.length === 0
        ? 'All crawled internal pages returned healthy HTTP 2xx/3xx responses.'
        : `${brokenPages.length} internal page(s) returned 4xx, 5xx, or connection errors.`,
    explanation: 'Broken internal URLs create dead ends for both visitors and search engine bots.',
    recommendation: 'Restore missing pages or 301-redirect obsolete URLs to relevant active pages.',
  });

  // 8. Favicon
  const missingFavicon = htmlPages.filter((p) => !p.parsed?.hasFavicon).length;
  checks.push({
    checkKey: 'FAVICON_PRESENT',
    checkName: 'Favicon Declaration',
    status:
      htmlPages.length === 0
        ? 'NOT_CHECKED'
        : missingFavicon === 0
        ? 'PASSED'
        : 'WARNING',
    details:
      missingFavicon === 0
        ? 'Favicon link tag detected across crawled HTML pages.'
        : `${missingFavicon} page(s) omit explicit <link rel="icon"> metadata.`,
    explanation: 'Favicons reinforce brand visibility in browser tabs, bookmarks, and mobile search results.',
    recommendation: 'Declare a high-resolution PNG/SVG or ICO favicon in <head>.',
  });

  // 9. Structured Data (JSON-LD Parsed & Validated)
  const pagesWithJsonLd = htmlPages.filter((p) => (p.parsed?.jsonLdScripts.length || 0) > 0);
  const invalidJsonLdPages = pagesWithJsonLd.filter((p) => p.parsed?.jsonLdValid === false);
  checks.push({
    checkKey: 'STRUCTURED_DATA_JSONLD',
    checkName: 'Structured Data (JSON-LD) Validation',
    status:
      htmlPages.length === 0
        ? 'NOT_CHECKED'
        : pagesWithJsonLd.length === 0
        ? 'WARNING'
        : invalidJsonLdPages.length > 0
        ? 'FAILED'
        : 'PASSED',
    details:
      pagesWithJsonLd.length === 0
        ? 'No application/ld+json structured data blocks found.'
        : invalidJsonLdPages.length > 0
        ? `${invalidJsonLdPages.length} page(s) contain malformed JSON-LD syntax or missing @context/@type.`
        : `Valid JSON-LD structured data parsed on ${pagesWithJsonLd.length} page(s).`,
    explanation: 'Valid Schema.org JSON-LD enables rich search snippets and clearer entity understanding.',
    recommendation: 'Embed valid JSON-LD with @context ("https://schema.org") and @type properties.',
  });

  // 10. Open Graph Tags
  const missingOg = htmlPages.filter((p) => !p.parsed?.hasOpenGraph).length;
  checks.push({
    checkKey: 'OPEN_GRAPH_TAGS',
    checkName: 'Open Graph Social Metadata',
    status:
      htmlPages.length === 0
        ? 'NOT_CHECKED'
        : missingOg === 0
        ? 'PASSED'
        : 'WARNING',
    details:
      missingOg === 0
        ? 'Open Graph (og:*) tags present across crawled pages.'
        : `${missingOg} of ${htmlPages.length} page(s) lack Open Graph metadata.`,
    explanation: 'Open Graph tags control preview titles, descriptions, and thumbnails when links are shared.',
    recommendation: 'Add og:title, og:description, og:image, and og:url meta tags.',
  });

  // 11. Mobile Viewport Metadata
  const missingViewport = htmlPages.filter((p) => !p.parsed?.hasViewport).length;
  checks.push({
    checkKey: 'MOBILE_VIEWPORT',
    checkName: 'Mobile Viewport Meta Tag',
    status:
      htmlPages.length === 0
        ? 'NOT_CHECKED'
        : missingViewport === 0
        ? 'PASSED'
        : 'FAILED',
    details:
      missingViewport === 0
        ? 'Responsive viewport meta tag detected on all HTML pages.'
        : `${missingViewport} page(s) are missing <meta name="viewport">.`,
    explanation: 'Mobile-first indexing requires a properly configured viewport for responsive scaling.',
    recommendation: 'Include <meta name="viewport" content="width=device-width, initial-scale=1" />.',
  });

  // 12. Mixed Content
  const mixedContentPages = htmlPages.filter((p) => p.parsed?.hasMixedContent);
  checks.push({
    checkKey: 'MIXED_CONTENT',
    checkName: 'HTTPS Mixed Content Security',
    status: !isHttps
      ? 'NOT_CHECKED'
      : mixedContentPages.length === 0
      ? 'PASSED'
      : 'FAILED',
    details: !isHttps
      ? 'Skipped because target origin is HTTP.'
      : mixedContentPages.length === 0
      ? 'No insecure http:// subresources (scripts, stylesheets, images) detected.'
      : `${mixedContentPages.length} HTTPS page(s) reference insecure http:// subresources.`,
    explanation: 'Browsers block or warn on mixed HTTP resources loaded inside HTTPS pages.',
    recommendation: 'Upgrade all asset URLs to HTTPS or protocol-relative paths.',
  });

  // 13. HTTP Status Codes Summary
  const serverErrors = pages.filter((p) => p.fetchResult.statusCode >= 500);
  checks.push({
    checkKey: 'HTTP_SERVER_ERRORS',
    checkName: 'Server Stability (No 5xx Responses)',
    status: serverErrors.length === 0 ? 'PASSED' : 'FAILED',
    details:
      serverErrors.length === 0
        ? 'Zero 5xx server errors encountered during crawl.'
        : `${serverErrors.length} URL(s) returned HTTP 5xx server errors.`,
    explanation: '5xx responses indicate backend instability and quickly harm crawl budget and rankings.',
    recommendation: 'Inspect server logs and resolve upstream timeouts or application exceptions.',
  });

  await prisma.technicalSEOResult.createMany({
    data: checks.map((c) => ({
      auditId,
      checkKey: c.checkKey,
      checkName: c.checkName,
      status: c.status,
      details: c.details,
      explanation: c.explanation,
      recommendation: c.recommendation,
    })),
  });

  // Compute Technical SEO Score (0-100)
  const scorable = checks.filter((c) => c.status !== 'NOT_CHECKED');
  const earned = scorable.reduce((sum, c) => {
    if (c.status === 'PASSED') return sum + 1;
    if (c.status === 'WARNING') return sum + 0.5;
    return sum;
  }, 0);

  const technicalSeoScore =
    scorable.length > 0 ? Math.round((earned / scorable.length) * 100) : 100;

  return { checks, technicalSeoScore };
}