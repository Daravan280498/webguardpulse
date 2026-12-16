import { prisma } from '../config/prisma';
import { assertSafePublicUrl, normalizeUrl } from '../utils/url.utils';
import { enqueueAuditJob } from '../jobs/audit.queue';
import { CreateAuditInput } from '../validators/audit.validator';

export async function startNewAudit(userId: string, input: CreateAuditInput) {
  const safeParsed = await assertSafePublicUrl(input.url);
  const normalizedTarget = normalizeUrl(safeParsed.toString()) || safeParsed.toString();
  const domain = safeParsed.hostname.replace(/^www\./, '').toLowerCase();

  const website = await prisma.website.upsert({
    where: { userId_domain: { userId, domain } },
    update: { baseUrl: safeParsed.origin },
    create: { userId, domain, baseUrl: safeParsed.origin, name: domain },
  });

  const audit = await prisma.audit.create({
    data: {
      userId,
      websiteId: website.id,
      targetUrl: normalizedTarget,
      maxPages: input.maxPages,
      maxDepth: input.maxDepth,
      status: 'QUEUED',
      progress: 0,
      currentStage: 'Queued for crawling',
    },
    include: { website: true },
  });

  enqueueAuditJob(audit.id);
  return audit;
}

export async function listUserAudits(userId: string) {
  return prisma.audit.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      website: { select: { id: true, domain: true, baseUrl: true } },
    },
  });
}

export async function getAuditDetails(userId: string, auditId: string) {
  return prisma.audit.findFirst({
    where: { id: auditId, userId },
    include: {
      website: true,
      crawledPages: { orderBy: [{ depth: 'asc' }, { createdAt: 'asc' }] },
      seoIssues: true,
      brokenLinks: true,
      performanceResults: true,
      technicalSeoResults: true,
      accessibilityIssues: true,
      report: true,
    },
  });
}

export async function getAuditProgress(userId: string, auditId: string) {
  return prisma.audit.findFirst({
    where: { id: auditId, userId },
    select: {
      id: true,
      status: true,
      progress: true,
      currentStage: true,
      pagesDiscovered: true,
      pagesCrawled: true,
      errorMessage: true,
      completedAt: true,
    },
  });
}

export async function deleteUserAudit(userId: string, auditId: string) {
  const existing = await prisma.audit.findFirst({
    where: { id: auditId, userId },
    select: { id: true },
  });
  if (!existing) return false;

  await prisma.audit.delete({ where: { id: auditId } });
  return true;
}

export async function getDashboardOverviewData(userId: string) {
  const [websitesCount, audits] = await Promise.all([
    prisma.website.count({ where: { userId } }),
    prisma.audit.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      include: {
        website: { select: { domain: true } },
      },
    }),
  ]);

  const completedAudits = audits.filter((a) => a.status === 'COMPLETED');

  const totalPagesCrawled = completedAudits.reduce((sum, a) => sum + a.pagesCrawled, 0);
  const criticalErrors = completedAudits.reduce((sum, a) => sum + a.criticalIssuesCount, 0);
  const highErrors = completedAudits.reduce((sum, a) => sum + a.highIssuesCount, 0);
  const mediumErrors = completedAudits.reduce((sum, a) => sum + a.mediumIssuesCount, 0);
  const lowErrors = completedAudits.reduce((sum, a) => sum + a.lowIssuesCount, 0);
  const totalIssuesFound = criticalErrors + highErrors + mediumErrors + lowErrors;

  const scoredAudits = completedAudits.filter((a) => typeof a.overallScore === 'number');
  const avgHealthScore =
    scoredAudits.length > 0
      ? Math.round(
          scoredAudits.reduce((sum, a) => sum + (a.overallScore || 0), 0) / scoredAudits.length
        )
      : null;

  // Time series for charts
  const healthTrend = completedAudits.slice(-15).map((a) => ({
    id: a.id,
    date: new Date(a.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    domain: a.website.domain,
    overall: Math.round(a.overallScore ?? 0),
    seo: Math.round(a.seoScore ?? 0),
    performance: Math.round(a.performanceScore ?? 0),
    technicalSeo: Math.round(a.technicalSeoScore ?? 0),
    accessibility: Math.round(a.accessibilityScore ?? 0),
    linkHealth: Math.round(a.linkHealthScore ?? 0),
  }));

  const severityBreakdown = [
    { name: 'Critical', count: criticalErrors, fill: '#E11D48' },
    { name: 'High', count: highErrors, fill: '#EA580C' },
    { name: 'Medium', count: mediumErrors, fill: '#D97706' },
    { name: 'Low', count: lowErrors, fill: '#0284C7' },
  ];

  const recentAudits = [...audits]
    .reverse()
    .slice(0, 8)
    .map((a) => ({
      id: a.id,
      targetUrl: a.targetUrl,
      domain: a.website.domain,
      status: a.status,
      overallScore: a.overallScore,
      pagesCrawled: a.pagesCrawled,
      totalIssues:
        a.criticalIssuesCount + a.highIssuesCount + a.mediumIssuesCount + a.lowIssuesCount,
      criticalIssuesCount: a.criticalIssuesCount,
      createdAt: a.createdAt,
    }));

  return {
    kpis: {
      totalWebsitesAudited: websitesCount,
      totalPagesCrawled,
      totalIssuesFound,
      criticalErrors,
      avgHealthScore,
    },
    healthTrend,
    severityBreakdown,
    recentAudits,
  };
}

export async function compareTwoAudits(userId: string, baseId: string, targetId: string) {
  const [baseAudit, targetAudit] = await Promise.all([
    prisma.audit.findFirst({
      where: { id: baseId, userId },
      include: { website: { select: { domain: true } } },
    }),
    prisma.audit.findFirst({
      where: { id: targetId, userId },
      include: { website: { select: { domain: true } } },
    }),
  ]);

  if (!baseAudit || !targetAudit) {
    return null;
  }

  const diff = (a: number | null, b: number | null) =>
    typeof a === 'number' && typeof b === 'number' ? Math.round((b - a) * 10) / 10 : null;

  const baseTotalIssues =
    baseAudit.criticalIssuesCount +
    baseAudit.highIssuesCount +
    baseAudit.mediumIssuesCount +
    baseAudit.lowIssuesCount;

  const targetTotalIssues =
    targetAudit.criticalIssuesCount +
    targetAudit.highIssuesCount +
    targetAudit.mediumIssuesCount +
    targetAudit.lowIssuesCount;

  return {
    base: baseAudit,
    target: targetAudit,
    deltas: {
      overallScore: diff(baseAudit.overallScore, targetAudit.overallScore),
      seoScore: diff(baseAudit.seoScore, targetAudit.seoScore),
      performanceScore: diff(baseAudit.performanceScore, targetAudit.performanceScore),
      technicalSeoScore: diff(baseAudit.technicalSeoScore, targetAudit.technicalSeoScore),
      accessibilityScore: diff(baseAudit.accessibilityScore, targetAudit.accessibilityScore),
      linkHealthScore: diff(baseAudit.linkHealthScore, targetAudit.linkHealthScore),
      totalIssues: targetTotalIssues - baseTotalIssues,
      criticalIssues: targetAudit.criticalIssuesCount - baseAudit.criticalIssuesCount,
      pagesCrawled: targetAudit.pagesCrawled - baseAudit.pagesCrawled,
    },
  };
}