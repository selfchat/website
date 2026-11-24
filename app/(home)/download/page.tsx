import type { Metadata } from 'next';
import { DownloadPicker } from '@/components/download/download-picker';
import { fetchLatestRelease } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Download',
  description: 'Download selfchat for Windows, macOS or Linux. Free, and it updates itself.',
};

export default async function DownloadPage() {
  const release = await fetchLatestRelease();
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:py-20">
      <h1 className="text-center text-4xl font-semibold">Download selfchat</h1>
      <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-muted">
        Free, for Windows, macOS and Linux. It updates itself, and every update is signed.
      </p>
      <DownloadPicker initial={release} />
    </main>
  );
}
