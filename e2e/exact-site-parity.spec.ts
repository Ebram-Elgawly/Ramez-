import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home matches legacy hero, trust cards and learning sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('رفيقك في رحلة تعلّم العربية')).toBeVisible();
  await expect(page.getByRole('heading', { name: /مَرْحَبًا بِكَ/ })).toBeVisible();
  await expect(page.getByText('أنا جَمُول، صديقك في حروفي')).toBeVisible();
  await expect(page.getByRole('link', { name: /ابدأ المغامرة/ })).toBeVisible();
  await expect(page.getByText('رحلتك مفتوحة')).toBeVisible();
  await expect(page.getByText('١٠ أقسام')).toBeVisible();
  await expect(page.getByText('كل الأنشطة متاحة')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'أقسام التعلّم' })).toBeVisible();
});

test('letters page: legacy headings, six non-connectors, animated video place', async ({ page }) => {
  await page.goto('/worlds/letters');
  await expect(page.getByRole('heading', { name: 'كل حرف هو مغامرة!' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /٦ حروف لا تتصل/ })).toBeVisible();
  for (const word of ['بَاب', 'مَدْرَسَة', 'بِذْرَة', 'كُرَة', 'مَزْرَعَة', 'حِوَار']) {
    await expect(page.getByText(word, { exact: true }).first()).toBeVisible();
  }
  // Default selected letter is ب, one of the nine owner-confirmed legacy videos.
  await expect(page.getByRole('heading', { name: /الدرس المتحرك/ })).toBeVisible();
  await expect(page.getByText(/فيديو الحرف الأصلي من الموقع القديم/)).toBeVisible();
  await page.getByRole('button', { name: /تشغيل فيديو حرف باء/ }).click();
  const video = page.locator('video[data-letter="ب"]');
  await expect(video).toBeVisible();
  await expect.poll(async () => video.evaluate((v: HTMLVideoElement) => v.readyState), { timeout: 30_000 }).toBeGreaterThanOrEqual(2);
  await expect.poll(async () => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 30_000 }).toBeGreaterThan(0);
  // Switching to ت swaps in its own legacy video, not ب's.
  await page.getByRole('button', { name: 'ت تاء' }).click();
  await page.getByRole('button', { name: /تشغيل فيديو حرف تاء/ }).click();
  const taVideo = page.locator('video[data-letter="ت"]');
  await expect(taVideo).toBeVisible();
  await expect.poll(async () => taVideo.evaluate((v: HTMLVideoElement) => v.readyState), { timeout: 30_000 }).toBeGreaterThanOrEqual(2);
  // ا had no legacy video: original animated lesson remains.
  await page.getByRole('button', { name: 'ا ألف' }).click();
  await expect(page.getByText(/لم يكن لهذا الحرف فيديو/)).toBeVisible();
  await page.getByRole('button', { name: /تشغيل الدرس/ }).click();
  await expect(page.getByRole('button', { name: /إيقاف مؤقت/ })).toBeVisible();
  const axe = await new AxeBuilder({ page }).analyze();
  expect(axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
});

test('sounds, writing, stories, adults carry legacy section headings', async ({ page }) => {
  await page.goto('/worlds/sounds');
  await expect(page.getByRole('heading', { name: 'الحركات والعلامات' })).toBeVisible();
  await page.goto('/worlds/writing');
  await expect(page.getByRole('heading', { name: /هيا نتدرّب/ })).toBeVisible();
  await page.goto('/worlds/stories');
  await expect(page.getByRole('heading', { name: /كل حرف له حكايته/ })).toBeVisible();
  await page.goto('/adults');
  await expect(page.getByRole('link', { name: /عجلة الأسماء/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /من حروفي أصنع كلمات/ })).toBeVisible();
});
