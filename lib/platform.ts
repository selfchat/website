export type Platform = 'windows' | 'mac' | 'linux' | 'ios' | 'android';

type NavigatorLike = { userAgent: string; maxTouchPoints: number; userAgentData?: { platform?: string } };

/** Which system this browser is on, or null when it can't tell. */
export function detectPlatform(nav: NavigatorLike | undefined = globalThis.navigator): Platform | null {
  if (!nav) return null;
  const ua = nav.userAgent;
  const hint = nav.userAgentData?.platform ?? '';
  if (/android/i.test(hint) || /android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  // iPads ask for the desktop site and say they're a Mac; a Mac has no touch screen.
  if (/mac/i.test(hint || ua)) return nav.maxTouchPoints > 1 ? 'ios' : 'mac';
  if (/win/i.test(hint || ua)) return 'windows';
  if (/linux|x11|cros/i.test(hint || ua)) return 'linux';
  return null;
}
