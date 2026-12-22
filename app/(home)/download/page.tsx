import type { Metadata } from 'next';
import { DownloadButton } from '@/components/download/download-button';
import { DownloadPicker } from '@/components/download/download-picker';
import { fetchLatestRelease, mainFile } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Download',
  description: 'Download selfchat for Windows, macOS or Linux. Free, and it updates itself.',
};

export default async function DownloadPage() {
  const release = await fetchLatestRelease();
  return (
    <main className="page flex-1 pt-4 pb-20">
      <section className="bubble bubble-says flex flex-wrap items-center justify-between gap-x-12 gap-y-8 px-6 py-12 sm:px-12 lg:me-10">
        <div>
          <h1 className="headline headline-first">Download selfchat</h1>
          <p className="mt-4 max-w-[46ch] text-muted">
            {mainFile(release, 'android')
              ? 'It’s free on Windows, macOS, Linux and Android. On a computer, it keeps itself up to date.'
              : 'It’s free on Windows, macOS and Linux, and it keeps itself up to date.'}
          </p>
        </div>
        <DownloadButton initial={release} others={false} className="items-start" />
      </section>
      <div className="pt-14">
        <DownloadPicker initial={release} />
      </div>
    </main>
  );
}
