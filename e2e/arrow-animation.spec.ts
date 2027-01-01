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

  const bird = page.locator('[data-testid="catch-bird"][data-correct="true"]').first();
  await bird.click({ force: true });
  // Same arrow now flying; bow is empty.
  await expect(page.getByTestId('catch-arrow')).toBeVisible();
  await expect(page.getByTestId('catch-nocked-arrow')).toHaveCount(0);
  await page.waitForTimeout(60);
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/2-flying.png' });

  // Reload from the quiver behind the back.
  await expect(page.getByTestId('catch-reload-arrow')).toBeVisible({ timeout: 3000 });
  await page.waitForTimeout(160);
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/3-reloading.png' });

  // Fresh arrow nocked and ready again.
  await expect(page.getByTestId('catch-nocked-arrow')).toBeVisible({ timeout: 4000 });
  await scene.screenshot({ path: 'docs/screenshots/arrow-animation/4-renocked.png' });
});
