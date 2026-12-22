'use client';

import { buttonClass } from '@selfchat/ui/button';
import { Download, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { ComingBadge } from '@/components/coming';
import { formatSize, PLATFORM_NAME, type Desktop, type Release } from '@/lib/releases';
import { allReleasesUrl, appStores } from '@/lib/shared';
import { useDownload } from './use-download';

const DESKTOPS: { id: Desktop; install: string }[] = [
  { id: 'windows', install: '/docs/getting-started/install' },
  { id: 'mac', install: '/docs/getting-started/install' },
  { id: 'linux', install: '/docs/getting-started/install' },
];

/** Every way to get selfchat, with the visitor's own system first. */
export function DownloadPicker({ initial }: { initial: Release | null }) {
  const { platform, release } = useDownload(initial);
  const order = [...DESKTOPS].sort((a, b) => Number(b.id === platform) - Number(a.id === platform));

  const apk = release?.files.android.find((f) => f.main);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-3">
        {order.map(({ id, install }) => {
          const files = release?.files[id] ?? [];
          return (
            <section key={id} aria-labelledby={`for-${id}`}>
              <h2 id={`for-${id}`} className="headline text-3xl">
                {PLATFORM_NAME[id]}
              </h2>
              <ul className="mt-5 border-b border-line">
                {files.length ? (
                  files.map((f) => (
                    <li key={f.name} className="border-t border-line">
                      <a href={f.url} className="group flex items-center gap-3 py-3.5">
                        <span className="min-w-0 flex-1 font-medium underline-offset-4 group-hover:underline">{f.label}</span>
                        <span className="text-sm whitespace-nowrap text-muted tabular-nums">{formatSize(f.size)}</span>
                        <Download aria-hidden className="size-4 text-volt-text" />
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="border-t border-line">
                    <a href={allReleasesUrl} className="flex items-center justify-between py-3.5 font-medium underline-offset-4 hover:underline">
                      See the downloads <ExternalLink aria-hidden className="size-4 text-volt-text" />
                    </a>
                  </li>
                )}
              </ul>
              <Link href={install} className="mt-4 inline-block text-sm text-muted underline underline-offset-4 hover:text-fg">
                How to install<span className="sr-only"> on {PLATFORM_NAME[id]}</span>
              </Link>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="for-phones" className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="min-w-[min(100%,20rem)] flex-1">
          <h2 id="for-phones" className="flex flex-wrap items-center gap-3 text-xl font-bold">
            {apk ? 'Android' : 'iPhone, iPad and Android'} {apk || appStores.ios || appStores.android ? null : <ComingBadge />}
          </h2>
          <p className="mt-1 text-muted">
            The phone app uses the same account and keeps your chats in sync.
            {apk && !appStores.ios ? ' The iPhone and iPad app is coming.' : null}
          </p>
          {apk ? (
            <Link href="/docs/getting-started/install" className="mt-2 inline-block text-sm text-muted underline underline-offset-4 hover:text-fg">
              How to install<span className="sr-only"> on Android</span>
            </Link>
          ) : null}
        </div>
        {appStores.ios ? (
          <a href={appStores.ios} className={buttonClass({ variant: platform === 'ios' ? 'primary' : 'secondary' })}>
            App Store
          </a>
        ) : null}
        {appStores.android ? (
          <a href={appStores.android} className={buttonClass({ variant: platform === 'android' ? 'primary' : 'secondary' })}>
            Google Play
          </a>
        ) : null}
        {apk ? (
          <a href={apk.url} className={buttonClass({ variant: platform === 'android' && !appStores.android ? 'primary' : 'secondary' })}>
            <Download /> Download the APK, {formatSize(apk.size)}
          </a>
        ) : null}
      </section>

      <p className="mt-6 text-sm text-muted">
        {release ? (
          <>
            selfchat {release.version}, released{' '}
            {new Date(release.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.{' '}
          </>
        ) : null}
        <a href={release?.url ?? allReleasesUrl} className="underline underline-offset-4 hover:text-fg">
          All files and release notes
        </a>
      </p>
    </div>
  );
}
