import { test, expect } from '@playwright/test';

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:5173';

test.describe('End-to-End Website Audit SaaS Workflow', () => {
  test('Register -> Launch Audit -> View Results -> Open Report', async ({ page }) => {
    const uniqueEmail = `e2e_${Date.now()}@vanguardpulse.local`;

    // 1. Register new user
    await page.goto(`${BASE_URL}/register`);
    await page.getByPlaceholder('Daravan Singh').fill('E2E Test Engineer');
    await page.getByPlaceholder('you@company.com').fill(uniqueEmail);
    await page.getByPlaceholder('••••••••').fill('TestPass123!');
    await page.getByRole('button', { name: /Create Account/i }).click();

    await expect(page).toHaveURL(/\/dashboard/);

    // 2. Navigate to Website Audit & launch crawl against example.com
    await page.getByRole('link', { name: /Website Audit/i }).click();
    await page.getByPlaceholder('https://example.com').fill('https://example.com');
    await page.getByRole('button', { name: /Start Audit/i }).click();

    // 3. Wait for crawl & audit pipeline to complete
    await expect(page.getByText(/COMPLETED/i)).toBeVisible({ timeout: 90000 });

    // 4. Verify SEO Analysis & Reports populate
    await page.getByRole('link', { name: /SEO Analysis/i }).click();
    await expect(page.getByText(/SEO Score:/i)).toBeVisible();

    await page.getByRole('link', { name: /Reports/i }).click();
    await expect(page.getByText(/Comprehensive Website Audit Report/i)).toBeVisible();
  });
});