// Media protection: recordings/videos are never exposed as direct file
// links. Bytes arrive as lazy base64 modules and are played through
// short-lived Blob URLs that are revoked when playback ends or is
// replaced. Native download / picture-in-picture / remote-playback
// affordances are disabled and the context menu / drag are blocked on
// media and images. This stops ordinary one-click downloading; see
// docs/planning/SECURITY.md for the honest limits.
export function protectMediaElement(el: HTMLMediaElement): void {
  el.setAttribute('controlsList', 'nodownload noplaybackrate');
  (el as HTMLVideoElement).disablePictureInPicture = true;
  el.disableRemotePlayback = true;
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.setAttribute('draggable', 'false');
}

function dataUriToBlobUrl(dataUri: string): string {
  const comma = dataUri.indexOf(',');
  const mime = /data:([^;]+)/.exec(dataUri.slice(0, comma))?.[1] ?? 'audio/mpeg';
  const binary = atob(dataUri.slice(comma + 1));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

/** Play a base64 data-URI recording via a revocable Blob URL. */
export function createProtectedAudio(dataUri: string): HTMLAudioElement {
  const url = dataUriToBlobUrl(dataUri);
  const audio = new Audio(url);
  protectMediaElement(audio);
  const revoke = () => URL.revokeObjectURL(url);
  audio.addEventListener('ended', revoke, { once: true });
  audio.addEventListener('error', revoke, { once: true });
  return audio;
}

let installed = false;
/** Block context menu and drag-save on all current/future media+images. */
export function installMediaProtection(): void {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  const guard = (e: Event) => {
    const t = e.target as HTMLElement | null;
    if (t?.closest?.('video, audio, img')) e.preventDefault();
  };
  document.addEventListener('contextmenu', guard, true);
  document.addEventListener('dragstart', guard, true);
}
