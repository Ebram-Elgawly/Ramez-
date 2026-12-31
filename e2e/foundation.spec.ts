import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const viewports = [
  { width: 375, height: 812 }, { width: 390, height: 844 },
  { width: 768, height: 1024 }, { width: 1024, height: 768 },
  { width: 1440, height: 900 }, { width: 1920, height: 1080 },
];

test('home is Arabic RTL, level switch and German LTR work', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('كل حرف');
  await page.getByRole('button', { name: /ابنِ/ }).click();
  await expect(page.getByText('طريقك الحالي: ابنِ')).toBeVisible();
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Jeder Buchstabe');
  expect(errors).toEqual([]);
});

test('world, adults and 404 routes are real', async ({ page }) => {
  await page.goto('/worlds/letters');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('عالم الحروف');
  await expect(page.getByText(/النشاط التعليمي الكامل لم يُبنَ بعد/)).toBeVisible();
  await page.goto('/adults');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('للكبار');
  await page.goto('/not-a-route');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('غير موجود');
});

for (const viewport of viewports) {
  test(`no horizontal overflow at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    if ([390, 768, 1440].includes(viewport.width)) {
      await page.screenshot({ path: `docs/screenshots/home-${viewport.width}.png`, fullPage: true });
    }
  });
}

test('axe has no serious or critical violations on home and world', async ({ page }) => {
  for (const path of ['/', '/worlds/letters', '/adults']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''));
    expect(blocking, `${path}: ${JSON.stringify(blocking, null, 2)}`).toEqual([]);
  }
});

test('keyboard focus and reduced-motion setting are available', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toContainText('تخط');
  await page.getByText('إعدادات الراحة').click();
  await page.getByLabel('حركة أقل').check();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
});
