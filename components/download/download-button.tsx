'use client';

import { buttonClass } from '@selfchat/ui/button';
import { cn } from '@selfchat/ui/cn';
import { Download, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { formatSize, mainFile, PLATFORM_NAME, type Release } from '@/lib/releases';
import { allReleasesUrl, appStores, downloadUrl } from '@/lib/shared';
import { useDownload } from './use-download';

/**
 * The download button: the right file for the visitor's computer in one
 * click, or the store page on a phone. Before the page knows the system
 * (and without JavaScript) it goes to the download page.
 */
export function DownloadButton({
  initial,
  others = true,
  className,
}: {
  /** The release read when the site was built; without it, it's read in the browser. */
  initial?: Release | null;
  /** Link to the download page for other systems. */
  others?: boolean;
  className?: string;
}) {
  const { platform, release } = useDownload(initial ?? null);
  const big = buttonClass({ variant: 'primary', size: 'lg' });
  const noteLink = 'underline underline-offset-4 hover:text-fg';

  let button: React.ReactNode;
  let caption: React.ReactNode = null;

  const apk = mainFile(release, 'android');

  if (platform === 'ios' || (platform === 'android' && (appStores.android || !apk))) {
    const store = appStores[platform];
    button = store ? (
      <a href={store} className={big}>
        <Smartphone /> {platform === 'ios' ? 'Get it on the App Store' : 'Get it on Google Play'}
      </a>
    ) : (
      <Link href={downloadUrl} className={big}>
        <Smartphone /> selfchat for {PLATFORM_NAME[platform]} is coming
      </Link>
    );
    if (!store) caption = <>For now, selfchat runs on Windows, macOS{apk ? ', Linux and Android' : ' and Linux'}.</>;
  } else if (platform) {
    const file = mainFile(release, platform);
    button = (
      <a href={file?.url ?? allReleasesUrl} className={big}>
        <Download /> Download for {PLATFORM_NAME[platform]}
      </a>
    );
    caption = (
      <>
        {release ? `Version ${release.version}` : 'Free'}
        {file ? `, ${formatSize(file.size)}` : ''}
        {others ? (
          <>
            .{' '}
            <Link href={downloadUrl} className={noteLink}>
              Other systems
            </Link>
          </>
        ) : null}
      </>
    );
  } else {
    button = (
      <Link href={downloadUrl} className={big}>
        <Download /> Download selfchat
      </Link>
    );
    caption = <>Free, for Windows, macOS{apk ? ', Linux and Android' : ' and Linux'}.</>;
  }

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      {button}
      {caption ? <p className="text-sm text-muted">{caption}</p> : null}
    </div>
  );
}
