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
