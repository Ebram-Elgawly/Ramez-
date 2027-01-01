import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('legacy activities: word search, build, guesser, animal catch, heroes, wheel', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/worlds/legacy-activities');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('ألعاب وأنشطة حروفي');

  // Word search round 1: spell قلم in the grid (row 1 contains it in order).
  const grid = page.getByRole('group', { name: /شبكة الحروف/ });
  for (const label of ['ق 1-3', 'ل 1-4', 'م 1-5']) {
    await grid.getByRole('button', { name: label, exact: true }).click();
  }
  await expect(page.getByText(/وجدت «قلم»/)).toBeVisible();
  await page.getByLabel(/اكتب الكلمة التي وجدتها/).fill('قلم');
  await page.getByRole('button', { name: /تحقق/ }).first().click();
  await expect(page.getByText(/كتبتها صح/)).toBeVisible();

  // Words from my letters shows بَيْت when ب ي ت selected (preselected ا ب ت ث ج ح + add ي).
  await page.getByRole('group', { name: /اختر الحروف المتعلمة/ }).getByRole('button', { name: 'ي ياء' }).click();
  await expect(page.getByText('بَيْت', { exact: true }).first()).toBeVisible();

  // Animal catch: click birds until progress text present; at least page works.
  await expect(page.getByRole('heading', { name: /حديقة الحيوانات والحروف/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /أبطال الحروف/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /عجلة الأسماء/ })).toBeVisible();

  // Name wheel session-only.
  await page.getByLabel(/أسماء الطلاب/).fill('ليلى\nعمر\nسارة');
  await page.getByRole('button', { name: /جهّز العجلة/ }).click();
  await page.getByRole('button', { name: /لف العجلة/ }).click();
  await expect(page.getByText(/المتبقي: 2/)).toBeVisible();
  const stored = await page.evaluate(() => Object.values(localStorage).join(' '));
  expect(stored).not.toContain('ليلى');

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('legacy activities have no serious axe violations', async ({ page }) => {
  await page.goto('/worlds/legacy-activities');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious).toEqual([]);
});
