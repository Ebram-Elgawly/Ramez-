import { expect, test } from '@playwright/test';

// The nocked arrow itself flies (no separate red line), then the hunter
// pulls a fresh arrow from the quiver behind his back and nocks it.
test('arrow flies from bow, reloads from back quiver, nocks again', async ({ page }) => {
  await page.goto('/worlds/games-city/crocodile');
  await page.getByTestId('catch-start').click();
  const scene = page.getByTestId('catch-scene');
  await scene.scrollIntoViewIfNeeded();
  await expect(page.getByTestId('catch-quiver')).toBeVisible();
  await expect(page.getByTestId('catch-nocked-arrow')).toBeVisible();
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/1-nocked.png' });

  // Record transient phases with an in-page observer: under parallel load
  // a screenshot can outlast the 0.48s flight / 0.45s reload windows.
  await page.evaluate(() => {
    const seen = new Set<string>();
    (window as unknown as { __phases: Set<string> }).__phases = seen;
    const tick = () => {
      if (document.querySelector('[data-testid="catch-arrow"]')) seen.add('flying');
      if (document.querySelector('[data-testid="catch-reload-arrow"]')) seen.add('reloading');
      if (document.querySelector('[data-testid="catch-nocked-arrow"]')) seen.add('nocked');
    };
    tick();
    window.setInterval(tick, 20);
  });
  await page.evaluate(() => document.querySelector<HTMLButtonElement>('[data-testid="catch-bird"][data-correct="true"]')?.click());
  await page.waitForTimeout(120);
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/2-flying.png' });
  await page.waitForTimeout(450);
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/3-reloading.png' });

  // Fresh arrow nocked and ready again; both transient phases happened.
  await expect(page.getByTestId('catch-nocked-arrow')).toBeVisible({ timeout: 4000 });
  const phases = await page.evaluate(() =>
    [...(window as unknown as { __phases: Set<string> }).__phases]);
  expect(phases).toContain('flying');
  expect(phases).toContain('reloading');
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/4-renocked.png' });
});

// Fast reload (Ramez: the game felt stuck while drawing the next arrow):
// ready again in well under the old ~1.53s (0.48 flight + 1.05 reload),
// and the birds keep flying during the reload instead of freezing.
test('reload is fast and birds keep flying during it', async ({ page }) => {
  await page.goto('/worlds/games-city/duck');
  await page.getByTestId('catch-start').click();
  const scene = page.getByTestId('catch-scene');
  await scene.scrollIntoViewIfNeeded();
  await expect(page.getByTestId('catch-nocked-arrow')).toBeVisible();

  const bird = page.locator('[data-testid="catch-bird"][data-correct="false"]').first();
  const startedAt = Date.now();
  await page.evaluate(() => document.querySelector<HTMLButtonElement>('[data-testid="catch-bird"][data-correct="false"]')?.click());

  // During reload the same bird keeps moving across the scene.
  await expect(page.getByTestId('catch-reload-arrow')).toBeVisible({ timeout: 2000 });
  const before = await bird.boundingBox();
  await page.waitForTimeout(250);
  const after = await bird.boundingBox();
  expect(before && after && Math.abs(after.x - before.x)).toBeGreaterThan(5);

  // Fresh arrow nocked quickly: flight 0.48s + reload 0.45s + overhead.
  await expect(page.getByTestId('catch-nocked-arrow')).toBeVisible({ timeout: 3000 });
  const readyMs = Date.now() - startedAt;
  expect(readyMs).toBeLessThan(1400);

  // And shooting works again immediately after nocking.
  await page.evaluate(() => document.querySelector<HTMLButtonElement>('[data-testid="catch-bird"][data-correct="true"]')?.click());
  await expect(page.getByTestId('catch-arrow')).toBeVisible();
});
