import { AlertSeverity, AlertType } from '../generated/prisma';
import { prisma } from '../config/prisma';


function getDomain(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}

export async function evaluateAuditAlerts(auditId: string): Promise<void> {
  const current = await prisma.audit.findUnique({
    where: { id: auditId },
    include: {
      performanceResults: true,
    },
  });

  if (!current) return;

  const domain = getDomain(current.targetUrl);

  const previous = await prisma.audit.findFirst({
    where: {
      userId: current.userId,
      id: { not: current.id },
      targetUrl: { contains: domain },
      status: 'COMPLETED',
    },
    orderBy: { createdAt: 'desc' },
    include: {
      performanceResults: true,
    },
  });

  const alertsToCreate: Array<{
    userId: string;
    auditId: string;
    domain: string;
    type: AlertType;
    severity: AlertSeverity;
    title: string;
    message: string;
    metricDelta?: string;
  }> = [];

  if (current.targetUrl.startsWith('http://')) {
    alertsToCreate.push({
      userId: current.userId,
      auditId: current.id,
      domain,
      type: 'SSL_MISSING',
      severity: 'CRITICAL',
      title: 'Missing HTTPS on audited URL',
      message: `${current.targetUrl} is served over insecure HTTP instead of HTTPS.`,
    });
  }

  if (
    previous &&
    typeof current.overallScore === 'number' &&
    typeof previous.overallScore === 'number'
  ) {
    const diff = current.overallScore - previous.overallScore;
    if (diff <= -5) {
      alertsToCreate.push({
        userId: current.userId,
        auditId: current.id,
        domain,
        type: 'SCORE_DROP',
        severity: diff <= -15 ? 'CRITICAL' : 'WARNING',
        title: `Overall score dropped on ${domain}`,
        message: `Score fell from ${previous.overallScore} to ${current.overallScore} compared to the previous audit.`,
        metricDelta: `${diff} pts`,
      });
    }
  }

  const currMobile = current.performanceResults.find((r) => r.formFactor === 'MOBILE');
  const prevMobile = previous?.performanceResults.find((r) => r.formFactor === 'MOBILE');

  if (
    currMobile?.performanceScore != null &&
    prevMobile?.performanceScore != null
  ) {
    const perfDiff = currMobile.performanceScore - prevMobile.performanceScore;
    if (perfDiff <= -10) {
      alertsToCreate.push({
        userId: current.userId,
        auditId: current.id,
        domain,
        type: 'PERFORMANCE_DROP',
        severity: perfDiff <= -20 ? 'CRITICAL' : 'WARNING',
        title: `Mobile performance dropped on ${domain}`,
        message: `Lighthouse mobile performance score moved from ${prevMobile.performanceScore} to ${currMobile.performanceScore}.`,
        metricDelta: `${perfDiff} pts`,
      });
    }
  } else if (currMobile?.performanceScore != null && currMobile.performanceScore < 50) {
    alertsToCreate.push({
      userId: current.userId,
      auditId: current.id,
      domain,
      type: 'PERFORMANCE_DROP',
      severity: 'WARNING',
      title: `Low mobile performance on ${domain}`,
      message: `Current Lighthouse mobile performance score is ${currMobile.performanceScore}/100.`,
      metricDelta: `${currMobile.performanceScore}/100`,
    });
  }

  if (currMobile?.accessibilityScore != null && currMobile.accessibilityScore < 70) {
    alertsToCreate.push({
      userId: current.userId,
      auditId: current.id,
      domain,
      type: 'ACCESSIBILITY_DROP',
      severity: currMobile.accessibilityScore < 50 ? 'CRITICAL' : 'WARNING',
      title: `Accessibility issues detected on ${domain}`,
      message: `Mobile accessibility score is ${currMobile.accessibilityScore}/100.`,
      metricDelta: `${currMobile.accessibilityScore}/100`,
    });
  }

  if (alertsToCreate.length > 0) {
    await prisma.alert.createMany({ data: alertsToCreate });
  }
}