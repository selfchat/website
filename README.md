# selfchat website

selfchat's landing page and guides, at `/` and `/docs`. Built with Next.js and
[Fumadocs](https://fumadocs.dev), exported as a static site.

```sh
gh auth refresh -s read:packages                 # once: @selfchat/ui is on GitHub Packages
NODE_AUTH_TOKEN=$(gh auth token) pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # writes the static site to out/
```

- Pages: `content/docs/` (MDX). Sidebar order: each folder's `meta.json`.
- Landing page: `app/(home)/page.tsx`.
- Components: the app's own, from `@selfchat/ui`, then shadcn/ui in
  `components/ui/`. One set of colours: `app/global.css`.
- Writing guide for people and agents: [AGENTS.md](AGENTS.md) and
  [.claude/skills/docs/SKILL.md](.claude/skills/docs/SKILL.md).

## Licence

The site and the guides are free software under the [GNU Affero General
Public License v3.0 or later](LICENSE), like selfchat itself.
