import { describe, it, expect } from 'vitest';
import {
  assertSafePublicUrl,
  isPrivateOrReservedIp,
  isSameSite,
  normalizeUrl,
} from '../../server/src/utils/url.utils';

describe('URL Validation, Normalization & SSRF Protection', () => {
  it('blocks loopback, private RFC1918, and cloud metadata IPv4 addresses', () => {
    expect(isPrivateOrReservedIp('127.0.0.1')).toBe(true);
    expect(isPrivateOrReservedIp('10.0.0.5')).toBe(true);
    expect(isPrivateOrReservedIp('172.16.10.4')).toBe(true);
    expect(isPrivateOrReservedIp('192.168.1.1')).toBe(true);
    expect(isPrivateOrReservedIp('169.254.169.254')).toBe(true);
    expect(isPrivateOrReservedIp('8.8.8.8')).toBe(false);
  });

  it('rejects localhost and internal hostnames', async () => {
    await expect(assertSafePublicUrl('http://localhost:5000')).rejects.toThrow();
    await expect(assertSafePublicUrl('http://127.0.0.1/admin')).rejects.toThrow();
    await expect(assertSafePublicUrl('http://169.254.169.254/latest/meta-data')).rejects.toThrow();
  });

  it('normalizes URLs by stripping fragments, tracking params, and trailing slashes', () => {
    const raw = 'HTTPS://Example.COM/blog/post/?utm_source=twitter&b=2&a=1#comments';
    expect(normalizeUrl(raw)).toBe('https://example.com/blog/post?a=1&b=2');
  });

  it('identifies internal vs external links accurately', () => {
    expect(isSameSite('https://www.example.com/about', 'https://example.com')).toBe(true);
    expect(isSameSite('https://google.com', 'https://example.com')).toBe(false);
  });
});