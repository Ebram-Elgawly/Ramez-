import { expect, test } from '@playwright/test';

test('home offers one clear next step into the crocodile game', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /خُطْوَتُكَ التَّالِيَةُ/ }).click();
  await expect(page).toHaveURL(/games-city\/crocodile/);
});

test('mobile bottom tab bar navigates to games city', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const tabBar = page.getByRole('navigation', { name: 'التنقل السريع' });
  await expect(tabBar).toBeVisible();
  await tabBar.getByRole('link', { name: /الألعاب/ }).click();
  await expect(page).toHaveURL(/games-city/);
  await expect(page.getByRole('link', { name: /التمساح وصيد الحروف/ })).toBeVisible();
});

test('catch game has speed levels and sound toggle', async ({ page }) => {
  await page.goto('/worlds/games-city/crocodile');
  await page.getByTestId('catch-start').click();
  await page.getByTestId('catch-speed-fast').click();
  await expect(page.getByTestId('catch-speed-fast')).toHaveAttribute('aria-pressed', 'true');
  await page.getByTestId('catch-sound').click();
  await expect(page.getByTestId('catch-sound')).toHaveAttribute('aria-pressed', 'false');
});
