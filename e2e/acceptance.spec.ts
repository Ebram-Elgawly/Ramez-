import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/worlds/letters', '/worlds/sounds', '/worlds/words',
  '/worlds/writing', '/worlds/games', '/worlds/stories', '/worlds/listening',
  '/adults', '/not-a-route'];

test('acceptance: refresh on every route renders real content', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const path of routes) {
    await page.goto(path);
    await expect(page.locator('main h1'), path).toBeVisible();
    await page.reload();
    await expect(page.locator('main h1'), `refresh ${path}`).toBeVisible();
    await expect(page.locator('.route-loading'), path).toHaveCount(0);
    expect((await page.locator('main').innerText()).trim().length, path).toBeGreaterThan(40);
  }
  expect(errors).toEqual([]);
});

test('acceptance: simulated lazy chunk failure shows error boundary, not blank', async ({ page }) => {
  await page.route('**/assets/GamesPage-*.js', (route) => route.abort());
  await page.goto('/worlds/games');
  await expect(page.getByRole('alert')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('button', { name: /إعادة التحميل/ })).toBeVisible();
  await expect(page.locator('main')).not.toBeEmpty();
});

test('acceptance: stories and listening are real activity worlds with working back link', async ({ page }) => {
  await page.goto('/worlds/stories');
  await expect(page.locator('main h1')).toHaveText('كل حرف له حكايته! 📖');
  await expect(page.locator('.letter-card')).toHaveCount(28);
  await page.goto('/worlds/listening');
  await expect(page.locator('main h1')).toHaveText('محطة الاستماع');
  await expect(page.getByRole('heading', { name: /فَرِيقُ الْإِمْلَاءِ/ })).toBeVisible();
  await page.locator('.back-link').click();
  await expect(page).toHaveURL(/#worlds$/);
  await expect(page.locator('#worlds')).toBeVisible();
});

test('acceptance: letters overflow-free at 375/390/768 and axe clean', async ({ page }) => {
  for (const width of [375, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/worlds/letters');
    await expect(page.locator('.letter-card')).toHaveCount(28);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `${width}px`).toBeLessThanOrEqual(1);
  }
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious).toEqual([]);
  await page.screenshot({ path: 'docs/screenshots/acceptance-letters-768.png' });
});

test('acceptance: German LTR on home and stories world, progress language-safe', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await page.goto('/worlds/stories');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jeder Buchstabe hat seine Geschichte! 📖');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await page.screenshot({ path: 'docs/screenshots/acceptance-german-world.png' });
});
