import { Browser, chromium } from 'playwright';

export async function launchAuditBrowser(extraArgs: string[] = []): Promise<Browser> {
  const baseArgs = ['--no-sandbox', '--disable-dev-shm-usage', ...extraArgs];
  const attempts: Array<{ channel?: 'msedge' | 'chrome' }> = [
    {},
    { channel: 'msedge' },
    { channel: 'chrome' },
  ];

  let lastError: unknown;
  for (const opt of attempts) {
    try {
      return await chromium.launch({
        headless: true,
        channel: opt.channel,
        args: baseArgs,
      });
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}