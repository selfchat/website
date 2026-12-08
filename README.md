# selfchat website

selfchat's landing page and guides, at `/` and `/docs`. Built with Next.js and
[Fumadocs](https://fumadocs.dev), exported as a static site. Like all of
selfchat, it's free and open source: if a guide is wrong or unclear, a pull
request is the quickest way to fix it.

```sh
gh auth refresh -s read:packages                 # once: @selfchat/ui is on GitHub Packages, which needs a sign-in even for public packages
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

## Contributing

Issues and pull requests are welcome. Start with [CONTRIBUTING.md](https://github.com/selfchat/client/blob/main/CONTRIBUTING.md) in selfchat/client:
how we pick up work, branch, write and release. Found a security problem?
Please don't open an issue: report it privately from the
[Security tab](https://github.com/selfchat/website/security).

## selfchat's repositories

| Repository | What's in it |
| --- | --- |
| [client](https://github.com/selfchat/client) | The app, for Windows, macOS and Linux |
| [proto](https://github.com/selfchat/proto) | The protocol, shared by the app and every server |
| [mailbox-server](https://github.com/selfchat/mailbox-server) | The mailbox server, which holds your messages while you're offline, and the push relay |
| [community-server](https://github.com/selfchat/community-server) | The community server |
| [gif-relay](https://github.com/selfchat/gif-relay) | The GIF relay |
| [website](https://github.com/selfchat/website) | The landing page and guides (you are here) |
| [client-releases](https://github.com/selfchat/client-releases), [mailbox-server-releases](https://github.com/selfchat/mailbox-server-releases), [community-server-releases](https://github.com/selfchat/community-server-releases) | Copies of the downloads, for apps and servers from before downloads moved to each repository's own releases page |

## Licence

The site and the guides are free software under the [GNU Affero General
Public License v3.0 or later](LICENSE), like selfchat itself.
