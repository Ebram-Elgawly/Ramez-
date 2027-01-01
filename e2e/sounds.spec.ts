import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('sounds: activities complete, progress persists, German works', async ({ page }) => {
  await page.goto('/worlds/sounds');
  await expect(page.locator('main h1')).toContainText('الأصوات');
  await expect(page.getByText(/ليست صوت الحرف منفردًا/)).toBeVisible();
  // Listen & choose: first target is ب (بيت)
  const first = page.locator('.activity').first();
  await first.getByRole('button', { name: /اسمع كلمة المثال/ }).click();
  await first.getByRole('button', { name: 'ب باء' }).click();
  await expect(first.getByText(/رائع/)).toBeVisible();
  // Same/different first round: same letter
  const same = page.locator('.activity').nth(1);
  await same.getByRole('button', { name: 'نفس الحرف' }).click();
  await expect(same.getByText(/رائع/)).toBeVisible();
  // Harakat lab: first is fatha بَ
  await expect(page.locator('.haraka-card')).toHaveCount(6);
  await page.getByRole('button', { name: 'بَ فتحة' }).click();
  await page.reload();
  await expect(page.locator('main h1')).toContainText('الأصوات');
  const stored = await page.evaluate(() => localStorage.getItem('ramez-progress-v1') ?? '');
  expect(stored).toContain('sounds-listen-2');
  expect(stored).toContain('sounds-haraka-fatha');
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('main h1')).toContainText('Laute');
});

test('sounds: responsive 320 and axe clean', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/worlds/sounds');
  await expect(page.locator('main h1')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.screenshot({ path: 'docs/screenshots/sounds-320.png' });
});

test('sounds 2.2: profiles differ, rapid replay safe, wrong answer retries', async ({ page }) => {
  await page.goto('/worlds/sounds');
  const first = page.locator('.activity').first();
  // wrong answer -> retry feedback, then correct
  await first.getByRole('button', { name: 'ط طاء' }).click();
  await expect(first.getByText(/حاول مرة أخرى/)).toBeVisible();
  await first.getByRole('button', { name: 'ب باء' }).click();
  await expect(first.getByText(/رائع/)).toBeVisible();
  // rapid replay clicks: no error alert, page alive
  const play = first.getByRole('button', { name: /اسمع كلمة المثال/ });
  await play.click(); await play.click(); await play.click();
  await page.waitForTimeout(600);
  await expect(page.getByRole('alert')).toHaveCount(0);
  // Discover: 3 choices + 3-round challenge; Explore: 6 choices
  await expect(first.locator('.choice-button')).toHaveCount(3);
  await expect(page.getByText(/3 جولات/)).toBeVisible();
  await page.locator('.level-switch button').nth(2).click();
  await expect(first.locator('.choice-button')).toHaveCount(6);
  await expect(page.getByText(/5 جولات/)).toBeVisible();
});
