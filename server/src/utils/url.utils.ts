import dns from 'dns/promises';
import net from 'net';

const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'msclkid',
]);

export function parseAndEnsureProtocol(rawInput: string): URL {
  const trimmed = rawInput.trim();
  if (!trimmed) throw new Error('URL cannot be empty');
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withProtocol);

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS protocols are permitted');
  }
  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    throw new Error('Please enter a valid public domain name');
  }
  return parsed;
}

export function isPrivateOrReservedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }

  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::1' || lower === '::') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) return true;
    if (lower.startsWith('::ffff:')) {
      const mappedV4 = lower.replace('::ffff:', '');
      if (net.isIPv4(mappedV4)) return isPrivateOrReservedIp(mappedV4);
    }
    return false;
  }

  return true;
}

export async function assertSafePublicUrl(targetUrl: string): Promise<URL> {
  const parsed = parseAndEnsureProtocol(targetUrl);
  const hostname = parsed.hostname.toLowerCase();

  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal')
  ) {
    throw new Error('Crawling localhost or internal hostnames is blocked for security');
  }

  if (net.isIP(hostname)) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error('Crawling private or reserved IP addresses is blocked');
    }
    return parsed;
  }

  const records = await dns.lookup(hostname, { all: true }).catch(() => {
    throw new Error(`Unable to resolve DNS for domain: ${hostname}`);
  });

  if (!records || records.length === 0) {
    throw new Error(`No DNS records found for domain: ${hostname}`);
  }

  for (const record of records) {
    if (isPrivateOrReservedIp(record.address)) {
      throw new Error('Target domain resolves to a private or internal IP address');
    }
  }

  return parsed;
}

export function normalizeUrl(rawUrl: string, baseUrl?: string): string | null {
  try {
    const u = baseUrl ? new URL(rawUrl, baseUrl) : new URL(rawUrl);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;

    u.hash = '';
    u.hostname = u.hostname.toLowerCase();

    if ((u.protocol === 'http:' && u.port === '80') || (u.protocol === 'https:' && u.port === '443')) {
      u.port = '';
    }

    const keptParams: [string, string][] = [];
    u.searchParams.forEach((val, key) => {
      if (!TRACKING_PARAMS.has(key.toLowerCase())) keptParams.push([key, val]);
    });
    keptParams.sort(([a], [b]) => a.localeCompare(b));
    u.search = '';
    for (const [k, v] of keptParams) u.searchParams.append(k, v);

    if (u.pathname.length > 1 && u.pathname.endsWith('/')) {
      u.pathname = u.pathname.slice(0, -1);
    }

    return u.toString();
  } catch {
    return null;
  }
}

export function isSameSite(candidateUrl: string, rootOriginUrl: string): boolean {
  try {
    const a = new URL(candidateUrl).hostname.replace(/^www\./, '').toLowerCase();
    const b = new URL(rootOriginUrl).hostname.replace(/^www\./, '').toLowerCase();
    return a === b;
  } catch {
    return false;
  }
}