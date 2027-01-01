import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('games city shows old حروفي cards and Play now opens the right game', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // Reachable from main navigation.
  await page.goto('/');
  await page.getByRole('link', { name: 'مدينة الألعاب' }).first().click();
  await expect(page).toHaveURL(/\/worlds\/games-city$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('مدينة الألعاب');

  for (const title of ['التمساح وصيد الحروف', 'البطة وصيد حرف الباء', 'الثعلب وصيد حرف الثاء', 'أبطال الحروف']) {
    await expect(page.getByText(title, { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: `العب الآن: ${title}` })).toBeVisible();
  }

  // Crocodile card opens the animal game preset to حرف التاء.
  await page.getByRole('link', { name: 'العب الآن: التمساح وصيد الحروف' }).click();
  await expect(page).toHaveURL(/legacy-activities\?letter=%D8%AA#animal-catch/);
  await expect(page.getByRole('heading', { name: /حديقة الحيوانات والحروف/ })).toBeVisible();
  await expect(page.getByText(/ساعد التمساح في اصطياد 10 طيور تحمل أشكال حرف التاء/)).toBeVisible();
  await expect(page.getByRole('button', { name: /التمساح وحرف التاء/ })).toHaveAttribute('aria-pressed', 'true');

  // Duck and fox cards preset الباء / الثاء.
  await page.goto('/worlds/games-city');
  await page.getByRole('link', { name: 'العب الآن: البطة وصيد حرف الباء' }).click();
  await expect(page.getByText(/ساعد البطة في اصطياد 10 طيور تحمل أشكال حرف الباء/)).toBeVisible();

  await page.goto('/worlds/games-city');
  await page.getByRole('link', { name: 'العب الآن: الثعلب وصيد حرف الثاء' }).click();
  await expect(page.getByText(/ساعد الثعلب في اصطياد 10 طيور تحمل أشكال حرف الثاء/)).toBeVisible();

  expect(errors).toEqual([]);
});

test('games city has no serious axe violations', async ({ page }) => {
  await page.goto('/worlds/games-city');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious).toEqual([]);
});
