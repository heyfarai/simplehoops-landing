import { test, expect } from '@playwright/test';

const ROUTES = [
  '/',
  '/teams',
  '/tournaments',
  '/privacy',
  '/privacy/ko',
  '/terms',
  '/support',
  '/thank-you',
];

for (const url of ROUTES) {
  test(`${url} returns 200 and renders site content`, async ({ page, request }) => {
    const res = await request.get(url);
    expect(res.status()).toBe(200);
    await page.goto(url);
    await expect(page.locator('body')).toContainText(/shuuk/i);
  });
}

test('read the privacy policy in Korean and return to English', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/privacy');
  const policy = page.locator('article');
  const sections = await policy.locator('h2').count();
  await policy.getByRole('link', { name: '한국어' }).click();
  await expect(page).toHaveURL(/\/privacy\/ko$/);
  await expect(policy).toHaveAttribute('lang', 'ko');
  await expect(policy.getByRole('heading', { name: '개인정보 처리방침', exact: true })).toBeVisible();
  await expect(policy.locator('h2')).toHaveCount(sections);
  await expect(policy).toContainText('30일 이내');
  await expect(policy.getByRole('link', { name: '고객 지원 페이지 방문' })).toHaveAttribute('href', '/support');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await policy.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(policy.getByRole('heading', { name: 'Privacy Policy', exact: true })).toBeVisible();
});
