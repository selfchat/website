# Working on the selfchat website as an AI agent

This repository is selfchat's landing page (`/`) and its guides (`/docs`),
built with Next.js and [Fumadocs](https://fumadocs.dev) and exported as a
static site (`next build` writes `out/`). The app is in selfchat/client and
the server in selfchat/mailbox-server; this site explains both to the people who use
them.

## Writing the docs

**Read [`.claude/skills/docs/SKILL.md`](.claude/skills/docs/SKILL.md) before
writing or changing any page.** The short version:

- **Hybrid: plain first, technical folded.** Every page starts with what a
  non-technical person needs, in plain words: what it is, why they'd want it,
  the exact steps. Technical detail (protocols, keys, file paths beyond a
  copy-paste command) goes at the end in an `<UnderTheHood>` box, which is
  folded by default.
- **Under the hood explains how it really works, in depth.** Not a
  one-paragraph summary: walk through what happens step by step, what each
  party (your device, a friend, a relay, a mailbox, a server) can and can't
  see, where things are stored, and why it's built that way. Check every
  claim in the code (selfchat/client `crates/selfchat-core`, selfchat/mailbox-server
  `crates/selfchat-proto`); don't guess numbers or algorithms.
- **One task per page**, titled with what people want to do or know: "Run a
  mailbox server", "App lock", not "Configuration" or "Advanced".
- **Use the app's exact words.** Button and setting names in **bold**, paths
  as **Settings › Mailbox › Add a mailbox server**. Check them in the app's
  source (selfchat/client `src/app`) before writing; don't guess.
- **Use selfchat's naming.** One word per idea, the same as the app: *mailbox
  server*, never *personal node*; *friend request*, never *invite* (for
  friends); *device code*, *recovery words*, *safety code*. The full list is
  in selfchat/client `.claude/skills/naming/SKILL.md`.
- **Planned features are covered, and clearly marked.** The site describes
  what's released and what's planned on the roadmap (calls, communities,
  phones). A page about something unreleased starts with `<Coming>`; cards,
  tables and lists mark it with `<ComingBadge />`. Never a date, and never
  write a planned feature as if it's in the app today. When it ships, remove
  the marks and check every label against the app.
- **Plain words, no hype.** Second person ("you"), short sentences, no
  exclamation marks, no other products' names (describe the behaviour).
  Placeholder people are Alice, Bob, Carol and Dave.

## Keeping the docs up to date

- When a selfchat/client or selfchat/mailbox-server pull request changes something
  people see or do, open a pull request here in the same session that updates
  the affected pages (or adds one), and link the two.
- New page: add it to the folder's `meta.json` so it shows in the sidebar.
- Check every link and every button name against the app.

## Components and styling

The site looks like the app because it's built from the app's parts.

- **Our components first.** `@selfchat/ui` is the app's design system
  (selfchat/client `packages/ui`), pinned to a public commit: `Button`
  and `buttonClass` (for links that look like buttons), `LogoMark` and
  `Wordmark`, `Avatar`, `Pane`, `MessageItem`, `TypingLine`, the Motion
  presets. If the app has it, use it; don't rebuild it here.
  - `@selfchat/ui/button`, `@selfchat/ui/logo` and `@selfchat/ui/cn` work in
    server components. Everything else comes from `@selfchat/ui` in a
    `"use client"` file (see `components/community-showcase.tsx`).
- **Then shadcn/ui** for anything ours doesn't have:
  `pnpm dlx shadcn@latest add <name>` puts it in `components/ui/`. Check
  its imports use `@/lib/utils`, and restyle it with our tokens as the app
  does (`bg-pane`, `bg-surface-2`, `text-muted`, `text-faint`,
  `border-line`, `text-volt-text`, `bg-volt-soft`).
- **Colours come from one place.** `@selfchat/ui/styles.css` has the app's
  tokens for Graphite (`.dark`) and Paper (`.light`); `app/global.css` maps
  them onto shadcn's variables, which Fumadocs reads too. Never hard-code a
  colour, and don't use `fd-*` classes in our own components.
- **`muted` is a text colour** here, as in the app (`text-muted`). shadcn's
  `bg-muted` doesn't exist; use `bg-surface-2`.
- Install with `pnpm install --frozen-lockfile`. The website pins the
  public `packages/ui` directory in selfchat/client. Keep the full commit
  hash when updating the design system.

## The landing and download pages

- **The logo is the layout.** Two bubbles with one sharp corner each, one
  to the left (`bubble bubble-says`) and one to the right
  (`bubble bubble-answers`), as if one answers the other.
- **Bubbles follow the theme:** dark in Graphite, light in Paper, with a
  tint of colour (`--tint`): volt, or the community being shown. Never a
  bright block on the dark theme. Volt itself is for the button.
- **Sizes follow the window.** Everything sits in one column (`page` in
  `app/global.css`) that grows to nearly the whole window (2304px at most), and headings grow with it
  (`headline` with `headline-first` or `headline-section`). A bubble fits
  on the screen with its whole picture. Check 1280 and 2560px wide.
- Everything between the bubbles is quiet: no cards, no glows, no icons
  beside headings. Text is left-aligned.
- Write it the way you'd say it to a friend: whole sentences, plain words,
  small concrete details ("argue about the castle"). No slogans in threes.
- Points are a heading and a sentence (`Points`), not boxes. Number only
  things done in order.

## Pictures of the app

- `<AppPicture name alt caption />` in a guide and `<AppWindow>` on the home
  page show the app's window in the reader's theme, from `public/app`.
- They're taken from the app's sample data, never anyone's real chats. To
  retake them after the app changes, run `pnpm dev:browser` in
  selfchat/client, then `node e2e/screenshots.mjs <website>/public/app`
  (add names to retake only those). Both themes are taken together.
- The games in them are real, free games whose licences allow it, credited in
  the home page's footer. Never a game whose publisher restricts its
  pictures. The credits are in selfchat/client,
  `src/app/core/mock-pictures/CREDITS.md`.
- One picture where it saves words: what a page looks like, not every
  button. `alt` says what's in it for people who can't see it.

## Downloads

- The Download page (`/download`) and `<DownloadButton />` read the latest
  release of selfchat/client (`lib/releases.ts`): when the site is
  built, then again in the browser. A new file type goes in `KINDS` there.
- Link to `/download` for downloads, never to a release file or GitHub page
  directly; the button picks the right file for each computer.
- When the phone apps are in the stores, set their pages in `appStores`
  (`lib/shared.ts`); phones then go straight to the store.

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
