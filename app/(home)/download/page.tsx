import type { Metadata } from 'next';
import { DownloadButton } from '@/components/download/download-button';
import { DownloadPicker } from '@/components/download/download-picker';
import { fetchLatestRelease } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Download',
  description: 'Download selfchat for Windows, macOS or Linux. Free, and it updates itself.',
};

export default async function DownloadPage() {
  const release = await fetchLatestRelease();
  return (
    <main className="flex-1 overflow-x-clip pb-20">
      <section className="bubble-says ms-2 me-[5vw] mt-2 bg-volt px-6 py-12 text-on-volt sm:ms-3 sm:px-12 sm:py-16 lg:px-16">
        <h1 className="headline text-[clamp(3rem,8vw,7.5rem)]">Download selfchat</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <p className="max-w-[46ch] text-lg sm:text-xl">Free, for Windows, macOS and Linux. It updates itself, and every update is signed.</p>
          <DownloadButton initial={release} tone="volt" others={false} className="items-start" />
        </div>
      </section>
      <div className="px-5 pt-16 sm:px-15 sm:pt-20 lg:px-19">
        <DownloadPicker initial={release} />
      </div>
    </main>
  );
}
