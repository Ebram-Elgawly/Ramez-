import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('letter video: no download/PiP affordances, blob source, context menu blocked', async ({ page }) => {
  await page.goto('/worlds/letters');
  await page.getByRole('button', { name: /تشغيل فيديو حرف/ }).click();
  const video = page.locator('video.letter-video__player');
  await expect(video).toBeVisible();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThanOrEqual(2);
  const attrs = await video.evaluate((v: HTMLVideoElement) => ({
    controlsList: v.getAttribute('controlsList'),
    pip: v.disablePictureInPicture,
    remote: v.disableRemotePlayback,
    src: v.getAttribute('src') ?? '',
    draggable: v.getAttribute('draggable'),
  }));
  expect(attrs.controlsList).toContain('nodownload');
  expect(attrs.controlsList).toContain('noplaybackrate');
  expect(attrs.pip).toBe(true);
  expect(attrs.remote).toBe(true);
  expect(attrs.src.startsWith('blob:')).toBe(true);
  expect(attrs.draggable).toBe('false');
  const prevented = await video.evaluate((v) => {
    const ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    v.dispatchEvent(ev);
    return ev.defaultPrevented;
  });
  expect(prevented).toBe(true);
  await expect(page.locator('a[download]')).toHaveCount(0);
});

test('audio plays without any download link or direct media URL in DOM', async ({ page }) => {
  await page.goto('/worlds/letters');
  await page.getByRole('button', { name: /اسمع/ }).first().click();
  await page.waitForTimeout(500);
  await expect(page.locator('a[download]')).toHaveCount(0);
  const direct = await page.evaluate(() =>
    [...document.querySelectorAll('a[href], audio[src], source[src]')]
      .map((e) => e.getAttribute('href') ?? e.getAttribute('src') ?? '')
      .filter((u) => /\.(mp3|mp4|wav|m4a)(\?|$)/i.test(u)));
  expect(direct).toEqual([]);
});

test('_headers ships a strict CSP and security headers', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  expect(headers).toContain("default-src 'self'");
  expect(headers).toContain("script-src 'self'");
  expect(headers).toContain('media-src \'self\' blob:');
  expect(headers).toContain("object-src 'none'");
  expect(headers).toContain("frame-ancestors 'none'");
  expect(headers).toContain('X-Content-Type-Options: nosniff');
  expect(headers).toContain('Referrer-Policy: no-referrer');
  expect(headers).toContain('camera=()');
  expect(headers).toContain('picture-in-picture=()');
  expect(headers).not.toMatch(/https?:\/\//);
});
