import { describe, it, expect } from 'vitest';
import { hashPassword, signAuthToken, verifyAuthToken, verifyPassword } from '../../server/src/utils/auth.utils';
import { parseHtmlDocument } from '../../server/src/crawler/parser.service';
import { calculateOverallHealthScore } from '../../server/src/jobs/audit.queue';

describe('Authentication Utilities, HTML Parser & Health Scoring', () => {
  it('hashes and verifies passwords securely without plaintext storage', async () => {
    const hash = await hashPassword('SuperSecretPass99!');
    expect(hash).not.toBe('SuperSecretPass99!');
    expect(await verifyPassword('SuperSecretPass99!', hash)).toBe(true);
    expect(await verifyPassword('WrongPassword', hash)).toBe(false);
  });

  it('signs and verifies JWT tokens', () => {
    const token = signAuthToken('user-123', 'test@example.com');
    const payload = verifyAuthToken(token);
    expect(payload.sub).toBe('user-123');
    expect(payload.email).toBe('test@example.com');
  });

  it('extracts SEO tags, JSON-LD validity, and internal/external links from HTML', () => {
    const sampleHtml = `
      <!doctype html>
      <html lang="en">
        <head>
          <title>Sample Engineering Page</title>
          <meta name="description" content="A thorough technical description for automated testing." />
          <link rel="canonical" href="https://example.com/sample" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>
        </head>
        <body>
          <h1>Main Heading</h1>
          <img src="/hero.png" alt="Hero graphic" />
          <img src="/unlabeled.png" />
          <a href="/contact">Contact Us</a>
          <a href="https://external-site.org/docs">External Docs</a>
        </body>
      </html>
    `;

    const parsed = parseHtmlDocument(sampleHtml, 'https://example.com/sample');
    expect(parsed.title).toBe('Sample Engineering Page');
    expect(parsed.h1Tags).toEqual(['Main Heading']);
    expect(parsed.imagesTotal).toBe(2);
    expect(parsed.imagesMissingAlt).toBe(1);
    expect(parsed.hasViewport).toBe(true);
    expect(parsed.hasLangAttr).toBe(true);
    expect(parsed.jsonLdValid).toBe(true);
    expect(parsed.internalLinksCount).toBe(1);
    expect(parsed.externalLinksCount).toBe(1);
  });

  it('calculates weighted 5-pillar Health Score accurately', () => {
    const score = calculateOverallHealthScore({
      seoScore: 90,          // 90 * 0.30 = 27
      performanceScore: 80,  // 80 * 0.25 = 20
      technicalSeoScore: 100,// 100 * 0.25 = 25
      accessibilityScore: 70,// 70 * 0.10 = 7
      linkHealthScore: 100,  // 100 * 0.10 = 10
    });
    expect(score).toBe(89);
  });
});