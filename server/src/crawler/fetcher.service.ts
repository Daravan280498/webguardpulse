import { assertSafePublicUrl } from '../utils/url.utils';

export interface RedirectHop {
  url: string;
  statusCode: number;
}

export interface FetchPageResult {
  requestedUrl: string;
  finalUrl: string;
  statusCode: number;
  redirectChain: RedirectHop[];
  contentType: string;
  responseTimeMs: number;
  pageSizeBytes: number;
  xRobotsTag: string | null;
  html: string;
  error?: string;
}

const MAX_REDIRECTS = 8;
const USER_AGENT = 'Mozilla/5.0 (compatible; VanguardPulseAuditBot/1.0)';

export async function fetchPageWithRedirects(
  targetUrl: string,
  timeoutMs: number
): Promise<FetchPageResult> {
  const start = Date.now();
  let currentUrl = targetUrl;
  const redirectChain: RedirectHop[] = [];

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      await assertSafePublicUrl(currentUrl);

      const response = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(timeoutMs),
      });

      const status = response.status;

      if (status >= 300 && status < 400) {
        const location = response.headers.get('location');
        redirectChain.push({ url: currentUrl, statusCode: status });
        if (!location) {
          return {
            requestedUrl: targetUrl,
            finalUrl: currentUrl,
            statusCode: status,
            redirectChain,
            contentType: response.headers.get('content-type') || '',
            responseTimeMs: Date.now() - start,
            pageSizeBytes: 0,
            xRobotsTag: response.headers.get('x-robots-tag'),
            html: '',
            error: 'Redirect response missing Location header',
          };
        }
        currentUrl = new URL(location, currentUrl).toString();
        continue;
      }

      const contentType = response.headers.get('content-type') || '';
      const xRobotsTag = response.headers.get('x-robots-tag');
      const isHtml = contentType.includes('text/html') || contentType.includes('application/xhtml+xml');
      const html = isHtml ? await response.text() : '';
      const pageSizeBytes = Buffer.byteLength(html, 'utf8');

      return {
        requestedUrl: targetUrl,
        finalUrl: currentUrl,
        statusCode: status,
        redirectChain,
        contentType,
        responseTimeMs: Date.now() - start,
        pageSizeBytes,
        xRobotsTag,
        html,
      };
    }

    return {
      requestedUrl: targetUrl,
      finalUrl: currentUrl,
      statusCode: 310,
      redirectChain,
      contentType: '',
      responseTimeMs: Date.now() - start,
      pageSizeBytes: 0,
      xRobotsTag: null,
      html: '',
      error: `Exceeded maximum redirect limit (${MAX_REDIRECTS} hops)`,
    };
  } catch (err) {
    return {
      requestedUrl: targetUrl,
      finalUrl: currentUrl,
      statusCode: 0,
      redirectChain,
      contentType: '',
      responseTimeMs: Date.now() - start,
      pageSizeBytes: 0,
      xRobotsTag: null,
      html: '',
      error: err instanceof Error ? err.message : 'Network fetch error',
    };
  }
}