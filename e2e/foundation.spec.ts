import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const viewports = [
  { width: 320, height: 568 }, { width: 360, height: 800 },
  { width: 375, height: 812 }, { width: 390, height: 844 }, { width: 430, height: 932 },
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
  await expect(page.getByRole('heading', { level: 1 })).toContainText('بَطَلَ');
  await page.getByRole('button', { name: /ابنِ/ }).click();
  await expect(page.getByText('طريقك الحالي: ابنِ')).toBeVisible();
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Champion');
  expect(errors).toEqual([]);
});

test('world, adults and 404 routes are real', async ({ page }) => {
  await page.goto('/worlds/letters');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('كل حرف هو مغامرة!');
  await expect(page.locator('.letter-card').first()).toBeVisible();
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

test('language persists after refresh and invalid value falls back to Arabic', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page).toHaveTitle(/Buchstabenreise/);
  await page.evaluate(() => localStorage.setItem('ramez-locale', 'xx'));
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('worlds nav scrolls section into view from home and adults', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'العوالم' }).click();
  await expect(page).toHaveURL(/#worlds$/);
  await expect.poll(async () => page.evaluate(() => {
    const el = document.getElementById('worlds')!;
    const r = el.getBoundingClientRect();
    return r.top >= 0 && r.top < window.innerHeight;
  })).toBe(true);
  await page.goto('/adults');
  await page.getByRole('link', { name: 'العوالم' }).click();
  await expect.poll(async () => page.evaluate(() => {
    const el = document.getElementById('worlds');
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.top >= 0 && r.top < window.innerHeight;
  })).toBe(true);
});

test('language icon does not overlap label in RTL or LTR', async ({ page }) => {
  await page.goto('/');
  for (const name of ['Deutsch', 'العربية']) {
    const boxes = await page.evaluate(() => {
      const icon = document.querySelector('.language-button__icon')!.getBoundingClientRect();
      const label = document.querySelector('.language-button span')!.getBoundingClientRect();
      return { icon: { left: icon.left, right: icon.right }, label: { left: label.left, right: label.right } };
    });
    const overlap = Math.min(boxes.icon.right, boxes.label.right) - Math.max(boxes.icon.left, boxes.label.left);
    expect(overlap).toBeLessThanOrEqual(0);
    await page.getByRole('button', { name }).click();
  }
});


test('internal navigation starts at top and back/forward restore scroll', async ({ page }) => {
  // Desktop: the header nav (with العوالم) is visible; mobile uses the tab bar.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.getByRole('link', { name: 'العوالم' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
  await page.waitForTimeout(900);
  const homeScroll = await page.evaluate(() => window.scrollY);
  await page.locator('a[href="/worlds/words"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('عالم الكلمات');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.goBack();
  await expect(page).toHaveURL(/#worlds$/);
  await expect.poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - homeScroll)).toBeLessThan(120);
  await page.goForward();
  await expect(page).toHaveURL(/\/worlds\/words$/);
  await expect.poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - 300)).toBeLessThan(120);
});
