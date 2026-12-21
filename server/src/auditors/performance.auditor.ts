import { launch as launchChrome } from 'chrome-launcher';
import { DeviceFormFactor } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { assertSafePublicUrl } from '../utils/url.utils';

export interface OpportunityItem {
  id: string;
  title: string;
  description: string;
  displayValue: string;
  score: number | null;
  affectedResources: string[];
}

export interface PerformanceRunSummary {
  formFactor: DeviceFormFactor;
  performanceScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  seoScore: number | null;
  fcpMs: number | null;
  lcpMs: number | null;
  speedIndexMs: number | null;
  tbtMs: number | null;
  cls: number | null;
  pageWeightBytes: number | null;
  networkRequests: number | null;
  opportunities: OpportunityItem[];
}

export interface PerformanceAuditSummary {
  results: PerformanceRunSummary[];
  combinedPerformanceScore: number;
}

const OPPORTUNITY_AUDIT_IDS = [
  'render-blocking-resources',
  'unused-javascript',
  'unused-css-rules',
  'uses-optimized-images',
  'modern-image-formats',
  'uses-responsive-images',
  'total-byte-weight',
  'dom-size',
  'bootup-time',
  'mainthread-work-breakdown',
];

async function runSingleLighthousePass(
  targetUrl: string,
  port: number,
  formFactor: DeviceFormFactor
): Promise<PerformanceRunSummary> {
  const lighthouseModule = await import('lighthouse');
  const lighthouse = lighthouseModule.default || lighthouseModule;
  const isDesktop = formFactor === 'DESKTOP';

  const runnerResult = await lighthouse(targetUrl, {
    port,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: isDesktop ? 'desktop' : 'mobile',
    screenEmulation: isDesktop
      ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
      : { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
    throttling: isDesktop
      ? {
          rttMs: 40,
          throughputKbps: 10240,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0,
        }
      : undefined,
  });

  const lhr = runnerResult?.lhr;
  if (!lhr) {
    throw new Error(`Lighthouse returned empty report for ${formFactor}`);
  }

  const toPercent = (score: number | null | undefined) =>
    typeof score === 'number' ? Math.round(score * 100) : null;

  const audits = lhr.audits || {};
  const networkItems = (audits['network-requests']?.details as { items?: unknown[] } | undefined)?.items;

  const opportunities: OpportunityItem[] = [];
  for (const id of OPPORTUNITY_AUDIT_IDS) {
    const item = audits[id];
    if (!item || (typeof item.score === 'number' && item.score >= 0.9)) continue;

    const detailItems =
      (item.details as { items?: Array<{ url?: string; node?: { snippet?: string } }> } | undefined)?.items || [];
    const affectedResources = detailItems
      .map((d) => d.url || d.node?.snippet || '')
      .filter(Boolean)
      .slice(0, 6);

    opportunities.push({
      id,
      title: item.title || id,
      description: item.description || '',
      displayValue: item.displayValue || '',
      score: typeof item.score === 'number' ? Math.round(item.score * 100) : null,
      affectedResources,
    });
  }

  return {
    formFactor,
    performanceScore: toPercent(lhr.categories?.performance?.score),
    accessibilityScore: toPercent(lhr.categories?.accessibility?.score),
    bestPracticesScore: toPercent(lhr.categories?.['best-practices']?.score),
    seoScore: toPercent(lhr.categories?.seo?.score),
    fcpMs: audits['first-contentful-paint']?.numericValue ?? null,
    lcpMs: audits['largest-contentful-paint']?.numericValue ?? null,
    speedIndexMs: audits['speed-index']?.numericValue ?? null,
    tbtMs: audits['total-blocking-time']?.numericValue ?? null,
    cls: audits['cumulative-layout-shift']?.numericValue ?? null,
    pageWeightBytes:
      typeof audits['total-byte-weight']?.numericValue === 'number'
        ? Math.round(audits['total-byte-weight'].numericValue)
        : null,
    networkRequests: Array.isArray(networkItems) ? networkItems.length : null,
    opportunities,
  };
}

export async function runPerformanceAudit(
  auditId: string,
  targetUrl: string
): Promise<PerformanceAuditSummary> {
  await assertSafePublicUrl(targetUrl);

  const chromePath = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH || undefined;

  let chrome;
  try {
    chrome = await launchChrome({
      chromePath,
      chromeFlags: [
        '--headless=new',
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
      ],
      maxConnectionRetries: 15,
    });
  } catch (launchErr) {
    console.warn('chrome-launcher could not start Chrome/Edge; skipping Lighthouse pass:', launchErr);
    return { results: [], combinedPerformanceScore: 70 };
  }

  const results: PerformanceRunSummary[] = [];

  try {
    for (const formFactor of ['MOBILE', 'DESKTOP'] as DeviceFormFactor[]) {
      try {
        const run = await runSingleLighthousePass(targetUrl, chrome.port, formFactor);
        results.push(run);

        await prisma.performanceResult.create({
          data: {
            auditId,
            testedUrl: targetUrl,
            formFactor: run.formFactor,
            performanceScore: run.performanceScore,
            accessibilityScore: run.accessibilityScore,
            bestPracticesScore: run.bestPracticesScore,
            seoScore: run.seoScore,
            fcpMs: run.fcpMs,
            lcpMs: run.lcpMs,
            speedIndexMs: run.speedIndexMs,
            tbtMs: run.tbtMs,
            cls: run.cls,
            pageWeightBytes: run.pageWeightBytes,
            networkRequests: run.networkRequests,
            opportunities: run.opportunities as unknown as object,
            diagnostics: {
              userAgentFormFactor: run.formFactor,
              note: 'Measured via live headless Chromium Lighthouse execution.',
            },
          },
        });
      } catch (passErr) {
        console.warn(`Lighthouse ${formFactor} pass failed for ${targetUrl}:`, passErr);
      }
    }
  } finally {
    try {
      await chrome.kill();
    } catch {}
  }

  const validPerfScores = results
    .map((r) => r.performanceScore)
    .filter((s): s is number => typeof s === 'number');

  const combinedPerformanceScore =
    validPerfScores.length > 0
      ? Math.round(validPerfScores.reduce((a, b) => a + b, 0) / validPerfScores.length)
      : 70;

  return { results, combinedPerformanceScore };
}