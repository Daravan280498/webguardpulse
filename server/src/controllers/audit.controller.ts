import { launchAuditBrowser } from '../utils/browser.utils';
import * as cheerio from 'cheerio';
import { Request, Response } from 'express';
import { createAuditSchema } from '../validators/audit.validator';
import {
  compareTwoAudits,
  deleteUserAudit,
  getAuditDetails,
  getAuditProgress,
  getDashboardOverviewData,
  listUserAudits,
  startNewAudit,
} from '../services/audit.service';
import { assertSafePublicUrl } from '../utils/url.utils';

function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '""';
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
}

export async function handleCreateAudit(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const parsed = createAuditSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid audit configuration' });
      return;
    }
    const audit = await startNewAudit(req.user.id, parsed.data);
    res.status(201).json({ audit });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to start audit';
    res.status(400).json({ message });
  }
}

export async function handleListAudits(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const audits = await listUserAudits(req.user.id);
    res.status(200).json({ audits });
  } catch (err) {
    console.error('List audits error:', err);
    res.status(500).json({ message: 'Failed to retrieve audits' });
  }
}

export async function handleGetDashboardOverview(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const overview = await getDashboardOverviewData(req.user.id);
    res.status(200).json(overview);
  } catch (err) {
    console.error('Dashboard overview error:', err);
    res.status(500).json({ message: 'Failed to load dashboard overview' });
  }
}

export async function handleCompareAudits(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const baseId = String(req.query.baseId || '');
    const targetId = String(req.query.targetId || '');
    if (!baseId || !targetId) {
      res.status(400).json({ message: 'Both baseId and targetId query parameters are required' });
      return;
    }
    const comparison = await compareTwoAudits(req.user.id, baseId, targetId);
    if (!comparison) {
      res.status(404).json({ message: 'One or both audits were not found' });
      return;
    }
    res.status(200).json({ comparison });
  } catch (err) {
    console.error('Compare audits error:', err);
    res.status(500).json({ message: 'Failed to compare audits' });
  }
}

export async function handleGetAudit(req: Request, res: Response): Promise<void> {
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
    res.status(200).json({ audit });
  } catch (err) {
    console.error('Get audit error:', err);
    res.status(500).json({ message: 'Failed to retrieve audit details' });
  }
}

export async function handleGetAuditProgress(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const progress = await getAuditProgress(req.user.id, String(req.params.id));
    if (!progress) {
      res.status(404).json({ message: 'Audit not found' });
      return;
    }
    res.status(200).json({ progress });
  } catch (err) {
    console.error('Get audit progress error:', err);
    res.status(500).json({ message: 'Failed to retrieve audit progress' });
  }
}

export async function handleInspectAuditImages(req: Request, res: Response): Promise<void> {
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

    await assertSafePublicUrl(audit.targetUrl);
    const pageRes = await fetch(audit.targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VanguardPulseMediaBot/1.0)' },
      signal: AbortSignal.timeout(12000),
    });
    const html = await pageRes.text();
    const $ = cheerio.load(html);

    const seen = new Set<string>();
    const candidates: {
      url: string;
      alt: string | null;
      sourceType: 'IMG_TAG' | 'BACKGROUND_IMAGE' | 'VIDEO' | 'PICTURE_SOURCE';
    }[] = [];

    const addCandidate = (
      rawUrl: string,
      alt: string | null,
      sourceType: 'IMG_TAG' | 'BACKGROUND_IMAGE' | 'VIDEO' | 'PICTURE_SOURCE'
    ) => {
      const cleaned = rawUrl.trim().replace(/^["']|["']$/g, '').replace(/&amp;/g, '&');
      if (!cleaned || cleaned.startsWith('data:') || cleaned.startsWith('blob:')) return;
      try {
        const resolved = new URL(cleaned, audit.targetUrl).toString();
        if (!seen.has(resolved)) {
          seen.add(resolved);
          candidates.push({ url: resolved, alt, sourceType });
        }
      } catch {}
    };

    // 1. Static HTML <img>, <picture>, inline/style background-image, and <video>
    $('img').each((_i, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src') || '';
      const altAttr = $(el).attr('alt');
      addCandidate(src, altAttr !== undefined ? altAttr : null, 'IMG_TAG');
    });

    $('picture source[srcset]').each((_i, el) => {
      const srcset = $(el).attr('srcset') || '';
      const firstUrl = srcset.split(',')[0]?.trim().split(/\s+/)[0] || '';
      addCandidate(firstUrl, '(responsive picture source)', 'PICTURE_SOURCE');
    });

    const bgUrlRegex = /background(?:-image)?\s*:[^;{}]*url\(\s*([^)]+)\s*\)/gi;
    $('[style*="background"]').each((_i, el) => {
      const styleAttr = $(el).attr('style') || '';
      let match: RegExpExecArray | null;
      while ((match = bgUrlRegex.exec(styleAttr)) !== null) {
        addCandidate(match[1], '(CSS background-image)', 'BACKGROUND_IMAGE');
      }
    });
    $('style').each((_i, el) => {
      const cssText = $(el).html() || '';
      let match: RegExpExecArray | null;
      while ((match = bgUrlRegex.exec(cssText)) !== null) {
        addCandidate(match[1], '(CSS stylesheet background)', 'BACKGROUND_IMAGE');
      }
    });

    $('video').each((_i, el) => {
      const poster = $(el).attr('poster') || '';
      if (poster) addCandidate(poster, '(Video poster thumbnail)', 'IMG_TAG');
      const vSrc = $(el).attr('src') || '';
      if (vSrc) addCandidate(vSrc, '(HTML5 Video)', 'VIDEO');
    });
    $('video source[src]').each((_i, el) => {
      const sSrc = $(el).attr('src') || '';
      addCandidate(sSrc, '(HTML5 Video source)', 'VIDEO');
    });

    // 2. Playwright Rendered-DOM Scan (captures JS-hydrated Framer/React videos & computed CSS backgrounds)
    let browser;
    try {
      browser = await launchAuditBrowser();
      const context = await browser.newContext({
        viewport: { width: 1366, height: 900 },
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      });
      const page = await context.newPage();
      await page.goto(audit.targetUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForTimeout(1500);

      // Scroll down slightly to trigger IntersectionObserver lazy images & videos
      await page.evaluate(async () => {
        window.scrollTo(0, Math.min(document.body.scrollHeight, 1800));
        await new Promise((r) => setTimeout(r, 700));
        window.scrollTo(0, 0);
      });

      const renderedMedia = await page.evaluate(() => {
        const found: Array<{
          url: string;
          alt: string | null;
          sourceType: 'IMG_TAG' | 'BACKGROUND_IMAGE' | 'VIDEO';
        }> = [];

        document.querySelectorAll('img').forEach((img) => {
          const src = img.currentSrc || img.getAttribute('src') || '';
          if (src) {
            found.push({
              url: src,
              alt: img.hasAttribute('alt') ? img.getAttribute('alt') : null,
              sourceType: 'IMG_TAG',
            });
          }
        });

        document.querySelectorAll('video').forEach((vid) => {
          if (vid.poster) {
            found.push({ url: vid.poster, alt: '(Rendered video poster)', sourceType: 'IMG_TAG' });
          }
          const vSrc = vid.currentSrc || vid.getAttribute('src') || '';
          if (vSrc) {
            found.push({ url: vSrc, alt: '(JS-rendered video)', sourceType: 'VIDEO' });
          }
          vid.querySelectorAll('source').forEach((s) => {
            const sSrc = s.getAttribute('src') || '';
            if (sSrc) {
              found.push({ url: sSrc, alt: '(JS-rendered video source)', sourceType: 'VIDEO' });
            }
          });
        });

        // Inspect computed background-image on visible layout elements
        const allElements = Array.from(document.querySelectorAll('div, section, header, figure, span, a, li')).slice(0, 400);
        for (const el of allElements) {
          const bg = window.getComputedStyle(el).backgroundImage;
          if (bg && bg !== 'none' && bg.includes('url(')) {
            const matches = bg.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g);
            for (const m of matches) {
              if (m[1]) {
                found.push({
                  url: m[1],
                  alt: '(Computed CSS background-image)',
                  sourceType: 'BACKGROUND_IMAGE',
                });
              }
            }
          }
        }

        return found;
      });

      for (const item of renderedMedia) {
        addCandidate(item.url, item.alt, item.sourceType);
      }

      await page.close();
      await context.close();
    } catch (renderErr) {
      console.warn('Rendered DOM media pass skipped; using static HTML candidates:', renderErr);
    } finally {
      if (browser) await browser.close().catch(() => {});
    }

    // 3. Probe each discovered image/video for exact byte weight & MIME format
    const images = await Promise.all(
      candidates.slice(0, 60).map(async (item) => {
        try {
          await assertSafePublicUrl(item.url);

          let assetRes = await fetch(item.url, {
            method: 'HEAD',
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VanguardPulseMediaBot/1.0)' },
            signal: AbortSignal.timeout(9000),
          });

          let ct = (assetRes.headers.get('content-type') || '').toLowerCase();
          let sizeBytes = Number(assetRes.headers.get('content-length') || '0');

          if (!assetRes.ok || sizeBytes === 0) {
            assetRes = await fetch(item.url, {
              method: 'GET',
              headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; VanguardPulseMediaBot/1.0)',
                Accept: 'image/avif,image/webp,image/*,video/*,*/*;q=0.8',
              },
              signal: AbortSignal.timeout(12000),
            });

            if (!assetRes.ok) {
              return {
                imageUrl: item.url,
                altText: item.alt,
                sourceType: item.sourceType,
                format: 'UNKNOWN',
                sizeBytes: 0,
                sizeKb: 0,
                status: 'ERROR' as const,
                recommendation: `Media host returned HTTP ${assetRes.status}.`,
              };
            }

            ct = (assetRes.headers.get('content-type') || ct).toLowerCase();
            const buf = await assetRes.arrayBuffer();
            sizeBytes = buf.byteLength;
          }

          const sizeKb = Math.round((sizeBytes / 1024) * 10) / 10;

          let format = 'UNKNOWN';
          if (ct.includes('mp4') || /\.mp4(\?|$)/i.test(item.url)) format = 'MP4';
          else if (ct.includes('webm') || /\.webm(\?|$)/i.test(item.url)) format = 'WEBM';
          else if (ct.includes('webp') || item.url.toLowerCase().includes('.webp')) format = 'WEBP';
          else if (ct.includes('avif') || item.url.toLowerCase().includes('.avif')) format = 'AVIF';
          else if (ct.includes('jpeg') || ct.includes('jpg') || /\.jpe?g(\?|$)/i.test(item.url)) format = 'JPEG';
          else if (ct.includes('png') || /\.png(\?|$)/i.test(item.url)) format = 'PNG';
          else if (ct.includes('svg') || /\.svg(\?|$)/i.test(item.url)) format = 'SVG';
          else if (ct.includes('gif') || /\.gif(\?|$)/i.test(item.url)) format = 'GIF';

          const isVideo = item.sourceType === 'VIDEO' || format === 'MP4' || format === 'WEBM';

          let status: 'OPTIMAL' | 'LEGACY_FORMAT' | 'WARNING_HEAVY' | 'CRITICAL_TOO_LARGE' = 'OPTIMAL';
          let recommendation = 'Good size and modern delivery.';

          if (isVideo) {
            if (sizeBytes >= 5 * 1024 * 1024) {
              status = 'CRITICAL_TOO_LARGE';
              recommendation = `Very heavy video (${(sizeKb / 1024).toFixed(2)} MB)! Compress bitrate or stream via WebM/HLS under 3 MB.`;
            } else if (sizeBytes >= 2 * 1024 * 1024) {
              status = 'WARNING_HEAVY';
              recommendation = `Large background video (${(sizeKb / 1024).toFixed(2)} MB). Set preload="none" and provide a lightweight poster image.`;
            } else {
              recommendation = `Video payload (${sizeKb} KB) is reasonably lightweight.`;
            }
          } else {
            if (sizeBytes >= 500 * 1024) {
              status = 'CRITICAL_TOO_LARGE';
              recommendation = `Too large (${sizeKb} KB)! Compress and convert ${format} to WebP/AVIF (< 150 KB).`;
            } else if (sizeBytes >= 200 * 1024) {
              status = 'WARNING_HEAVY';
              recommendation = `Heavy image (${sizeKb} KB). Resize dimensions and convert ${format} to WebP.`;
            } else if ((format === 'JPEG' || format === 'PNG') && sizeBytes >= 90 * 1024) {
              status = 'LEGACY_FORMAT';
              recommendation = `Convert ${format} (${sizeKb} KB) to WebP/AVIF for faster mobile loading.`;
            }
          }

          return {
            imageUrl: item.url,
            altText: item.alt,
            sourceType: item.sourceType,
            format,
            sizeBytes,
            sizeKb,
            status,
            recommendation,
          };
        } catch {
          return {
            imageUrl: item.url,
            altText: item.alt,
            sourceType: item.sourceType,
            format: 'UNKNOWN',
            sizeBytes: 0,
            sizeKb: 0,
            status: 'ERROR' as const,
            recommendation: 'Failed to load media asset (timeout or hotlink protection).',
          };
        }
      })
    );

    res.status(200).json({ images });
  } catch (err) {
    console.error('Inspect images error:', err);
    res.status(500).json({ message: 'Failed to inspect media sizes and formats' });
  }
}

export async function handleExportBrokenLinksCsv(req: Request, res: Response): Promise<void> {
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

    const header = [
      'Source Page',
      'Broken Destination URL',
      'Anchor Text',
      'HTTP Status',
      'Error Reason',
      'Link Type',
      'Redirect Hops',
      'Severity',
      'Recommended Fix',
    ].join(',');

    const rows = audit.brokenLinks.map((link) =>
      [
        escapeCsvCell(link.sourceUrl),
        escapeCsvCell(link.destinationUrl),
        escapeCsvCell(link.anchorText),
        escapeCsvCell(link.statusCode ?? 'TIMEOUT/ERR'),
        escapeCsvCell(link.errorReason),
        escapeCsvCell(link.linkType),
        escapeCsvCell(link.redirectCount),
        escapeCsvCell(link.severity),
        escapeCsvCell(link.recommendation),
      ].join(',')
    );

    const csv = [header, ...rows].join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="broken-links-${audit.website.domain}-${audit.id.slice(0, 8)}.csv"`
    );
    res.status(200).send(csv);
  } catch (err) {
    console.error('Export broken links CSV error:', err);
    res.status(500).json({ message: 'Failed to export CSV' });
  }
}

export async function handleDeleteAudit(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const deleted = await deleteUserAudit(req.user.id, String(req.params.id));
    if (!deleted) {
      res.status(404).json({ message: 'Audit not found' });
      return;
    }
    res.status(200).json({ message: 'Audit deleted' });
  } catch (err) {
    console.error('Delete audit error:', err);
    res.status(500).json({ message: 'Failed to delete audit' });
  }
}