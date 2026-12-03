import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'selfchat';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

/** Where the docs' "Edit on GitHub" links point. */
export const gitConfig = {
  user: 'selfchat',
  repo: 'website',
  branch: 'main',
};

/** Where app releases are published (public, built from selfchat/client). */
export const releasesRepo = 'selfchat/client-releases';
/** Every file of the latest app release, on GitHub. */
export const allReleasesUrl = `https://github.com/${releasesRepo}/releases/latest`;
/** The download page: picks the right file for your computer. */
export const downloadUrl = '/download';

/**
 * Store pages for the phone apps. While they're null, phones see "coming";
 * set them when the apps are in the stores, and the download button sends
 * phones straight there.
 */
export const appStores: { ios: string | null; android: string | null } = {
  ios: null,
  android: null,
};
/** The latest server downloads. */
export const serverDownloadUrl = 'https://github.com/selfchat/mailbox-server-releases/releases/latest';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
