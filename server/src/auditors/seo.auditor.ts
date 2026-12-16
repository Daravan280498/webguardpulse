import { IssueSeverity } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { CrawlExecutionResult } from '../crawler/crawler.engine';
import { runImageAssetAudit } from './image.auditor';

export interface GeneratedSeoIssue {
  crawledPageId: string | null;
  category: string;
  code: string;
  title: string;
  description: string;
  affectedUrl: string;
  severity: IssueSeverity;
  explanation: string;
  recommendation: string;
  isInconclusive: boolean;
}

export interface SeoAuditSummary {
  issues: GeneratedSeoIssue[];
  seoScore: number;
}

export async function runSeoAudit(
  auditId: string,
  crawlResult: CrawlExecutionResult
): Promise<SeoAuditSummary> {
  const issues: GeneratedSeoIssue[] = [];

  const titleMap = new Map<string, string[]>();
  const descMap = new Map<string, string[]>();
  const canonicalMap = new Map<string, string[]>();

  // Track incoming internal link counts to flag Orphan Pages
  const incomingInternalLinks = new Map<string, number>();
  for (const link of crawlResult.allDiscoveredLinks) {
    if (link.isInternal) {
      incomingInternalLinks.set(
        link.destinationUrl,
        (incomingInternalLinks.get(link.destinationUrl) || 0) + 1
      );
    }
  }

  for (const ctx of crawlResult.pages) {
    const { pageId, fetchResult, parsed } = ctx;
    const url = fetchResult.finalUrl;

    // Orphan page check (non-root crawled pages with 0 internal inbound links)
    if (ctx.fetchResult.requestedUrl !== crawlResult.pages[0]?.fetchResult.requestedUrl) {
      const inboundCount = incomingInternalLinks.get(url) || 0;
      if (inboundCount === 0) {
        issues.push({
          crawledPageId: pageId,
          category: 'Internal Linking',
          code: 'ORPHAN_PAGE',
          title: 'Orphan page detected (0 incoming internal links)',
          description: 'This page was discovered via sitemap or redirect, but no crawled page links to it internally.',
          affectedUrl: url,
          severity: 'MEDIUM',
          explanation: 'Orphan pages receive little internal link equity and are harder for users and crawlers to navigate to.',
          recommendation: 'Add contextual internal links pointing to this page from relevant category or hub pages.',
          isInconclusive: false,
        });
      }
    }

    if (fetchResult.redirectChain.length >= 2) {
      issues.push({
        crawledPageId: pageId,
        category: 'URL & Redirects',
        code: 'REDIRECT_CHAIN',
        title: 'Redirect chain detected',
        description: `URL went through ${fetchResult.redirectChain.length} redirect hops before reaching the final destination.`,
        affectedUrl: fetchResult.requestedUrl,
        severity: 'MEDIUM',
        explanation: 'Multi-hop redirect chains slow down page discovery and dilute link equity.',
        recommendation: 'Update internal links to point directly to the final canonical destination URL.',
        isInconclusive: false,
      });
    }

    if (url.length > 115) {
      issues.push({
        crawledPageId: pageId,
        category: 'URL & Redirects',
        code: 'LONG_URL',
        title: 'URL exceeds recommended length (115 characters)',
        description: `URL length is ${url.length} characters.`,
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Overly long URLs are truncated in search snippets and harder for users to share.',
        recommendation: 'Use concise, descriptive, hyphen-separated URL slugs.',
        isInconclusive: false,
      });
    }

    const parsedUrlObj = new URL(url);
    if (Array.from(parsedUrlObj.searchParams.keys()).length >= 3) {
      issues.push({
        crawledPageId: pageId,
        category: 'URL & Redirects',
        code: 'EXCESSIVE_URL_PARAMS',
        title: 'Multiple query parameters in indexable URL',
        description: `URL contains ${Array.from(parsedUrlObj.searchParams.keys()).length} query parameters.`,
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Parameter-heavy URLs can create duplicate crawl paths and waste crawl budget.',
        recommendation: 'Consolidate parameterized variants with canonical tags or clean path routing.',
        isInconclusive: false,
      });
    }

    if (!parsed) continue;

    // 1. Title Tag Analysis
    if (!parsed.title) {
      issues.push({
        crawledPageId: pageId,
        category: 'Title Tag',
        code: 'MISSING_TITLE',
        title: 'Missing <title> tag',
        description: 'The page has no <title> element or its text is empty.',
        affectedUrl: url,
        severity: 'CRITICAL',
        explanation: 'The title tag is a primary relevance signal for search engines and defines the clickable headline in SERPs.',
        recommendation: 'Add a unique, descriptive <title> tag between 30 and 60 characters inside <head>.',
        isInconclusive: false,
      });
    } else {
      const normalizedTitle = parsed.title.toLowerCase();
      titleMap.set(normalizedTitle, [...(titleMap.get(normalizedTitle) || []), url]);

      if (parsed.title.length < 20) {
        issues.push({
          crawledPageId: pageId,
          category: 'Title Tag',
          code: 'SHORT_TITLE',
          title: 'Title tag is too short',
          description: `Title "${parsed.title}" is only ${parsed.title.length} characters long.`,
          affectedUrl: url,
          severity: 'MEDIUM',
          explanation: 'Very short titles miss opportunities to describe page context and target relevant search queries.',
          recommendation: 'Expand the title tag to 30–60 characters with clear topic keywords.',
          isInconclusive: false,
        });
      } else if (parsed.title.length > 60) {
        issues.push({
          crawledPageId: pageId,
          category: 'Title Tag',
          code: 'LONG_TITLE',
          title: 'Title tag exceeds 60 characters',
          description: `Title length is ${parsed.title.length} characters and may be truncated in search results.`,
          affectedUrl: url,
          severity: 'LOW',
          explanation: 'Search engines typically truncate titles wider than ~580–600 pixels (roughly 60 characters).',
          recommendation: 'Trim unnecessary words so primary keywords appear within the first 60 characters.',
          isInconclusive: false,
        });
      }
    }

    // 2. Meta Description Analysis
    if (!parsed.metaDescription) {
      issues.push({
        crawledPageId: pageId,
        category: 'Meta Description',
        code: 'MISSING_META_DESCRIPTION',
        title: 'Missing or empty meta description',
        description: 'No <meta name="description"> content was found on this page.',
        affectedUrl: url,
        severity: 'HIGH',
        explanation: 'Without a meta description, search engines auto-generate snippets that may reduce click-through rates.',
        recommendation: 'Write a compelling, unique meta description between 110 and 155 characters.',
        isInconclusive: false,
      });
    } else {
      const normalizedDesc = parsed.metaDescription.toLowerCase();
      descMap.set(normalizedDesc, [...(descMap.get(normalizedDesc) || []), url]);

      if (parsed.metaDescription.length < 70) {
        issues.push({
          crawledPageId: pageId,
          category: 'Meta Description',
          code: 'SHORT_META_DESCRIPTION',
          title: 'Meta description is very short',
          description: `Meta description is ${parsed.metaDescription.length} characters long.`,
          affectedUrl: url,
          severity: 'LOW',
          explanation: 'Short descriptions underutilize available SERP snippet space.',
          recommendation: 'Expand the summary to 110–155 characters highlighting page value.',
          isInconclusive: false,
        });
      } else if (parsed.metaDescription.length > 160) {
        issues.push({
          crawledPageId: pageId,
          category: 'Meta Description',
          code: 'LONG_META_DESCRIPTION',
          title: 'Meta description exceeds 160 characters',
          description: `Meta description is ${parsed.metaDescription.length} characters long.`,
          affectedUrl: url,
          severity: 'LOW',
          explanation: 'Descriptions over 160 characters are frequently cut off with ellipses on desktop and mobile SERPs.',
          recommendation: 'Keep meta descriptions concise (under 155–160 characters).',
          isInconclusive: false,
        });
      }
    }

    // 3. Content Depth & Text-to-HTML Ratio
    if (parsed.wordCount < 250) {
      issues.push({
        crawledPageId: pageId,
        category: 'Content Quality',
        code: 'THIN_CONTENT',
        title: `Thin content detected (${parsed.wordCount} words)`,
        description: `Page contains only ${parsed.wordCount} visible body words (recommended minimum: 300+ words for informational pages).`,
        affectedUrl: url,
        severity: 'MEDIUM',
        explanation: 'Pages with minimal textual content struggle to rank for competitive organic queries.',
        recommendation: 'Enrich the page with helpful, original copy, FAQs, or structured product/service details.',
        isInconclusive: false,
      });
    }

    if (fetchResult.pageSizeBytes > 0) {
      const estimatedTextBytes = parsed.wordCount * 6;
      const ratio = (estimatedTextBytes / fetchResult.pageSizeBytes) * 100;
      if (ratio < 8 && fetchResult.pageSizeBytes > 25000) {
        issues.push({
          crawledPageId: pageId,
          category: 'Content Quality',
          code: 'LOW_TEXT_HTML_RATIO',
          title: `Low text-to-HTML ratio (${ratio.toFixed(1)}%)`,
          description: `HTML payload is ${(fetchResult.pageSizeBytes / 1024).toFixed(0)} KB while readable text accounts for ~${ratio.toFixed(1)}%.`,
          affectedUrl: url,
          severity: 'LOW',
          explanation: 'Excessive inline scripts, bloated DOM wrappers, or inline styles dilute content density.',
          recommendation: 'Externalize inline CSS/JS and streamline nested HTML markup.',
          isInconclusive: false,
        });
      }
    }

    // 4. Heading & Topic Alignment Analysis
    if (parsed.h1Tags.length === 0) {
      issues.push({
        crawledPageId: pageId,
        category: 'Headings',
        code: 'MISSING_H1',
        title: 'Missing H1 heading',
        description: 'No <h1> element was detected on the page.',
        affectedUrl: url,
        severity: 'HIGH',
        explanation: 'The H1 establishes the primary semantic topic of the document for both crawlers and assistive technologies.',
        recommendation: 'Add a single descriptive <h1> heading near the top of the main content.',
        isInconclusive: false,
      });
    } else if (parsed.h1Tags.length > 1) {
      issues.push({
        crawledPageId: pageId,
        category: 'Headings',
        code: 'MULTIPLE_H1',
        title: `Multiple H1 headings found (${parsed.h1Tags.length})`,
        description: `Page contains ${parsed.h1Tags.length} <h1> tags.`,
        affectedUrl: url,
        severity: 'MEDIUM',
        explanation: 'Multiple H1 tags can dilute primary topic hierarchy.',
        recommendation: 'Retain one primary <h1> for the main page title and convert secondary headings to <h2>.',
        isInconclusive: false,
      });
    } else if (parsed.title) {
      // Check keyword/topic overlap between Title and H1
      const titleWords = new Set(
        parsed.title
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, '')
          .split(/\s+/)
          .filter((w) => w.length > 3)
      );
      const h1Words = parsed.h1Tags[0]
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 3);

      const hasOverlap = h1Words.some((w) => titleWords.has(w));
      if (titleWords.size > 0 && h1Words.length > 0 && !hasOverlap) {
        issues.push({
          crawledPageId: pageId,
          category: 'Content Quality',
          code: 'TITLE_H1_TOPIC_MISMATCH',
          title: 'Title tag and H1 heading share no primary keywords',
          description: `Title ("${parsed.title}") and H1 ("${parsed.h1Tags[0]}") appear misaligned.`,
          affectedUrl: url,
          severity: 'LOW',
          explanation: 'Consistent topic terminology between <title> and <h1> reinforces topical relevance for search engines.',
          recommendation: 'Align your H1 phrasing with the core target keywords used in your <title> tag.',
          isInconclusive: false,
        });
      }
    }

    const emptyHeadings = parsed.headingsSequence.filter((h) => !h.text);
    if (emptyHeadings.length > 0) {
      issues.push({
        crawledPageId: pageId,
        category: 'Headings',
        code: 'EMPTY_HEADING',
        title: `Empty heading tag(s) detected (${emptyHeadings.length})`,
        description: 'One or more heading tags (H1–H6) contain no text content.',
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Empty heading tags confuse document outlines and screen reader navigation.',
        recommendation: 'Remove empty heading elements or populate them with meaningful section text.',
        isInconclusive: false,
      });
    }

    let hasHierarchySkip = false;
    for (let i = 1; i < parsed.headingsSequence.length; i++) {
      if (parsed.headingsSequence[i].level - parsed.headingsSequence[i - 1].level > 1) {
        hasHierarchySkip = true;
        break;
      }
    }
    if (hasHierarchySkip) {
      issues.push({
        crawledPageId: pageId,
        category: 'Headings',
        code: 'HEADING_HIERARCHY_SKIP',
        title: 'Skipped heading hierarchy level',
        description: 'Heading levels jump non-sequentially (e.g., H1 directly to H3 or H2 to H4).',
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Sequential heading levels improve semantic structure and readability.',
        recommendation: 'Structure headings sequentially (H1 → H2 → H3) without skipping levels.',
        isInconclusive: false,
      });
    }

    // 5. Image Alt SEO
    const missingAltAttrCount = parsed.imageDetails.filter((img) => img.alt === undefined).length;
    const emptyAltAttrCount = parsed.imageDetails.filter(
      (img) => img.alt !== undefined && img.alt.trim() === ''
    ).length;

    if (missingAltAttrCount > 0) {
      issues.push({
        crawledPageId: pageId,
        category: 'Image SEO',
        code: 'MISSING_IMAGE_ALT',
        title: `${missingAltAttrCount} image(s) missing alt attribute`,
        description: `${missingAltAttrCount} of ${parsed.imagesTotal} <img> tags omit the alt attribute entirely.`,
        affectedUrl: url,
        severity: 'MEDIUM',
        explanation: 'Alt attributes provide image context to search engine crawlers and screen readers.',
        recommendation: 'Add descriptive alt text to informative images, or alt="" for purely decorative graphics.',
        isInconclusive: false,
      });
    }

    if (emptyAltAttrCount > 0) {
      issues.push({
        crawledPageId: pageId,
        category: 'Image SEO',
        code: 'EMPTY_IMAGE_ALT',
        title: `${emptyAltAttrCount} image(s) have empty alt="" text`,
        description: `${emptyAltAttrCount} <img> elements contain an empty alt attribute.`,
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Empty alt attributes mark images as decorative; verify that meaningful content images are not missing descriptions.',
        recommendation: 'Review images with alt="" and add descriptive text for any non-decorative visuals.',
        isInconclusive: false,
      });
    }

    // 6. Social Metadata (Open Graph)
    if (!parsed.hasOpenGraph) {
      issues.push({
        crawledPageId: pageId,
        category: 'Social & SERP',
        code: 'MISSING_OPEN_GRAPH',
        title: 'Missing Open Graph social preview tags',
        description: 'No og:title, og:description, or og:image tags were detected.',
        affectedUrl: url,
        severity: 'LOW',
        explanation: 'Social sharing cards rely on Open Graph tags to render rich previews on LinkedIn, X, WhatsApp, and Slack.',
        recommendation: 'Add og:title, og:description, og:image (1200x630), and og:url in <head>.',
        isInconclusive: false,
      });
    }

    // 7. Canonical Analysis
    if (!parsed.canonicalUrl) {
      issues.push({
        crawledPageId: pageId,
        category: 'Canonical',
        code: 'MISSING_CANONICAL',
        title: 'Missing canonical link tag',
        description: 'No <link rel="canonical"> tag found in <head>.',
        affectedUrl: url,
        severity: 'MEDIUM',
        explanation: 'Self-referencing canonical tags prevent duplicate content issues caused by URL parameters or trailing slashes.',
        recommendation: `Add <link rel="canonical" href="${url}" /> inside <head>.`,
        isInconclusive: false,
      });
    } else {
      try {
        const parsedCan = new URL(parsed.canonicalUrl);
        if (parsedCan.protocol !== 'http:' && parsedCan.protocol !== 'https:') {
          throw new Error('Invalid protocol');
        }
        canonicalMap.set(parsed.canonicalUrl, [
          ...(canonicalMap.get(parsed.canonicalUrl) || []),
          url,
        ]);
      } catch {
        issues.push({
          crawledPageId: pageId,
          category: 'Canonical',
          code: 'INVALID_CANONICAL',
          title: 'Invalid canonical URL',
          description: `Canonical href "${parsed.canonicalUrl}" is not a valid absolute HTTP/HTTPS URL.`,
          affectedUrl: url,
          severity: 'HIGH',
          explanation: 'Search engines ignore malformed or relative canonical URLs.',
          recommendation: 'Specify a valid, absolute HTTPS URL in <link rel="canonical">.',
          isInconclusive: false,
        });
      }
    }

    // 8. Indexability Analysis
    const robotsDirective = `${parsed.robotsMeta || ''} ${fetchResult.xRobotsTag || ''}`.toLowerCase();
    if (robotsDirective.includes('noindex')) {
      issues.push({
        crawledPageId: pageId,
        category: 'Indexability',
        code: 'NOINDEX_DIRECTIVE',
        title: 'Page is blocked from indexing (noindex)',
        description: 'Detected a noindex directive in meta robots or X-Robots-Tag HTTP header.',
        affectedUrl: url,
        severity: 'MEDIUM',
        explanation: 'Search engines will exclude this URL from search results while noindex is present.',
        recommendation: 'Confirm whether this page should remain hidden; remove noindex if organic traffic is desired.',
        isInconclusive: false,
      });
    }
  }

  // Cross-page duplicates
  for (const [titleStr, urls] of titleMap.entries()) {
    if (urls.length > 1) {
      for (const u of urls) {
        issues.push({
          crawledPageId: null,
          category: 'Title Tag',
          code: 'DUPLICATE_TITLE',
          title: 'Duplicate title tag across multiple pages',
          description: `Title "${titleStr}" is shared across ${urls.length} crawled pages.`,
          affectedUrl: u,
          severity: 'HIGH',
          explanation: 'Duplicate titles make it difficult for search engines to distinguish which page should rank for a topic.',
          recommendation: 'Write a distinct, page-specific <title> for each URL.',
          isInconclusive: false,
        });
      }
    }
  }

  for (const [, urls] of descMap.entries()) {
    if (urls.length > 1) {
      for (const u of urls) {
        issues.push({
          crawledPageId: null,
          category: 'Meta Description',
          code: 'DUPLICATE_META_DESCRIPTION',
          title: 'Duplicate meta description across multiple pages',
          description: `Identical meta description found on ${urls.length} crawled pages.`,
          affectedUrl: u,
          severity: 'MEDIUM',
          explanation: 'Unique descriptions improve snippet relevance for individual landing pages.',
          recommendation: 'Customize each page’s meta description to reflect its specific content.',
          isInconclusive: false,
        });
      }
    }
  }

  for (const [targetCan, urls] of canonicalMap.entries()) {
    if (urls.length > 1) {
      for (const u of urls) {
        issues.push({
          crawledPageId: null,
          category: 'Canonical',
          code: 'DUPLICATE_CANONICAL_TARGET',
          title: 'Multiple pages canonicalize to the same URL',
          description: `${urls.length} pages point their canonical tag to ${targetCan}.`,
          affectedUrl: u,
          severity: 'HIGH',
          explanation: 'Accidental shared canonicals can cause search engines to de-index distinct pages.',
          recommendation: 'Verify that non-duplicate pages use self-referencing canonical URLs.',
          isInconclusive: false,
        });
      }
    }
  }

  if (issues.length > 0) {
    await prisma.sEOIssue.createMany({
      data: issues.map((iss) => ({
        auditId,
        crawledPageId: iss.crawledPageId,
        category: iss.category,
        code: iss.code,
        title: iss.title,
        description: iss.description,
        affectedUrl: iss.affectedUrl,
        severity: iss.severity,
        explanation: iss.explanation,
        recommendation: iss.recommendation,
        isInconclusive: iss.isInconclusive,
      })),
    });
  }

  // Run real binary Image Size & Format Audit (JPEG/PNG/WebP/AVIF)
  const imageSummary = await runImageAssetAudit(auditId, crawlResult);
  const allIssues = [...issues, ...imageSummary.issues];

  const confirmedIssues = allIssues.filter((i) => !i.isInconclusive);
  const pageFactor = Math.max(1, crawlResult.pages.length);
  const penaltyPoints = confirmedIssues.reduce((acc, item) => {
    if (item.severity === 'CRITICAL') return acc + 12;
    if (item.severity === 'HIGH') return acc + 7;
    if (item.severity === 'MEDIUM') return acc + 3;
    return acc + 1;
  }, 0);

  const normalizedDeduction = Math.min(100, Math.round(penaltyPoints / Math.sqrt(pageFactor)));
  const seoScore = Math.max(0, 100 - normalizedDeduction);

  return { issues: allIssues, seoScore };
}