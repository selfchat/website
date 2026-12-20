'use client';

import { fade, spring } from '@selfchat/ui';
import { cn } from '@selfchat/ui/cn';
import { AnimatePresence, motion } from 'motion/react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { AppWindow } from './app-picture';

/** Communities from the app's sample data, each with the colour and initials it has there. */
const communities = [
  {
    id: 'gaming-chat',
    name: 'Last Light Squad',
    initials: 'LS',
    kind: 'A gaming squad',
    color: '#ff7a59',
    body: 'Find a squad, plan raid night and see who’s already in the game.',
    alt: 'A gaming community: channels for finding a squad, clips and builds, two busy voice channels, and the games people are playing',
  },
  {
    id: 'community-book-club',
    name: 'Book club',
    initials: 'BC',
    kind: 'A reading group',
    color: '#f2b544',
    body: 'This month’s book, a private channel for spoilers, and a voice channel for the meeting.',
    alt: 'A book club’s community, with people discussing chapter 12 and three members talking in Reading hour',
  },
  {
    id: 'community-photography',
    name: 'Photography',
    initials: 'PH',
    kind: 'A hobby circle',
    color: '#42d6f5',
    body: 'Share your shots, ask for feedback and take on the weekly theme.',
    alt: 'A photography community, with a photo of a lake and people asking how it was taken',
  },
  {
    id: 'community-garden',
    name: 'Garden swap',
    initials: 'GS',
    kind: 'A neighbourhood',
    color: '#42f5b0',
    body: 'Seeds, cuttings and spare seedlings, for the people on your street.',
    alt: 'A garden swap community, where Judy offers spare tomato seedlings',
  },
];

/** One app, four kinds of community: choose one to see it in the app. */
export function CommunityShowcase() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = communities[current]!;

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (current + step + communities.length) % communities.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Kinds of community" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {communities.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${c.id}`}
            aria-selected={i === current}
            aria-controls="community-picture"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            className={cn('relative isolate rounded-xl p-3 text-left sm:p-4', i === current ? 'text-fg' : 'text-muted hover:bg-hover hover:text-fg')}
          >
            {i === current ? (
              <motion.span layoutId="community-tab" transition={spring.snappy} className="absolute inset-0 -z-10 rounded-xl border border-line-strong bg-surface" />
            ) : null}
            <span className="flex items-center gap-3">
              <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-[11px] text-xs font-semibold text-black" style={{ background: c.color }}>
                {c.initials}
              </span>
              <span className="min-w-0">
                <span className="block leading-snug font-medium">{c.name}</span>
                <span className="block text-[13px] text-muted">{c.kind}</span>
              </span>
            </span>
            <span className="mt-3 hidden text-sm text-muted lg:block">{c.body}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted lg:hidden">{shown.body}</p>
      <div role="tabpanel" id="community-picture" aria-labelledby={`tab-${shown.id}`} className="mt-4">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={shown.id} {...fade}>
            <AppWindow name={shown.id} alt={shown.alt} className="shadow-pop" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
