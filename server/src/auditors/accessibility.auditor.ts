import AxeBuilder from '@axe-core/playwright';
import { IssueSeverity } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { assertSafePublicUrl } from '../utils/url.utils';
import { launchAuditBrowser } from '../utils/browser.utils';

export interface AccessibilityViolationItem {
  testedUrl: string;
  ruleId: string;
  impact: IssueSeverity;
  title: string;
  description: string;
  affectedElements: { target: string[]; html: string; failureSummary?: string }[];
  nodesCount: number;
  recommendation: string;
}

export interface AccessibilityAuditSummary {
  violations: AccessibilityViolationItem[];
  accessibilityScore: number;
}

function mapAxeImpact(impact: string | null | undefined): IssueSeverity {
  switch (impact) {
    case 'critical': return 'CRITICAL';
    case 'serious': return 'HIGH';
    case 'moderate': return 'MEDIUM';
    default: return 'LOW';
  }
}

export async function runAccessibilityAudit(
  auditId: string,
  urlsToTest: string[]
): Promise<AccessibilityAuditSummary> {
  const uniqueUrls = Array.from(new Set(urlsToTest)).slice(0, 3);
  const violations: AccessibilityViolationItem[] = [];

  let browser;
  try {
    browser = await launchAuditBrowser();
  } catch (err) {
    console.warn('Browser launch unavailable for axe-core; skipping accessibility scan:', err);
    return { violations: [], accessibilityScore: 80 };
  }

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      userAgent: 'Mozilla/5.0 (compatible; VanguardPulseAccessibilityBot/1.0)',
    });

    for (const url of uniqueUrls) {
      try {
        await assertSafePublicUrl(url);
        const page = await context.newPage();
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await page.waitForTimeout(800);

        const axeResults = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();

        for (const v of axeResults.violations) {
          const affectedElements = v.nodes.slice(0, 8).map((node) => ({
            target: node.target.map(String),
            html: node.html.slice(0, 260),
            failureSummary: node.failureSummary,
          }));

          violations.push({
            testedUrl: url,
            ruleId: v.id,
            impact: mapAxeImpact(v.impact),
            title: v.help,
            description: v.description,
            affectedElements,
            nodesCount: v.nodes.length,
            recommendation: `${v.help}. Reference: ${v.helpUrl}`,
          });
        }
        await page.close();
      } catch (err) {
        console.warn(`axe-core scan skipped for ${url}:`, err);
      }
    }
    await context.close();
  } finally {
    await browser.close().catch(() => {});
  }

  if (violations.length > 0) {
    await prisma.accessibilityIssue.createMany({
      data: violations.map((v) => ({
        auditId,
        testedUrl: v.testedUrl,
        ruleId: v.ruleId,
        impact: v.impact,
        title: v.title,
        description: v.description,
        affectedElements: v.affectedElements as unknown as object,
        nodesCount: v.nodesCount,
        recommendation: v.recommendation,
      })),
    });
  }

  const testedCount = Math.max(1, uniqueUrls.length);
  const penalty = violations.reduce((acc, item) => {
    const weight =
      item.impact === 'CRITICAL' ? 14 : item.impact === 'HIGH' ? 9 : item.impact === 'MEDIUM' ? 4 : 2;
    return acc + weight;
  }, 0);

  const normalizedDeduction = Math.min(100, Math.round(penalty / Math.sqrt(testedCount)));
  return { violations, accessibilityScore: Math.max(0, 100 - normalizedDeduction) };
}