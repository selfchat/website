import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  // @selfchat/ui ships its TypeScript source, like it's used in the app.
  transpilePackages: ['@selfchat/ui'],
};

export default withMDX(config);
