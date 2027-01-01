import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('exact parity: old order, wide cards, animal garden, start screens', async ({ page }) => {
  await page.goto('/worlds/games-city');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('هَيَّا نَلْعَب');
  const cards = page.getByTestId('game-folder-card');
  await expect(cards).toHaveCount(15);
  const hrefs = await cards.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  expect(hrefs).toEqual([
    '/worlds/games-city/crocodile', '/worlds/games-city/duck', '/worlds/games-city/fox',
    '/worlds/games-city/animal-garden', '/worlds/games-city/heroes',
    '/worlds/games-city/word-search', '/worlds/games-city/dictation',
    '/worlds/games-city/picture-letter', '/worlds/games-city/weekend',
    '/worlds/games-city/who-am-i', '/worlds/games-city/guesser',
    '/worlds/games-city/flags', '/worlds/games-city/name-wheel',
    '/worlds/games-city/words-from-letters', '/worlds/games-city/build-word',
  ]);
  await expect(page.locator('.legacy-garden-card')).toHaveCount(28);
  await expect(page.getByText('العب الآن ←').first()).toBeVisible();

  // Crocodile start card like the old adventure, then HUD dots.
  await page.goto('/worlds/games-city/crocodile');
  await expect(page.getByRole('button', { name: /اِبْدَأِ الْمُغَامَرَةَ/ })).toBeVisible();
  await page.getByTestId('catch-start').click();
  await expect(page.locator('.catch-dots span')).toHaveCount(10);

  // Heroes: letter grid -> confirm -> stadium with draggable ball.
  await page.goto('/worlds/games-city/heroes');
  await expect(page.locator('.heroes-letter-card')).toHaveCount(28);
  await page.getByRole('button', { name: 'ب باء' }).click();
  await expect(page.getByText(/اخترت حرف باء/)).toBeVisible();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  await expect(page.locator('.heroes-stadium')).toBeVisible();
  await expect(page.getByText(/تبقّى 10 كرات/)).toBeVisible();

  // Flags: original SVG flag, 1/23, info + skip.
  await page.goto('/worlds/games-city/flags');
  await expect(page.locator('.flag-svg')).toBeVisible();
  await expect(page.locator('body')).toContainText('1 / 23');
  await page.getByRole('button', { name: /معلومة عن الدولة/ }).click();
  await expect(page.locator('body')).toContainText('القاهرة');

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});
