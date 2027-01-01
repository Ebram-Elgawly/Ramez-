import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('crocodile catch game: birds really fly, arrow shoots, score grows', async ({ page }) => {
  await page.goto('/worlds/legacy-activities?letter=ت#animal-catch');
  const scene = page.getByTestId('catch-scene');
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toBeVisible();

  const birds = page.getByTestId('catch-bird');
  await expect(birds).toHaveCount(7);

  // A bird changes position over time (real flight, not a static board).
  const first = birds.first();
  const box1 = await first.boundingBox();
  await page.waitForTimeout(900);
  const box2 = await first.boundingBox();
  expect(box1 && box2 && Math.abs(box2.x - box1.x)).toBeGreaterThan(15);

  // Pause, then shoot a correct bird: arrow appears and score becomes 1/10.
  await page.getByTestId('catch-pause').click();
  const correct = page.locator('[data-testid="catch-bird"][data-correct="true"]').first();
  await correct.click({ force: true });
  await expect(page.getByTestId('catch-arrow')).toBeVisible();
  await expect(page.getByTestId('catch-score')).toContainText('1 / 10');

  // Wrong bird: gentle message, score unchanged.
  const wrong = page.locator('[data-testid="catch-bird"][data-correct="false"]').first();
  if (await wrong.count()) {
    await wrong.click({ force: true });
    await expect(page.getByTestId('catch-score')).toContainText('1 / 10');
  }
  await page.screenshot({ path: 'docs/screenshots/crocodile-catch-animated.png' });
});

test('heroes ball flies to the goal and name wheel really spins', async ({ page }) => {
  await page.goto('/worlds/legacy-activities#heroes');
  const ball = page.getByTestId('heroes-ball');
  await ball.scrollIntoViewIfNeeded();
  const before = await ball.boundingBox();
  await page.getByRole('button', { name: /مرمى يحمل/ }).first().click();
  await page.waitForTimeout(350);
  const during = await ball.boundingBox();
  expect(before && during && Math.abs(during.y - before.y)).toBeGreaterThan(10);

  await page.goto('/worlds/legacy-activities#name-wheel');
  await page.getByLabel(/أسماء الطلاب/).fill('أحمد\nبسمة\nتالا\nثائر');
  await page.getByRole('button', { name: /جهّز العجلة/ }).click();
  const disc = page.getByTestId('name-wheel-disc');
  await expect(disc).toBeVisible();
  const transformBefore = await disc.evaluate((el) => getComputedStyle(el).transform);
  await page.getByRole('button', { name: /لف العجلة/ }).click();
  await page.waitForTimeout(700);
  const transformDuring = await disc.evaluate((el) => getComputedStyle(el).transform);
  expect(transformDuring).not.toEqual(transformBefore);
  await expect(page.getByText(/المتبقي: 3/)).toBeVisible({ timeout: 8000 });
});

test('animated games page has no serious axe violations', async ({ page }) => {
  await page.goto('/worlds/legacy-activities?letter=ت#animal-catch');
  await page.getByTestId('catch-scene').scrollIntoViewIfNeeded();
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious).toEqual([]);
});
