# selfchat website

selfchat's landing page and guides, at `/` and `/docs`. Built with Next.js and
[Fumadocs](https://fumadocs.dev), exported as a static site.

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # writes the static site to out/
```

- Pages: `content/docs/` (MDX). Sidebar order: each folder's `meta.json`.
- Landing page: `app/(home)/page.tsx`.
- Writing guide for people and agents: [AGENTS.md](AGENTS.md) and
  [.claude/skills/docs/SKILL.md](.claude/skills/docs/SKILL.md).
