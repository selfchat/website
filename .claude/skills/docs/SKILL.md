---
name: docs
description: How to write and update selfchat's guides in /docs - the hybrid plain-then-technical style, page structure, components (UnderTheHood, Steps, Tabs, Callout, Cards), the app's exact words and naming, and when to update docs after an app or server change. Use before writing or changing any docs page or the landing page.
---

# Writing selfchat's docs

selfchat's guides are read by two kinds of people: someone who just wants to
chat with friends and has never heard of encryption, and someone who wants to
know exactly how it works before trusting it. Every page serves both, in that
order.

## The shape of a page

```mdx
---
title: Run a mailbox server        # what people want, sentence case
description: An always-on mailbox of your own, on a Raspberry Pi, a NAS or a small rented server.
---

One or two sentences: what this is and why you'd want it. No jargon.

## Set it up                       # the task, as steps

<Steps>
<Step>
### Copy the setup command
In selfchat, open **Settings › Mailbox › Add a mailbox server** ...
</Step>
</Steps>

## Afterwards / Options / If something goes wrong

<UnderTheHood>
The technical details, for people who want them: protocols, keys,
where files live, what each side can and can't see.
</UnderTheHood>
```

Rules:

1. **Plain first.** The page above the `<UnderTheHood>` box must make complete
   sense to someone non-technical. If you need a technical word there
   (mailbox, relay), explain it in the same sentence the first time.
2. **Technical folded, and deep.** Anything a non-technical reader would skip
   goes in `<UnderTheHood>` at the end. It's honest and specific: name the
   protocol (MLS, iroh, QUIC), the key, the algorithm, the size, the file
   path. A good box covers, with a bold lead-in per paragraph:
   - **step by step**, what happens when you do the thing (a numbered list);
   - **what each side sees**: your device, friends, relays, mailboxes,
     servers, third parties (KLIPY, the DHT);
   - **where it's stored** and how it's protected;
   - **why** it's built this way, and what it doesn't protect against.
   Every number and algorithm comes from the code, not memory:
   `crates/selfchat-core` in selfchat/client and `crates/selfchat-proto`,
   `crates/selfchat-node` in selfchat/mailbox-server (module docs at the top of each
   file are the quickest source).
3. **Steps are numbered and exact.** Use `<Steps>`/`<Step>` for anything done in
   order. Each step starts with a short heading (`###`).
4. **Choices side by side.** Platform differences go in
   `<Tabs items={[...]}>`; comparisons go in a table (like GIFs' "Search
   directly" vs "Through a mailbox server").
5. **Warnings only when it matters.** `<Callout type="warn">` for things that
   can lose an account or data (recovery words, server keys). Not for tips.
6. **Link, don't repeat.** If another page explains it, link there with the
   page's own title.
7. **The big picture.** `<HowItFits />` draws devices, relays, mailboxes and
   community servers in one diagram; use it where a page explains how
   pieces fit together, not on every page.
8. **Show the real thing.** Use `<AppPicture>` for a whole window of the app
   (see AGENTS.md › Pictures of the app), and the app's own components from
   `@selfchat/ui` for a small part of it. Never a hand-drawn copy.

## Words

- Use the app's exact labels, in **bold**, and paths with `›`:
  **Settings › Privacy › Friend requests**. Look them up in selfchat/client
  (`src/app/routes/_app/settings.tsx` and `src/app/components/`); never guess a
  label.
- Use the naming standard (selfchat/client `.claude/skills/naming/SKILL.md`):
  **mailbox**, **mailbox server**, **built-in mailbox**, **friend request**,
  **friend link**, **friend code**, **device code**, **recovery words**,
  **safety code**, **direct chat**, **group**. selfchat is always lower case.
- Second person, short sentences, sentence-case headings, no exclamation
  marks, no hype ("blazing", "seamless"), no other products' names.
- Placeholder people: Alice, Bob, Carol, Dave.
- **Every system.** selfchat is for Windows, macOS, Linux, iOS and Android.
  Never describe a feature as if one system were the only one ("a PIN, or
  Windows Hello"): say what each gets, in a table or tabs, and mark the
  ones that aren't built yet with `<ComingBadge />`.

## Released and coming

The site covers what selfchat is becoming, not only what's in the app today:
calls (voice and video in direct chats, group calls), communities (community
servers, rooms, roles, voice rooms) and phones are on the roadmap and have
pages. Keep released and coming clearly apart:

- **Released** means in a release on selfchat/client. Describe it as
  it is, with the app's exact labels.
- **Coming** means planned in selfchat/client issues or open pull requests.
  Start its page with `<Coming>` (one or two sentences: what comes first, and
  that details may change), and mark it in cards, tables and lists with
  `<ComingBadge />`. Describe how it's planned to work; only use a button
  label once it exists in the app's code. Never give a date.
- **When it ships**, remove the `<Coming>` and badges in the same pull
  request as the docs for the release, and recheck every label.

Sources for coming features: the issue milestones (Phase 4: Calls, Phase 5:
Communities), their pull requests, the naming skill's words for them, and the
module docs in `crates/selfchat-community` and `selfchat-proto/src/event.rs`.

## When to update

Any app or server change people can see (a new setting, a renamed button, a
new step, a removed option) needs a docs change. Make it in the same session
as the code, as its own pull request here, and link the two pull requests.
Check whole pages that mention the feature, not just the obvious one
(search the content folder for the old label).

## Checking

- `pnpm dev` and read the page at http://localhost:3000/docs/... in both light
  and dark themes.
- `pnpm build` must pass (broken MDX or links fail it).
- Click every link on the pages you changed.
