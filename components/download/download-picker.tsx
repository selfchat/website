'use client';

import { buttonClass } from '@selfchat/ui/button';
import { cn } from '@selfchat/ui/cn';
import { Download, ExternalLink, Laptop, Monitor, Smartphone, Terminal } from 'lucide-react';
import Link from 'next/link';
import type { ComponentType } from 'react';
import { ComingBadge } from '@/components/coming';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { formatSize, PLATFORM_NAME, type Desktop, type Release } from '@/lib/releases';
import { allReleasesUrl, appStores } from '@/lib/shared';
import { useDownload } from './use-download';

const DESKTOPS: { id: Desktop; icon: ComponentType<{ className?: string }>; install: string }[] = [
  { id: 'windows', icon: Monitor, install: '/docs/getting-started/install' },
  { id: 'mac', icon: Laptop, install: '/docs/getting-started/install' },
  { id: 'linux', icon: Terminal, install: '/docs/getting-started/install' },
];

/** Every way to get selfchat, with the visitor's own system first. */
export function DownloadPicker({ initial }: { initial: Release | null }) {
  const { platform, release } = useDownload(initial);
  const order = [...DESKTOPS].sort((a, b) => Number(b.id === platform) - Number(a.id === platform));
  const onPhone = platform === 'ios' || platform === 'android';

  return (
    <div className="flex flex-col gap-4">
      {onPhone ? (
        <Card className="gap-2 border-volt-text/40 bg-volt-soft p-5">
          <p className="font-medium text-fg">You’re on {PLATFORM_NAME[platform]}</p>
          <p className="text-sm text-muted">
            {appStores[platform]
              ? 'Get selfchat from the store, or download it for your computer below.'
              : 'The phone apps are coming. For now, download selfchat on your computer.'}
          </p>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {order.map(({ id, icon: Icon, install }) => {
          const files = release?.files[id] ?? [];
          const mine = id === platform;
          return (
            <Card key={id} className={cn('gap-0 p-5', mine && 'border-volt-text/60 shadow-pane')}>
              <div className="flex items-center gap-2">
                <Icon className="size-5 text-volt-text" />
                <h2 className="text-lg font-semibold">{PLATFORM_NAME[id]}</h2>
                {mine ? (
                  <Badge variant="outline" className="ml-auto border-volt-text/40 bg-volt-soft text-volt-text">
                    Your system
                  </Badge>
                ) : null}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {files.length ? (
                  files.map((f) => (
                    <a
                      key={f.name}
                      href={f.url}
                      className={buttonClass({
                        variant: f.main && mine ? 'primary' : 'secondary',
                        size: 'lg',
                        className: 'h-auto justify-between py-2.5 text-left whitespace-normal',
                      })}
                    >
                      <span className="flex flex-col">
                        <span>{f.main ? `Download for ${PLATFORM_NAME[id]}` : f.label}</span>
                        <span className="text-xs font-normal opacity-75">
                          {f.main ? `${f.label} · ` : ''}
                          {formatSize(f.size)}
                        </span>
                      </span>
                      <Download />
                    </a>
                  ))
                ) : (
                  <a href={allReleasesUrl} className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                    See the downloads <ExternalLink />
                  </a>
                )}
              </div>
              <Link href={install} className="mt-4 text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
                How to install
              </Link>
            </Card>
          );
        })}
      </div>

      <Card className="flex-row flex-wrap items-center gap-3 p-5">
        <Smartphone className="size-5 text-volt-text" />
        <div className="min-w-0 flex-1">
          <p className="font-medium">iPhone, iPad and Android</p>
          <p className="text-sm text-muted">The phone apps use the same account and keep your chats in sync.</p>
        </div>
        {appStores.ios || appStores.android ? (
          <div className="flex flex-wrap gap-2">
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
          </div>
        ) : (
          <ComingBadge />
        )}
      </Card>

      <p className="text-center text-sm text-muted">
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
