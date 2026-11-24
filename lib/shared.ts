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

/** The latest app downloads. */
export const downloadUrl = 'https://github.com/selfchat/client-releases/releases/latest';
/** The latest server downloads. */
export const serverDownloadUrl = 'https://github.com/selfchat/server-releases/releases/latest';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
