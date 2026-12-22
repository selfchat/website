import type { Platform } from './platform';
import { allReleasesUrl, releasesRepo } from './shared';

/**
 * The latest app release from selfchat/client, sorted into the
 * files each kind of device needs. Read when the site is built, and again
 * in the browser so a release made after the build shows up straight away.
 */

export type { Platform };
export type Desktop = Exclude<Platform, 'ios' | 'android'>;
/** What a release has files for. Releases from before the Android app have none for it. */
export type Downloadable = Exclude<Platform, 'ios'>;

export type DownloadFile = {
  name: string;
  url: string;
  size: number;
  /** What it's for, in plain words: "Installer", "Debian and Ubuntu". */
  label: string;
  /** The one most people want; the button offers this. */
  main: boolean;
};

export type Release = {
  version: string;
  date: string;
  url: string;
  files: Record<Downloadable, DownloadFile[]>;
};

type GitHubRelease = {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets: { name: string; browser_download_url: string; size: number }[];
};

/** Which file is which. Update checks (.sig, latest.json, .app.tar.gz) are left out. */
const KINDS: { test: RegExp; platform: Downloadable; label: string; main: boolean }[] = [
  { test: /x64-setup\.exe$/, platform: 'windows', label: 'Installer', main: true },
  { test: /\.msi$/, platform: 'windows', label: 'For installing on many computers (.msi)', main: false },
  { test: /universal\.dmg$/, platform: 'mac', label: 'Apple silicon and Intel', main: true },
  { test: /aarch64\.dmg$/, platform: 'mac', label: 'Apple silicon (M1 and later)', main: true },
  { test: /x64\.dmg$/, platform: 'mac', label: 'Intel processor', main: false },
  { test: /\.AppImage$/, platform: 'linux', label: 'AppImage, for most systems', main: true },
  { test: /\.deb$/, platform: 'linux', label: 'Debian and Ubuntu (.deb)', main: false },
  { test: /\.rpm$/, platform: 'linux', label: 'Fedora and openSUSE (.rpm)', main: false },
  { test: /android-arm64\.apk$/, platform: 'android', label: 'Android 8 or newer', main: true },
];

export const LATEST_RELEASE_API = `https://api.github.com/repos/${releasesRepo}/releases/latest`;

export function parseRelease(r: GitHubRelease): Release {
  const files: Release['files'] = { windows: [], mac: [], linux: [], android: [] };
  for (const kind of KINDS) {
    const asset = r.assets.find((a) => kind.test.test(a.name));
    if (asset) {
      files[kind.platform].push({
        name: asset.name,
        url: asset.browser_download_url,
        size: asset.size,
        label: kind.label,
        main: kind.main,
      });
    }
  }
  return { version: r.tag_name.replace(/^v/, ''), date: r.published_at, url: r.html_url || allReleasesUrl, files };
}

/** The latest release, or null if GitHub can't be reached. */
export async function fetchLatestRelease(init?: RequestInit): Promise<Release | null> {
  try {
    const res = await fetch(LATEST_RELEASE_API, {
      ...init,
      headers: { Accept: 'application/vnd.github+json', ...init?.headers },
    });
    if (!res.ok) return null;
    return parseRelease((await res.json()) as GitHubRelease);
  } catch {
    return null;
  }
}

export function mainFile(release: Release | null, platform: Downloadable): DownloadFile | undefined {
  return release?.files[platform].find((f) => f.main);
}

export function formatSize(bytes: number): string {
  return `${Math.round(bytes / 1_000_000)} MB`;
}

export const PLATFORM_NAME: Record<Platform, string> = {
  windows: 'Windows',
  mac: 'macOS',
  linux: 'Linux',
  ios: 'iPhone and iPad',
  android: 'Android',
};
