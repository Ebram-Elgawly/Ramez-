import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function openHeroes(page: import('@playwright/test').Page) {
  await page.setViewportSize({ width: 900, height: 760 });
  await page.goto('/worlds/games-city/heroes');
  await page.locator('.heroes-letter-card').first().click();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  await expect(page.getByTestId('heroes-3d-canvas')).toBeVisible();
  await page.waitForTimeout(900);
}

test('heroes 3d: mouse drag aims with power and shoots the ball', async ({ page }) => {
  test.setTimeout(120_000);
  await openHeroes(page);
  const stage = page.getByTestId('heroes-3d');
  await expect(stage).toHaveAttribute('data-ball-state', 'ready');
  await page.getByTestId('heroes-3d-canvas').scrollIntoViewIfNeeded();
  const box = (await page.getByTestId('heroes-3d-canvas').boundingBox())!;
  // Ball sits lower-centre-right of the scene.
  const startX = box.x + box.width * 0.60;
  const startY = box.y + box.height * 0.83;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX - box.width * 0.1, startY - box.height * 0.34, { steps: 6 });
  await expect(stage).toHaveAttribute('data-ball-state', 'aiming');
  const power = await page.getByTestId('heroes-power').evaluate((el) => (el as HTMLElement).style.width);
  expect(parseInt(power)).toBeGreaterThan(15);
  await page.mouse.up();
  await expect(stage).toHaveAttribute('data-ball-state', 'flying');
  // Physics resolves the shot one way or another.
  await expect.poll(async () => stage.getAttribute('data-last-result'), { timeout: 9000 })
    .toMatch(/correct|wrong|miss/);
});

test('heroes 3d: goal button shoots into that goal; axe clean', async ({ page }) => {
  test.setTimeout(120_000);
  await openHeroes(page);
  const stage = page.getByTestId('heroes-3d');
  await page.locator('[data-goal-key]').first().click();
  await expect(stage).toHaveAttribute('data-ball-state', 'flying');
  await expect.poll(async () => stage.getAttribute('data-last-result'), { timeout: 9000 })
    .toMatch(/correct|wrong/);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
});

test('heroes 3d: jersey shows hero name with chosen letter and updates', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 900, height: 760 });
  await page.goto('/worlds/games-city/heroes');
  const samples = [
    { index: 2, letter: 'ت', word: 'تامر', number: '3' },
    { index: 9, letter: 'ر', word: 'رامز', number: '10' },
    { index: 27, letter: 'ي', word: 'ياسمين', number: '28' },
  ];
  for (const [i, sample] of samples.entries()) {
    if (i > 0) await page.getByRole('button', { name: /اختر حرفًا آخر/ }).last().click();
    await page.locator('.heroes-letter-card').nth(sample.index).click();
    await expect(page.getByText(`اسم «${sample.word}»`)).toBeVisible();
    await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
    const stage = page.getByTestId('heroes-3d');
    await expect(stage).toHaveAttribute('data-jersey-letter', sample.letter);
    await expect(stage).toHaveAttribute('data-jersey-word', sample.word);
    await expect(stage).toHaveAttribute('data-jersey-number', sample.number);
    await expect(page.getByTestId('heroes-3d-canvas')).toBeVisible();
  }
});
