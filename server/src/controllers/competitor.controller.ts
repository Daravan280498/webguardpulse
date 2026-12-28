import { Request, Response } from 'express';
import { prisma } from '../config/prisma';

function normalizeDomain(rawUrl: string): { domain: string; primaryUrl: string } {
  const withProtocol = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
  const parsed = new URL(withProtocol);
  const domain = parsed.hostname.replace(/^www\./, '').toLowerCase();
  return { domain, primaryUrl: parsed.origin };
}

export async function listCompetitors(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;

  const competitors = await prisma.competitor.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });

  // Match each competitor to the latest completed audit for that domain
  const audits = await prisma.audit.findMany({
    where: { userId, status: 'COMPLETED' },
    orderBy: { createdAt: 'desc' },
    include: { performanceResults: true },
  });

  const enriched = competitors.map((comp) => {
    const latestAudit = audits.find((a) => {
      const candidate = ((a as any).targetUrl || (a as any).url || '').toLowerCase();
      return candidate.includes(comp.domain);
    });

    const mobile = latestAudit?.performanceResults.find((r) => r.formFactor === 'MOBILE');
    const desktop = latestAudit?.performanceResults.find((r) => r.formFactor === 'DESKTOP');

    return {
      ...comp,
      latestAudit: latestAudit
        ? {
            id: latestAudit.id,
            overallScore: (latestAudit as any).overallScore ?? null,
            seoScore: (latestAudit as any).seoScore ?? mobile?.seoScore ?? null,
            performanceMobile: mobile?.performanceScore ?? null,
            performanceDesktop: desktop?.performanceScore ?? null,
            accessibilityScore: mobile?.accessibilityScore ?? null,
            lcpMs: mobile?.lcpMs ?? null,
            createdAt: latestAudit.createdAt,
          }
        : null,
    };
  });

  res.json({ competitors: enriched });
}

export async function addCompetitor(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const { name, url, notes } = req.body || {};

  if (!url || typeof url !== 'string') {
    res.status(400).json({ error: 'Competitor URL is required' });
    return;
  }

  let normalized;
  try {
    normalized = normalizeDomain(url.trim());
  } catch {
    res.status(400).json({ error: 'Invalid competitor URL' });
    return;
  }

  const competitor = await prisma.competitor.upsert({
    where: { userId_domain: { userId, domain: normalized.domain } },
    update: {
      name: (name && String(name).trim()) || normalized.domain,
      primaryUrl: normalized.primaryUrl,
      notes: notes ? String(notes).trim() : null,
    },
    create: {
      userId,
      name: (name && String(name).trim()) || normalized.domain,
      domain: normalized.domain,
      primaryUrl: normalized.primaryUrl,
      notes: notes ? String(notes).trim() : null,
    },
  });

  res.status(201).json({ competitor });
}

export async function deleteCompetitor(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  await prisma.competitor.deleteMany({
    where: { id, userId },
  });

  res.json({ success: true });
}