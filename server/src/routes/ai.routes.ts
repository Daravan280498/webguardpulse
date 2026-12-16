import { Router, Request, Response } from 'express';
import { z } from 'zod';
import dotenv from 'dotenv';
import path from 'path';
import { requireAuth } from '../middleware/auth.middleware';
import { getAuditDetails, listUserAudits } from '../services/audit.service';

// Ensure both server/.env and root .env are loaded
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '..', '.env') });

const router = Router();
router.use(requireAuth);

const chatSchema = z.object({
  auditId: z.string().optional(),
  message: z.string().trim().min(1, 'Message is required').max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .max(12)
    .optional(),
});

function buildFallbackAuditReply(
  question: string,
  audit: Awaited<ReturnType<typeof getAuditDetails>>
): string {
  if (!audit) {
    return 'No completed website audit was found yet. Run an audit in **Website Audit** first, and I will analyze your scores, SEO issues, broken links, and Core Web Vitals.';
  }

  const q = question.toLowerCase();
  const confirmedSeo = audit.seoIssues.filter((i) => !i.isInconclusive);
  const topIssues = confirmedSeo.slice(0, 4);
  const home = audit.crawledPages[0];

  if (q.includes('email') || q.includes('client') || q.includes('summary') || q.includes('summarize')) {
    return [
      `### Client Audit Summary for ${audit.targetUrl}`,
      `**Overall Health Score:** ${audit.overallScore ?? 'â€”'}/100 (SEO: ${audit.seoScore ?? 'â€”'}, Performance: ${audit.performanceScore ?? 'â€”'}, Technical SEO: ${audit.technicalSeoScore ?? 'â€”'}, Accessibility: ${audit.accessibilityScore ?? 'â€”'}, Link Health: ${audit.linkHealthScore ?? 'â€”'}).`,
      `**Key Findings (${audit.pagesCrawled} pages crawled):**`,
      `- **Critical Issues:** ${audit.criticalIssuesCount} | **High Priority:** ${audit.highIssuesCount}`,
      `- **Broken / Redirecting Links:** ${audit.brokenLinks.length}`,
      `- **WCAG Accessibility Violations:** ${audit.accessibilityIssues.length}`,
      topIssues.length > 0
        ? `**Top Priority Fixes:**\n${topIssues.map((i) => `- **${i.title}:** ${i.recommendation}`).join('\n')}`
        : '- No major on-page SEO blockers detected.',
    ].join('\n\n');
  }

  if (q.includes('title') || q.includes('meta') || q.includes('description') || q.includes('tag')) {
    const domain = audit.website.domain;
    return [
      `### Optimized Metadata Suggestions for ${audit.targetUrl}`,
      `- **Current Title:** ${home?.title || '(Missing)'}`,
      `- **Suggested Title (54 chars):** ${domain} â€” Official Solutions, Services & Insights`,
      `- **Current Meta Description:** ${home?.metaDescription || '(Missing)'}`,
      `- **Suggested Meta Description (148 chars):** Explore ${domain} for fast, accessible web experiences, expert solutions, and verified technical excellence. Request a consultation today.`,
    ].join('\n\n');
  }

  if (q.includes('performance') || q.includes('speed') || q.includes('lcp') || q.includes('slow')) {
    const mobile = audit.performanceResults.find((p) => p.formFactor === 'MOBILE');
    const desktop = audit.performanceResults.find((p) => p.formFactor === 'DESKTOP');
    return [
      `### Performance & Core Web Vitals Diagnosis (${audit.targetUrl})`,
      `- **Combined Performance Score:** ${audit.performanceScore ?? 'â€”'}/100`,
      mobile
        ? `- **Mobile:** ${mobile.performanceScore ?? 'â€”'}/100 (LCP: ${mobile.lcpMs ? (mobile.lcpMs / 1000).toFixed(2) + 's' : 'â€”'}, CLS: ${mobile.cls?.toFixed(3) ?? 'â€”'})`
        : '- **Mobile:** Not recorded on this run',
      desktop
        ? `- **Desktop:** ${desktop.performanceScore ?? 'â€”'}/100 (LCP: ${desktop.lcpMs ? (desktop.lcpMs / 1000).toFixed(2) + 's' : 'â€”'}, CLS: ${desktop.cls?.toFixed(3) ?? 'â€”'})`
        : '- **Desktop:** Not recorded on this run',
      `**Recommended Actions:** Compress oversized images (>200 KB) to WebP/AVIF in **Image Optimizer**, defer render-blocking scripts, and set explicit \`width\`/\`height\` attributes on media.`,
    ].join('\n\n');
  }

  return [
    `### WebGuardPulse Analysis for ${audit.targetUrl}`,
    `Your overall health score is **${audit.overallScore ?? 'â€”'}/100** across **${audit.pagesCrawled} crawled pages**.`,
    topIssues.length > 0
      ? `**Highest-Impact Fixes Right Now:**\n${topIssues
          .map((i, idx) => `${idx + 1}. **[${i.severity}] ${i.title}** â€” ${i.recommendation}`)
          .join('\n')}`
      : 'All primary on-page SEO checks passed! Check **Broken Links** and **Image Optimizer** for fine-tuning.',
  ].join('\n\n');
}

router.post('/chat', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid chat request' });
      return;
    }

    let targetAuditId = parsed.data.auditId;
    if (!targetAuditId) {
      const audits = await listUserAudits(req.user.id);
      const latestCompleted = audits.find((a) => a.status === 'COMPLETED') || audits[0];
      targetAuditId = latestCompleted?.id;
    }

    const audit = targetAuditId ? await getAuditDetails(req.user.id, targetAuditId) : null;
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey && audit) {
      const compactContext = {
        targetUrl: audit.targetUrl,
        pagesCrawled: audit.pagesCrawled,
        scores: {
          overall: audit.overallScore,
          seo: audit.seoScore,
          performance: audit.performanceScore,
          technicalSeo: audit.technicalSeoScore,
          accessibility: audit.accessibilityScore,
          linkHealth: audit.linkHealthScore,
        },
        homepage: audit.crawledPages[0]
          ? {
              title: audit.crawledPages[0].title,
              metaDescription: audit.crawledPages[0].metaDescription,
              wordCount: audit.crawledPages[0].wordCount,
            }
          : null,
        topSeoIssues: audit.seoIssues
          .filter((i) => !i.isInconclusive)
          .slice(0, 12)
          .map((i) => ({ severity: i.severity, title: i.title, url: i.affectedUrl, fix: i.recommendation })),
        brokenLinksCount: audit.brokenLinks.length,
        sampleBrokenLinks: audit.brokenLinks.slice(0, 6).map((b) => ({
          status: b.statusCode,
          url: b.destinationUrl,
          type: b.linkType,
        })),
        accessibilityViolationsCount: audit.accessibilityIssues.length,
        performance: audit.performanceResults.map((p) => ({
          device: p.formFactor,
          score: p.performanceScore,
          lcpMs: p.lcpMs,
          cls: p.cls,
          tbtMs: p.tbtMs,
        })),
      };

      const systemInstruction = `You are the WebGuardPulse AI SEO & Performance Copilot. Answer concisely, practically, and accurately using ONLY the user's real website audit JSON provided below. Format responses with clean Markdown bullet points and concrete HTML/code fixes.\n\nAUDIT_CONTEXT:\n${JSON.stringify(compactContext)}`;

      const contents = [
        ...(parsed.data.history || []).map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        { role: 'user', parts: [{ text: parsed.data.message }] },
      ];

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
          }),
          signal: AbortSignal.timeout(20000),
        }
      );

      if (geminiRes.ok) {
        const data = (await geminiRes.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          res.status(200).json({
            reply: replyText,
            mode: 'gemini-3.5-flash-lite',
            auditUrl: audit.targetUrl,
          });
          return;
        }
      } else {
        const errBody = await geminiRes.text().catch(() => '');
        console.warn(`Gemini API returned HTTP ${geminiRes.status}:`, errBody.slice(0, 300));
      }
    }

    const reply = buildFallbackAuditReply(parsed.data.message, audit);
    res.status(200).json({
      reply,
      mode: 'local-audit-copilot',
      auditUrl: audit?.targetUrl || null,
    });
  } catch (err) {
    console.error('AI Copilot error:', err);
    res.status(500).json({ message: 'AI Copilot encountered an error' });
  }
});

export default router;