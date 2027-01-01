import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('words: discover, match, listen, build, missing, context, progress, German', async ({ page }) => {
  await page.goto('/worlds/words');
  await expect(page.locator('main h1')).toContainText('الكلمات');
  await expect(page.locator('.word-card')).toHaveCount(33);
  await expect(page.getByText(/بلا زر صوت وهمي/)).toBeVisible();
  // category filter: school = ظرف، كتاب + 5 original school words
  await page.getByRole('button', { name: 'المدرسة', exact: true }).click();
  await expect(page.locator('.word-card')).toHaveCount(7);
  await page.getByRole('button', { name: 'الكل', exact: true }).click();
  // image match: first target بيت
  const image = page.locator('.activity').nth(1);
  await image.getByRole('button', { name: 'بيت Haus' }).click();
  await expect(image.getByText(/رائع/)).toBeVisible();
  // meaning match: شمس -> Sonne
  const meaning = page.locator('.activity').nth(2);
  await meaning.getByRole('button', { name: 'Sonne' }).click();
  await expect(meaning.getByText(/رائع/)).toBeVisible();
  // listen & choose: خبز, play original audio first
  const listen = page.locator('.activity').nth(3);
  await listen.getByRole('button', { name: /اسمع الكلمة/ }).click();
  await listen.getByRole('button', { name: 'خبز', exact: true }).click();
  await expect(listen.getByText(/رائع/)).toBeVisible();
  // build قمر right-to-left: ق then م then ر
  const build = page.locator('.activity').nth(4);
  await build.getByRole('button', { name: 'ق', exact: true }).click();
  await build.getByRole('button', { name: 'م', exact: true }).click();
  await build.getByRole('button', { name: 'ر', exact: true }).click();
  await expect(build.getByText(/بنيت «قمر»/)).toBeVisible();
  // missing letter: موز -> و
  const missing = page.locator('.activity').nth(5);
  await missing.getByRole('button', { name: 'و', exact: true }).click();
  await expect(missing.getByText(/رائع/)).toBeVisible();
  // context: باب
  const context = page.locator('.activity').nth(6);
  await context.getByRole('button', { name: 'باب', exact: true }).click();
  await expect(context.getByText(/رائع/)).toBeVisible();
  await page.reload();
  await expect(page.locator('main h1')).toContainText('الكلمات');
  const stored = await page.evaluate(() => localStorage.getItem('ramez-progress-v1') ?? '');
  expect(stored).toContain('words-image-w2');
  expect(stored).toContain('words-build-w21');
  expect(stored).toContain('word-w7');
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('main h1')).toContainText('Wörterwelt');
});

test('words: profiles differ, responsive 320, axe clean', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/worlds/words');
  await expect(page.locator('main h1')).toBeVisible();
  const image = page.locator('.activity').nth(1);
  await expect(image.locator('.choice-button')).toHaveCount(3);
  await page.locator('.level-switch').first().locator('button').nth(2).click();
  await expect(image.locator('.choice-button')).toHaveCount(6);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.screenshot({ path: 'docs/screenshots/words-320.png' });
});
