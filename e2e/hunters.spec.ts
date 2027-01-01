import { expect, test } from '@playwright/test';

// Every hunter is a drawn full-body SVG character — no emoji hunter and
// no generic round body for any of the 28 animal-letter games.
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

test('garden shows 28 drawn SVG hunters, no emoji animals', async ({ page }) => {
  await page.goto('/worlds/games-city');
  const cards = page.locator('.legacy-garden-card');
  await expect(cards).toHaveCount(28);
  const kinds = await cards.locator('[data-testid="catch-hunter-character"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute('data-animal-kind')));
  expect(kinds).toHaveLength(28);
  expect(new Set(kinds).size).toBe(28);
  for (const card of await cards.all()) {
    expect(await card.innerText()).not.toMatch(EMOJI);
  }
  await page.locator('.legacy-garden').screenshot({
    path: 'docs/screenshots/hunters/garden.png',
  });
});

for (const [slug, letter, kind, shot] of [
  ['duck', 'ب', 'duck', 'duck'],
  ['fox', 'ث', 'fox', 'fox'],
  ['animal-garden?letter=%D8%A7', 'ا', 'lion', 'lion'],
  ['animal-garden?letter=%D8%AC', 'ج', 'camel', 'camel'],
  ['animal-garden?letter=%D9%81', 'ف', 'elephant', 'elephant'],
  ['animal-garden?letter=%D9%86', 'ن', 'bee', 'bee'],
] as const) {
  test(`${kind} hunter is a full SVG character holding the bow`, async ({ page }) => {
    await page.goto(`/worlds/games-city/${slug}`);
    await page.getByTestId('catch-start').click();
    const scene = page.getByTestId('catch-scene');
    await scene.scrollIntoViewIfNeeded();
    const hunter = scene.locator(
      `[data-testid="catch-hunter-character"][data-letter="${letter}"][data-animal-kind="${kind}"]`);
    await expect(hunter).toBeVisible();
    await expect(scene.getByTestId('catch-quiver')).toBeVisible();
    await expect(scene.getByTestId('catch-nocked-arrow')).toBeVisible();
    const hunterText = await scene.locator('.catch-hunter').innerText();
    expect(hunterText).not.toMatch(EMOJI);
    await scene.screenshot({ path: `docs/screenshots/hunters/${shot}.png` });
  });
}
