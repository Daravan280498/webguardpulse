import { prisma } from '../config/prisma';
import { runWebsiteCrawl } from '../crawler/crawler.engine';
import { runSeoAudit } from '../auditors/seo.auditor';
import { runTechnicalSeoAudit } from '../auditors/technicalSeo.auditor';
import { runBrokenLinksAudit } from '../auditors/brokenLinks.auditor';
import { runPerformanceAudit } from '../auditors/performance.auditor';
import { runAccessibilityAudit } from '../auditors/accessibility.auditor';
import { evaluateAuditAlerts } from '../services/alert.service';

const activeJobs = new Set<string>();

// Transparent, documented 5-pillar Health Score weights (must sum to 1.0)
export const HEALTH_SCORE_WEIGHTS = {
  seo: 0.30,
  performance: 0.25,
  technicalSeo: 0.25,
  accessibility: 0.10,
  linkHealth: 0.10,
};

export function calculateOverallHealthScore(scores: {
  seoScore: number;
  performanceScore: number;
  technicalSeoScore: number;
  accessibilityScore: number;
  linkHealthScore: number;
}): number {
  const weighted =
    scores.seoScore * HEALTH_SCORE_WEIGHTS.seo +
    scores.performanceScore * HEALTH_SCORE_WEIGHTS.performance +
    scores.technicalSeoScore * HEALTH_SCORE_WEIGHTS.technicalSeo +
    scores.accessibilityScore * HEALTH_SCORE_WEIGHTS.accessibility +
    scores.linkHealthScore * HEALTH_SCORE_WEIGHTS.linkHealth;

  return Math.round(Math.max(0, Math.min(100, weighted)));
}

export function enqueueAuditJob(auditId: string): void {
  if (activeJobs.has(auditId)) return;
  activeJobs.add(auditId);

  setImmediate(async () => {
    const startTime = Date.now();
    try {
      const audit = await prisma.audit.findUnique({ where: { id: auditId } });
      if (!audit) return;

      // 1. Crawl internal pages
      const crawlResult = await runWebsiteCrawl(
        audit.id,
        audit.targetUrl,
        audit.maxPages,
        audit.maxDepth
      );

      // 2. On-page SEO
      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          status: 'AUDITING',
          progress: 58,
          currentStage: 'Running on-page SEO analysis',
        },
      });
      const seoSummary = await runSeoAudit(audit.id, crawlResult);

      // 3. Technical SEO
      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          progress: 68,
          currentStage: 'Validating Technical SEO & JSON-LD schemas',
        },
      });
      const techSummary = await runTechnicalSeoAudit(
        audit.id,
        audit.targetUrl,
        crawlResult
      );

      // 4. Broken Link Checker
      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          progress: 78,
          currentStage: 'Checking internal and external link statuses',
        },
      });
      const linksSummary = await runBrokenLinksAudit(audit.id, crawlResult);

      // 5. Accessibility (axe-core via Playwright on top 3 HTML pages)
      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          progress: 86,
          currentStage: 'Running WCAG accessibility checks (axe-core)',
        },
      });     
      try {
  await evaluateAuditAlerts(auditId);
} catch (err) {
  console.warn('Alert evaluation failed:', err);
}
      const htmlUrls = crawlResult.pages
        .filter((p) => p.parsed !== null)
        .map((p) => p.fetchResult.finalUrl);
      const a11ySummary = await runAccessibilityAudit(
        audit.id,
        htmlUrls.length > 0 ? htmlUrls : [audit.targetUrl]
      );

      // 6. Performance (Google Lighthouse Desktop & Mobile)
      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          progress: 93,
          currentStage: 'Running Google Lighthouse performance audits (Mobile & Desktop)',
        },
      });
      const perfSummary = await runPerformanceAudit(audit.id, audit.targetUrl);

      // Aggregate severity counters across all confirmed findings
      const confirmedSeoIssues = seoSummary.issues.filter((i) => !i.isInconclusive);
      const allSeverities = [
        ...confirmedSeoIssues.map((i) => i.severity),
        ...linksSummary.flaggedLinks.map((l) => l.severity),
        ...a11ySummary.violations.map((v) => v.impact),
      ];

      const criticalCount = allSeverities.filter((s) => s === 'CRITICAL').length;
      const highCount = allSeverities.filter((s) => s === 'HIGH').length;
      const mediumCount = allSeverities.filter((s) => s === 'MEDIUM').length;
      const lowCount = allSeverities.filter((s) => s === 'LOW').length;

      const overallScore = calculateOverallHealthScore({
        seoScore: seoSummary.seoScore,
        performanceScore: perfSummary.combinedPerformanceScore,
        technicalSeoScore: techSummary.technicalSeoScore,
        accessibilityScore: a11ySummary.accessibilityScore,
        linkHealthScore: linksSummary.linkHealthScore,
      });

      const totalIssues = criticalCount + highCount + mediumCount + lowCount;

      await prisma.audit.update({
        where: { id: audit.id },
        data: {
          status: 'COMPLETED',
          progress: 100,
          currentStage: 'Audit completed',
          overallScore,
          seoScore: seoSummary.seoScore,
          performanceScore: perfSummary.combinedPerformanceScore,
          technicalSeoScore: techSummary.technicalSeoScore,
          accessibilityScore: a11ySummary.accessibilityScore,
          linkHealthScore: linksSummary.linkHealthScore,
          criticalIssuesCount: criticalCount,
          highIssuesCount: highCount,
          mediumIssuesCount: mediumCount,
          lowIssuesCount: lowCount,
          crawlDurationMs: Date.now() - startTime,
          completedAt: new Date(),
        },
      });

      // Record historical snapshot for trend comparisons
      await prisma.auditHistory.create({
        data: {
          websiteId: audit.websiteId,
          auditId: audit.id,
          overallScore,
          seoScore: seoSummary.seoScore,
          performanceScore: perfSummary.combinedPerformanceScore,
          technicalSeoScore: techSummary.technicalSeoScore,
          accessibilityScore: a11ySummary.accessibilityScore,
          linkHealthScore: linksSummary.linkHealthScore,
          pagesCrawled: crawlResult.pages.length,
          totalIssues,
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected audit error';
      console.error(`Audit job ${auditId} failed:`, message);
      await prisma.audit
        .update({
          where: { id: auditId },
          data: {
            status: 'FAILED',
            currentStage: 'Audit failed',
            errorMessage: message,
            completedAt: new Date(),
          },
        })
        .catch(() => {});
    } finally {
      activeJobs.delete(auditId);
    }
  });
}