'use client';

import { useEffect, useState } from 'react';
import { detectPlatform } from '@/lib/platform';
import { fetchLatestRelease, type Platform, type Release } from '@/lib/releases';

/**
 * The visitor's system (after the page loads) and the latest release:
 * the one from when the site was built at first, then the newest from
 * GitHub if that works.
 */
export function useDownload(initial: Release | null) {
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [release, setRelease] = useState<Release | null>(initial);

  useEffect(() => {
    setPlatform(detectPlatform());
    let live = true;
    fetchLatestRelease({ cache: 'no-store' }).then((r) => {
      if (live && r) setRelease(r);
    });
    return () => {
      live = false;
    };
  }, []);

  return { platform, release };
}
