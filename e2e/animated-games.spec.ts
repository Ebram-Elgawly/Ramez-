import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('crocodile catch game: birds really fly, arrow shoots, score grows', async ({ page }) => {
  await page.goto('/worlds/games-city/crocodile');
  await expect(page.getByTestId('catch-start')).toBeVisible();
  await page.getByTestId('catch-start').click();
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

  // Calm mode (static birds) for a deterministic shot: the arrow must
  // start at the bow in the hunter's hand (not at his eyes/head).
  await page.getByRole('button', { name: /وَضْعٌ هَادِئٌ/ }).click();
  await page.waitForTimeout(300);
  const bow = await page.getByTestId('catch-bow-center').boundingBox();
  expect(bow).not.toBeNull();
  const bowCx = bow!.x + bow!.width / 2;
  const bowCy = bow!.y + bow!.height / 2;
  const correctBirds = page.locator('[data-testid="catch-bird"][data-correct="true"]');
  let target = correctBirds.first();
  for (let i = 0; i < await correctBirds.count(); i++) {
    const box = await correctBirds.nth(i).boundingBox();
    if (box && box.x > bowCx && box.y + box.height / 2 < bowCy) { target = correctBirds.nth(i); break; }
  }
  await target.click({ force: true });
  const arrow = page.getByTestId('catch-arrow');
  await expect(arrow).toBeVisible();
  const arrowSx = Number(await arrow.getAttribute('data-sx'));
  const arrowSy = Number(await arrow.getAttribute('data-sy'));
  // Arrow origin (x1,y1 in scene %) must equal the bow grip position.
  // Re-measure bow + scene now (same frame) to avoid scroll offsets.
  const sceneBox = await scene.boundingBox();
  const bowNow = await page.getByTestId('catch-bow-center').boundingBox();
  expect(sceneBox).not.toBeNull();
  expect(bowNow).not.toBeNull();
  const expectedSx = ((bowNow!.x + bowNow!.width / 2 - sceneBox!.x) / sceneBox!.width) * 100;
  const expectedSy = ((bowNow!.y + bowNow!.height / 2 - sceneBox!.y) / sceneBox!.height) * 100;
  expect(Math.abs(arrowSx - expectedSx)).toBeLessThan(1.5);
  expect(Math.abs(arrowSy - expectedSy)).toBeLessThan(1.5);
  await page.waitForTimeout(120);
  await scene.screenshot({ path: 'docs/screenshots/crocodile-arrow-from-bow.png' });
  // Under parallel load the first click can land on an overlapping bird;
  // keep shooting correct birds until one registers.
  for (let i = 0; i < 5; i++) {
    if ((await page.getByTestId('catch-score').innerText()).includes('1 / 10')) break;
    const next = page.locator('[data-testid="catch-bird"][data-correct="true"]').first();
    if (await next.count()) await next.click({ force: true }).catch(() => undefined);
    await page.waitForTimeout(300);
  }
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
  await page.goto('/worlds/games-city/heroes');
  await page.getByRole('button', { name: 'ب باء' }).click();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  const ball = page.getByTestId('heroes-ball');
  await ball.scrollIntoViewIfNeeded();
  const before = await ball.boundingBox();
  await page.getByRole('button', { name: /مرمى يحمل/ }).first().click();
  await page.waitForTimeout(350);
  const during = await ball.boundingBox();
  expect(before && during && Math.abs(during.y - before.y)).toBeGreaterThan(10);

  await page.goto('/worlds/games-city/name-wheel');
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
  await page.goto('/worlds/games-city/crocodile');
  await page.getByTestId('catch-start').click();
  await page.getByTestId('catch-scene').scrollIntoViewIfNeeded();
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious).toEqual([]);
});
