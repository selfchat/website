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
  tone = 'default',
  others = true,
  className,
}: {
  /** The release read when the site was built; without it, it's read in the browser. */
  initial?: Release | null;
  /** "volt" for a button on a volt background. */
  tone?: 'default' | 'volt';
  /** Link to the download page for other systems. */
  others?: boolean;
  className?: string;
}) {
  const { platform, release } = useDownload(initial ?? null);
  const big =
    tone === 'volt'
      ? buttonClass({ size: 'lg', className: 'border-0 bg-on-volt text-volt hover:bg-on-volt/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-volt' })
      : buttonClass({ variant: 'primary', size: 'lg' });
  const note = cn('text-sm', tone === 'volt' ? 'text-on-volt/75' : 'text-muted');
  const noteLink = cn('underline underline-offset-4', tone === 'volt' ? 'hover:text-on-volt' : 'hover:text-fg');

  let button: React.ReactNode;
  let caption: React.ReactNode = null;

  if (platform === 'ios' || platform === 'android') {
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
    if (!store) caption = <>For now, selfchat runs on Windows, macOS and Linux.</>;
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
    caption = <>Free, for Windows, macOS and Linux.</>;
  }

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      {button}
      {caption ? <p className={note}>{caption}</p> : null}
    </div>
  );
}
