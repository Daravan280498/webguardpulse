import { chromium, Browser } from 'playwright';

export async function launchAuditBrowser(): Promise<Browser> {
  const executablePath = process.env.CHROME_PATH || undefined;

  return chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
    ],
  });
}