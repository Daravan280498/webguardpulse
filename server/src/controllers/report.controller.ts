import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { getAuditDetails } from '../services/audit.service';
import { launchAuditBrowser } from '../utils/browser.utils';

function csvCell(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return '""';
  return `"${String(val).replace(/"/g, '""')}"`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function handleExportFullReportCsv(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const audit = await getAuditDetails(req.user.id, String(req.params.id));
    if (!audit) {
      res.status(404).json({ message: 'Audit not found' });
      return;
    }

    const lines: string[] = [];
    lines.push('SECTION,ITEM,SEVERITY_OR_STATUS,URL_OR_METRIC,DETAILS,RECOMMENDATION');

    lines.push(['SCORE', 'Overall Website Health', 'INFO', `${audit.overallScore ?? 'N/A'}/100`, 'Weighted 5-Pillar Health Index', ''].map(csvCell).join(','));
    lines.push(['SCORE', 'SEO Health', 'INFO', `${audit.seoScore ?? 'N/A'}/100`, 'Weight: 30%', ''].map(csvCell).join(','));
    lines.push(['SCORE', 'Performance', 'INFO', `${audit.performanceScore ?? 'N/A'}/100`, 'Weight: 25%', ''].map(csvCell).join(','));
    lines.push(['SCORE', 'Technical SEO', 'INFO', `${audit.technicalSeoScore ?? 'N/A'}/100`, 'Weight: 25%', ''].map(csvCell).join(','));
    lines.push(['SCORE', 'Accessibility', 'INFO', `${audit.accessibilityScore ?? 'N/A'}/100`, 'Weight: 10%', ''].map(csvCell).join(','));
    lines.push(['SCORE', 'Link Health', 'INFO', `${audit.linkHealthScore ?? 'N/A'}/100`, 'Weight: 10%', ''].map(csvCell).join(','));

    for (const iss of audit.seoIssues.filter((i) => !i.isInconclusive)) {
      lines.push(
        ['SEO_ISSUE', iss.title, iss.severity, iss.affectedUrl, iss.description, iss.recommendation]
          .map(csvCell)
          .join(',')
      );
    }

    for (const tech of audit.technicalSeoResults) {
      lines.push(
        ['TECHNICAL_SEO', tech.checkName, tech.status, audit.targetUrl, tech.details, tech.recommendation]
          .map(csvCell)
          .join(',')
      );
    }

    for (const link of audit.brokenLinks) {
      lines.push(
        [
          'BROKEN_LINK',
          `${link.linkType} (${link.statusCode ?? 'ERR'})`,
          link.severity,
          link.destinationUrl,
          `Found on ${link.sourceUrl}`,
          link.recommendation,
        ]
          .map(csvCell)
          .join(',')
      );
    }

    for (const a11y of audit.accessibilityIssues) {
      lines.push(
        [
          'ACCESSIBILITY',
          a11y.title,
          a11y.impact,
          a11y.testedUrl,
          `${a11y.nodesCount} element(s) affected`,
          a11y.recommendation,
        ]
          .map(csvCell)
          .join(',')
      );
    }

    const csv = lines.join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="audit-report-${audit.website.domain}-${audit.id.slice(0, 8)}.csv"`
    );
    res.status(200).send(csv);
  } catch (err) {
    console.error('Export full report CSV error:', err);
    res.status(500).json({ message: 'Failed to generate CSV report' });
  }
}

export async function handleExportFullReportPdf(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const [audit, owner] = await Promise.all([
      getAuditDetails(req.user.id, String(req.params.id)),
      prisma.user.findUnique({
        where: { id: req.user.id },
        select: {
          companyName: true,
          agencyLogoUrl: true,
          brandPrimaryColor: true,
          reportFooterText: true,
        },
      }),
    ]);

    if (!audit) {
      res.status(404).json({ message: 'Audit not found' });
      return;
    }

    const brandName = owner?.companyName?.trim() || 'WebGuardPulse';
    const accentColor = owner?.brandPrimaryColor || '#2563EB';
    const logoHtml = owner?.agencyLogoUrl
      ? `<img src="${escapeHtml(owner.agencyLogoUrl)}" style="max-height:38px;max-width:160px;object-fit:contain;margin-bottom:8px;display:block;" />`
      : '';
    const footerNote =
      owner?.reportFooterText?.trim() || `Prepared by ${brandName} â€¢ Automated Technical SEO & Performance Audit`;

    const confirmedSeo = audit.seoIssues.filter((i) => !i.isInconclusive);
    const htmlContent = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 32px; font-size: 12px; line-height: 1.5; }
    .header { background: #0f172a; border-left: 6px solid ${escapeHtml(accentColor)}; color: #ffffff; padding: 24px; border-radius: 12px; margin-bottom: 24px; }
    .header h1 { margin: 0; font-size: 20px; }
    .header p { margin: 6px 0 0; color: #cbd5e1; font-size: 12px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card .label { font-size: 10px; text-transform: uppercase; color: #64748b; font-weight: bold; }
    .card .val { font-size: 20px; font-weight: bold; color: ${escapeHtml(accentColor)}; margin-top: 4px; }
    h2 { font-size: 15px; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-top: 24px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px; }
    th, td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; vertical-align: top; word-break: break-word; }
    th { background: #f1f5f9; font-weight: bold; }
    .badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-weight: bold; font-size: 10px; background: #e2e8f0; }
    .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="header">
    ${logoHtml}
    <h1>${escapeHtml(brandName)} â€” Website Audit Report</h1>
    <p>Target URL: ${escapeHtml(audit.targetUrl)} | Generated: ${new Date().toUTCString()}</p>
  </div>

  <div class="grid">
    <div class="card"><div class="label">Overall Health Score</div><div class="val">${audit.overallScore ?? 'â€”'} / 100</div></div>
    <div class="card"><div class="label">SEO Health (30%)</div><div class="val">${audit.seoScore ?? 'â€”'} / 100</div></div>
    <div class="card"><div class="label">Performance (25%)</div><div class="val">${audit.performanceScore ?? 'â€”'} / 100</div></div>
    <div class="card"><div class="label">Technical SEO (25%)</div><div class="val">${audit.technicalSeoScore ?? 'â€”'} / 100</div></div>
    <div class="card"><div class="label">Accessibility (10%)</div><div class="val">${audit.accessibilityScore ?? 'â€”'} / 100</div></div>
    <div class="card"><div class="label">Link Health (10%)</div><div class="val">${audit.linkHealthScore ?? 'â€”'} / 100</div></div>
  </div>

  <h2>1. Technical SEO Diagnostics (${audit.technicalSeoResults.length})</h2>
  <table>
    <thead><tr><th>Check</th><th>Status</th><th>Details &amp; Recommendation</th></tr></thead>
    <tbody>
      ${audit.technicalSeoResults
        .map(
          (t) =>
            `<tr><td><strong>${escapeHtml(t.checkName)}</strong></td><td><span class="badge">${t.status}</span></td><td>${escapeHtml(t.details)}<br/><em>Fix: ${escapeHtml(t.recommendation)}</em></td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>2. Confirmed On-Page SEO Issues (${confirmedSeo.length})</h2>
  <table>
    <thead><tr><th>Severity</th><th>Issue</th><th>Affected URL</th><th>Recommended Fix</th></tr></thead>
    <tbody>
      ${confirmedSeo
        .slice(0, 40)
        .map(
          (s) =>
            `<tr><td><span class="badge">${s.severity}</span></td><td><strong>${escapeHtml(s.title)}</strong><br/>${escapeHtml(s.description)}</td><td>${escapeHtml(s.affectedUrl)}</td><td>${escapeHtml(s.recommendation)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>3. Broken &amp; Redirecting Links (${audit.brokenLinks.length})</h2>
  <table>
    <thead><tr><th>Type</th><th>Status</th><th>Destination URL</th><th>Recommendation</th></tr></thead>
    <tbody>
      ${audit.brokenLinks
        .slice(0, 40)
        .map(
          (b) =>
            `<tr><td>${b.linkType}</td><td>${b.statusCode ?? 'ERR'}</td><td>${escapeHtml(b.destinationUrl)}</td><td>${escapeHtml(b.recommendation)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>4. WCAG Accessibility Issues (${audit.accessibilityIssues.length})</h2>
  <table>
    <thead><tr><th>Impact</th><th>Rule</th><th>Affected Elements</th><th>Recommendation</th></tr></thead>
    <tbody>
      ${audit.accessibilityIssues
        .slice(0, 30)
        .map(
          (a) =>
            `<tr><td><span class="badge">${a.impact}</span></td><td><strong>${escapeHtml(a.title)}</strong></td><td>${a.nodesCount} node(s)</td><td>${escapeHtml(a.recommendation)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <div class="footer">${escapeHtml(footerNote)}</div>
</body>
</html>`;

    const browser = await launchAuditBrowser();
    try {
      const page = await browser.newPage();
      await page.setContent(htmlContent, { waitUntil: 'load' });
      const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: { top: '20px', bottom: '20px', left: '16px', right: '16px' },
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="audit-report-${audit.website.domain}-${audit.id.slice(0, 8)}.pdf"`
      );
      res.status(200).send(Buffer.from(pdfBuffer));
    } finally {
      await browser.close().catch(() => {});
    }
  } catch (err) {
    console.error('Export PDF error:', err);
    res.status(500).json({ message: 'Failed to generate PDF report' });
  }
}

export async function handleToggleShareReport(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const audit = await getAuditDetails(req.user.id, String(req.params.id));
    if (!audit) {
      res.status(404).json({ message: 'Audit not found' });
      return;
    }

    const isPublic = Boolean(req.body?.isPublic);

    const report = await prisma.report.upsert({
      where: { auditId: audit.id },
      update: { isPublic },
      create: {
        auditId: audit.id,
        isPublic,
        summaryJson: {
          targetUrl: audit.targetUrl,
          overallScore: audit.overallScore,
          generatedAt: new Date().toISOString(),
        },
      },
    });

    res.status(200).json({ report });
  } catch (err) {
    console.error('Toggle share report error:', err);
    res.status(500).json({ message: 'Failed to update report sharing settings' });
  }
}

export async function handleGetSharedReport(req: Request, res: Response): Promise<void> {
  try {
    const shareToken = req.params.shareToken;
    const report = await prisma.report.findUnique({
      where: { shareToken: String(shareToken) },
      include: {
        audit: {
          include: {
            user: {
              select: {
                companyName: true,
                agencyLogoUrl: true,
                brandPrimaryColor: true,
                reportFooterText: true,
              },
            },
            website: { select: { domain: true, baseUrl: true } },
            crawledPages: { orderBy: [{ depth: 'asc' }, { createdAt: 'asc' }] },
            seoIssues: true,
            brokenLinks: true,
            performanceResults: true,
            technicalSeoResults: true,
            accessibilityIssues: true,
          },
        },
      },
    });

    if (!report || !report.isPublic) {
      res.status(404).json({ message: 'Shared report not found or access has been revoked.' });
      return;
    }

    if (report.expiresAt && report.expiresAt < new Date()) {
      res.status(410).json({ message: 'This shared report link has expired.' });
      return;
    }

    res.status(200).json({ audit: ((report as any).audit ?? report.summaryJson), sharedAt: report.createdAt });
  } catch (err) {
    console.error('Get shared report error:', err);
    res.status(500).json({ message: 'Failed to retrieve shared report' });
  }
}