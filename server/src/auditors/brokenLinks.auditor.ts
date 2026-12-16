import pLimit from 'p-limit';
import { IssueSeverity, LinkType } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { CrawlExecutionResult } from '../crawler/crawler.engine';
import { assertSafePublicUrl } from '../utils/url.utils';

export interface CheckedLinkIssue {
  sourceUrl: string;
  destinationUrl: string;
  anchorText: string;
  statusCode: number | null;
  errorReason: string | null;
  linkType: LinkType;
  redirectCount: number;
  severity: IssueSeverity;
  recommendation: string;
}

export interface BrokenLinksAuditSummary {
  flaggedLinks: CheckedLinkIssue[];
  totalChecked: number;
  linkHealthScore: number;
}

interface ProbeOutcome {
  statusCode: number;
  redirectCount: number;
  errorReason: string | null;
}

const MAX_LINK_TARGETS = 80;
const LINK_CONCURRENCY = 5;
const LINK_TIMEOUT_MS = 10000;
const MAX_REDIRECT_HOPS = 6;
const USER_AGENT = 'Mozilla/5.0 (compatible; VanguardPulseLinkChecker/1.0)';

async function probeUrl(targetUrl: string): Promise<ProbeOutcome> {
  let currentUrl = targetUrl;
  let redirectCount = 0;

  try {
    for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
      await assertSafePublicUrl(currentUrl);

      let response = await fetch(currentUrl, {
        method: 'HEAD',
        redirect: 'manual',
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(LINK_TIMEOUT_MS),
      });

      // Fallback to GET if server blocks HEAD requests
      if (response.status === 405 || response.status === 403 || response.status === 501) {
        response = await fetch(currentUrl, {
          method: 'GET',
          redirect: 'manual',
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
          },
          signal: AbortSignal.timeout(LINK_TIMEOUT_MS),
        });
      }

      const status = response.status;

      if (status >= 300 && status < 400) {
        const loc = response.headers.get('location');
        redirectCount++;
        if (!loc) {
          return {
            statusCode: status,
            redirectCount,
            errorReason: 'Redirect response missing Location header',
          };
        }
        currentUrl = new URL(loc, currentUrl).toString();
        continue;
      }

      return {
        statusCode: status,
        redirectCount,
        errorReason: status >= 400 ? `HTTP ${status} error response` : null,
      };
    }

    return {
      statusCode: 310,
      redirectCount,
      errorReason: `Too many redirects (> ${MAX_REDIRECT_HOPS} hops)`,
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Connection failed';
    const isTimeout = rawMsg.toLowerCase().includes('timeout') || rawMsg.toLowerCase().includes('aborted');
    return {
      statusCode: 0,
      redirectCount,
      errorReason: isTimeout ? 'Request timed out (10s)' : rawMsg,
    };
  }
}

export async function runBrokenLinksAudit(
  auditId: string,
  crawlResult: CrawlExecutionResult
): Promise<BrokenLinksAuditSummary> {
  // Build lookup of already-crawled internal pages so we don't re-fetch them unnecessarily
  const crawledStatusMap = new Map<string, ProbeOutcome>();
  for (const page of crawlResult.pages) {
    crawledStatusMap.set(page.fetchResult.requestedUrl, {
      statusCode: page.fetchResult.statusCode,
      redirectCount: page.fetchResult.redirectChain.length,
      errorReason:
        page.fetchResult.error ||
        (page.fetchResult.statusCode >= 400 ? `HTTP ${page.fetchResult.statusCode}` : null),
    });
  }

  // Group discovered links by destinationUrl
  const uniqueTargets = new Map<
    string,
    { sourceUrl: string; anchorText: string; isInternal: boolean }
  >();

  for (const link of crawlResult.allDiscoveredLinks) {
    if (!uniqueTargets.has(link.destinationUrl)) {
      uniqueTargets.set(link.destinationUrl, {
        sourceUrl: link.sourceUrl,
        anchorText: link.anchorText,
        isInternal: link.isInternal,
      });
    }
  }

  // Prioritize internal links first, then external links up to MAX_LINK_TARGETS
  const entries = Array.from(uniqueTargets.entries())
    .sort(([, a], [, b]) => Number(b.isInternal) - Number(a.isInternal))
    .slice(0, MAX_LINK_TARGETS);

  const limit = pLimit(LINK_CONCURRENCY);
  const flaggedLinks: CheckedLinkIssue[] = [];

  await Promise.all(
    entries.map(([destinationUrl, meta]) =>
      limit(async () => {
        const outcome =
          crawledStatusMap.get(destinationUrl) ?? (await probeUrl(destinationUrl));

        const linkType: LinkType = meta.isInternal ? 'INTERNAL' : 'EXTERNAL';
        const { statusCode, redirectCount, errorReason } = outcome;

        // Healthy single-step 2xx response
        if (statusCode >= 200 && statusCode < 300 && redirectCount < 2) {
          return;
        }

        let severity: IssueSeverity = 'LOW';
        let recommendation = 'Review destination URL and update link if needed.';

        if (statusCode === 404 || statusCode === 410) {
          severity = meta.isInternal ? 'CRITICAL' : 'HIGH';
          recommendation = meta.isInternal
            ? 'Fix the broken internal link to point to a valid route or configure a 301 redirect.'
            : 'Update or remove the dead external reference (HTTP 404/410).';
        } else if (statusCode >= 500) {
          severity = meta.isInternal ? 'CRITICAL' : 'MEDIUM';
          recommendation = meta.isInternal
            ? 'Investigate server-side 5xx errors on this internal endpoint.'
            : 'External host returned a 5xx server error; monitor or replace source link.';
        } else if (statusCode === 403 || statusCode === 401) {
          severity = meta.isInternal ? 'HIGH' : 'LOW';
          recommendation = meta.isInternal
            ? 'Verify authentication/permission rules so public pages do not link to restricted 403 URLs.'
            : 'Destination site returned 403 (may block automated bots); verify manually in a browser.';
        } else if (statusCode === 0) {
          severity = meta.isInternal ? 'CRITICAL' : 'MEDIUM';
          recommendation =
            'Destination failed to respond (timeout or DNS error). Verify domain availability or remove link.';
        } else if (redirectCount >= 2) {
          severity = meta.isInternal ? 'MEDIUM' : 'LOW';
          recommendation = `Link goes through ${redirectCount} redirects. Update href to point directly to the final destination URL.`;
        } else {
          return;
        }

        flaggedLinks.push({
          sourceUrl: meta.sourceUrl,
          destinationUrl,
          anchorText: meta.anchorText || '(no anchor text)',
          statusCode: statusCode || null,
          errorReason,
          linkType,
          redirectCount,
          severity,
          recommendation,
        });
      })
    )
  );

  if (flaggedLinks.length > 0) {
    await prisma.brokenLink.createMany({
      data: flaggedLinks.map((item) => ({
        auditId,
        sourceUrl: item.sourceUrl,
        destinationUrl: item.destinationUrl,
        anchorText: item.anchorText,
        statusCode: item.statusCode,
        errorReason: item.errorReason,
        linkType: item.linkType,
        redirectCount: item.redirectCount,
        severity: item.severity,
        recommendation: item.recommendation,
      })),
    });
  }

  // Compute Link Health Score (0-100)
  const totalChecked = Math.max(1, entries.length);
  const brokenOnly = flaggedLinks.filter(
    (l) => l.statusCode === null || l.statusCode === 0 || l.statusCode >= 400
  );
  const redirectChainOnly = flaggedLinks.filter(
    (l) => l.statusCode !== null && l.statusCode >= 200 && l.statusCode < 400 && l.redirectCount >= 2
  );

  const weightedPenalty = brokenOnly.reduce((sum, item) => {
    return sum + (item.linkType === 'INTERNAL' ? 14 : 6);
  }, 0) + redirectChainOnly.length * 2;

  const normalizedDeduction = Math.min(100, Math.round((weightedPenalty / Math.sqrt(totalChecked)) * 1.5));
  const linkHealthScore = Math.max(0, 100 - normalizedDeduction);

  return {
    flaggedLinks,
    totalChecked: entries.length,
    linkHealthScore,
  };
}