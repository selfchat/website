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
2. **Technical folded.** Anything a non-technical reader would skip goes in
   `<UnderTheHood>` at the end. It's honest and specific: name the protocol
   (MLS, iroh, QUIC), the key, the file path. Link the source where useful.
3. **Steps are numbered and exact.** Use `<Steps>`/`<Step>` for anything done in
   order. Each step starts with a short heading (`###`).
4. **Choices side by side.** Platform differences go in
   `<Tabs items={[...]}>`; comparisons go in a table (like GIFs' "Search
   directly" vs "Through a mailbox server").
5. **Warnings only when it matters.** `<Callout type="warn">` for things that
   can lose an account or data (recovery words, server keys). Not for tips.
6. **Link, don't repeat.** If another page explains it, link there with the
   page's own title.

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

## Only what's shipped

Describe the released app. Before writing a feature, check it's in a release
(selfchat/client-releases). For something merged but not released, or planned,
say "coming" without a date, or leave it out. Never document a pull request
that hasn't merged.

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
