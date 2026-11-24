# Working on the selfchat website as an AI agent

This repository is selfchat's landing page (`/`) and its guides (`/docs`),
built with Next.js and [Fumadocs](https://fumadocs.dev) and exported as a
static site (`next build` writes `out/`). The app is in selfchat/client and
the server in selfchat/server; this site explains both to the people who use
them.

## Writing the docs

**Read [`.claude/skills/docs/SKILL.md`](.claude/skills/docs/SKILL.md) before
writing or changing any page.** The short version:

- **Hybrid: plain first, technical folded.** Every page starts with what a
  non-technical person needs, in plain words: what it is, why they'd want it,
  the exact steps. Technical detail (protocols, keys, file paths beyond a
  copy-paste command) goes at the end in an `<UnderTheHood>` box, which is
  folded by default.
- **One task per page**, titled with what people want to do or know: "Run a
  mailbox server", "App lock", not "Configuration" or "Advanced".
- **Use the app's exact words.** Button and setting names in **bold**, paths
  as **Settings › Mailbox › Add a mailbox server**. Check them in the app's
  source (selfchat/client `src/app`) before writing; don't guess.
- **Use selfchat's naming.** One word per idea, the same as the app: *mailbox
  server*, never *personal node*; *friend request*, never *invite* (for
  friends); *device code*, *recovery words*, *safety code*. The full list is
  in selfchat/client `.claude/skills/naming/SKILL.md`.
- **Never claim what isn't shipped.** Write about what the released app does.
  If something is coming, say "coming" without a date, or leave it out.
- **Plain words, no hype.** Second person ("you"), short sentences, no
  exclamation marks, no other products' names (describe the behaviour).
  Placeholder people are Alice, Bob, Carol and Dave.

## Keeping the docs up to date

- When a selfchat/client or selfchat/server pull request changes something
  people see or do, open a pull request here in the same session that updates
  the affected pages (or adds one), and link the two.
- New page: add it to the folder's `meta.json` so it shows in the sidebar.
- Check every link and every button name against the app.

## Building

- `pnpm dev` to preview at http://localhost:3000.
- `pnpm build` before pushing: it fails on broken MDX and type errors.
- New npm packages wait a week before they can be installed
  (`minimumReleaseAge` in `pnpm-workspace.yaml`); don't turn that off.

## Pull requests

Same rules as selfchat/client's AGENTS.md: one pull request per request, one
commit per change, a description that lists every change, how it was tested
and what's left out. Don't merge; a person merges.

## Fumadocs

Fumadocs' APIs may differ from your training data. Check its docs for the
task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Theme and colours: https://fumadocs.dev/docs/ui/theme.md
- Everything else: https://fumadocs.dev/llms.txt

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
