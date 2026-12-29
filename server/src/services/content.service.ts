import * as cheerio from 'cheerio';

const STOP_WORDS = new Set([
  'the','and','for','that','this','with','you','your','are','was','were','been',
  'from','have','has','had','not','but','can','will','would','could','should',
  'about','into','over','after','before','between','under','more','most','some',
  'such','only','own','same','than','too','very','just','also','here','there',
  'when','where','what','which','who','whom','why','how','all','any','both',
  'each','few','other','our','their','his','her','its','they','them','these',
  'those','then','now','out','off','use','used','using','make','like','get',
  'new','one','two','may','well','even','back','way','many','much','must',
]);

function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return matches ? Math.max(1, matches.length) : 1;
}

export async function analyzePageContent(rawUrl: string) {
  const normalizedUrl = rawUrl.startsWith('http') ? rawUrl.trim() : `https://${rawUrl.trim()}`;
  const parsedUrl = new URL(normalizedUrl);

  const response = await fetch(parsedUrl.toString(), {
    headers: { 'User-Agent': 'WebGuardPulseBot/1.0 (+content-explorer)' },
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch page (HTTP ${response.status})`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const title = $('title').first().text().trim();
  const metaDescription = $('meta[name="description"]').attr('content')?.trim() || '';
  const canonical = $('link[rel="canonical"]').attr('href')?.trim() || '';

  const h1Count = $('h1').length;
  const h2Count = $('h2').length;
  const h3Count = $('h3').length;
  const h1Texts = $('h1')
    .map((_, el) => $(el).text().trim())
    .get()
    .filter(Boolean)
    .slice(0, 5);

  const images = $('img');
  const totalImages = images.length;
  const imagesWithAlt = images.filter((_, el) => Boolean($(el).attr('alt')?.trim())).length;

  let internalLinks = 0;
  let externalLinks = 0;
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    try {
      const target = new URL(href, parsedUrl.origin);
      if (target.hostname === parsedUrl.hostname) internalLinks++;
      else externalLinks++;
    } catch {
      internalLinks++;
    }
  });

  // Remove non-content elements before counting words & keywords
  $('script, style, noscript, svg, nav, footer, header').remove();
  const bodyText = $('body').text().replace(/\s+/g, ' ').trim();
  const words = bodyText.match(/[a-zA-Z0-9'-]+/g) || [];
  const wordCount = words.length;
  const readingTimeMin = Math.max(1, Math.ceil(wordCount / 200));

  const sentences = bodyText.split(/[.!?]+/).filter((s) => s.trim().length > 5);
  const sentenceCount = Math.max(1, sentences.length);
  const syllableCount = words.reduce((sum, w) => sum + countSyllables(w), 0);

  // Flesch Reading Ease (0–100, higher = easier to read)
  const rawFlesch =
    wordCount > 0
      ? 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllableCount / wordCount)
      : 0;
  const readabilityScore = Math.max(0, Math.min(100, Math.round(rawFlesch)));

  // Top keywords & density
  const freq: Record<string, number> = {};
  for (const w of words) {
    const lw = w.toLowerCase();
    if (lw.length < 4 || STOP_WORDS.has(lw) || /^\d+$/.test(lw)) continue;
    freq[lw] = (freq[lw] || 0) + 1;
  }

  const topKeywords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([keyword, count]) => ({
      keyword,
      count,
      density: wordCount > 0 ? Number(((count / wordCount) * 100).toFixed(2)) : 0,
    }));

  // Content quality checks
  const issues: Array<{ severity: 'CRITICAL' | 'WARNING' | 'INFO'; message: string }> = [];
  let contentScore = 100;

  if (wordCount < 300) {
    issues.push({ severity: 'CRITICAL', message: `Thin content detected (${wordCount} words). Aim for at least 500+ words on key pages.` });
    contentScore -= 25;
  } else if (wordCount < 600) {
    issues.push({ severity: 'WARNING', message: `Moderate content length (${wordCount} words). Expanding depth can help rankings.` });
    contentScore -= 10;
  }

  if (!title) {
    issues.push({ severity: 'CRITICAL', message: 'Missing <title> tag.' });
    contentScore -= 20;
  } else if (title.length < 30 || title.length > 65) {
    issues.push({ severity: 'WARNING', message: `Title length is ${title.length} chars (recommended: 30–65 chars).` });
    contentScore -= 8;
  }

  if (!metaDescription) {
    issues.push({ severity: 'WARNING', message: 'Missing meta description.' });
    contentScore -= 12;
  } else if (metaDescription.length < 110 || metaDescription.length > 165) {
    issues.push({ severity: 'INFO', message: `Meta description is ${metaDescription.length} chars (recommended: 110–165 chars).` });
    contentScore -= 4;
  }

  if (h1Count === 0) {
    issues.push({ severity: 'CRITICAL', message: 'No <h1> heading found on the page.' });
    contentScore -= 15;
  } else if (h1Count > 1) {
    issues.push({ severity: 'WARNING', message: `Multiple <h1> tags found (${h1Count}). Prefer a single main H1.` });
    contentScore -= 8;
  }

  if (h2Count === 0) {
    issues.push({ severity: 'INFO', message: 'No <h2> subheadings found. Break content into scannable sections.' });
    contentScore -= 5;
  }

  if (totalImages > 0 && imagesWithAlt < totalImages) {
    const missing = totalImages - imagesWithAlt;
    issues.push({ severity: 'WARNING', message: `${missing} of ${totalImages} image(s) are missing alt text.` });
    contentScore -= Math.min(12, missing * 2);
  }

  if (!canonical) {
    issues.push({ severity: 'INFO', message: 'No canonical link tag found.' });
    contentScore -= 4;
  }

  if (readabilityScore < 40 && wordCount >= 100) {
    issues.push({ severity: 'WARNING', message: `Readability is low (${readabilityScore}/100). Use shorter sentences and simpler words.` });
    contentScore -= 8;
  }

  return {
    url: parsedUrl.toString(),
    analyzedAt: new Date().toISOString(),
    contentScore: Math.max(0, Math.min(100, contentScore)),
    title,
    titleLength: title.length,
    metaDescription,
    metaDescriptionLength: metaDescription.length,
    canonical,
    wordCount,
    readingTimeMin,
    readabilityScore,
    headings: { h1Count, h2Count, h3Count, h1Texts },
    images: { totalImages, imagesWithAlt, missingAlt: totalImages - imagesWithAlt },
    links: { internalLinks, externalLinks },
    topKeywords,
    issues,
  };
}