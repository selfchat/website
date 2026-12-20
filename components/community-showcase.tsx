'use client';

import { fade } from '@selfchat/ui';
import { cn } from '@selfchat/ui/cn';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { type KeyboardEvent, useRef, useState } from 'react';
import { AppWindow } from './app-picture';

/** Communities from the app's sample data, each with the colour it has there. */
const communities = [
  {
    id: 'gaming-chat',
    icon: 'last-light',
    name: 'Last Light Squad',
    color: '#ff7a59',
    body: 'Friends who play most nights. They sort out who’s on, share clips and argue about the castle.',
    alt: 'A gaming community: channels for finding a squad, clips and builds, two busy voice channels, and the games people are playing',
  },
  {
    id: 'community-book-club',
    icon: 'book-club',
    name: 'Book club',
    color: '#f2b544',
    body: 'One book a month, with a channel for spoilers and a voice channel for the actual meeting.',
    alt: 'A book club’s community, with people discussing chapter 12 and three members talking in Reading hour',
  },
  {
    id: 'community-photography',
    icon: 'photography',
    name: 'Photography',
    color: '#42d6f5',
    body: 'Post a photo, find out what people really think, and have a go at the weekly theme.',
    alt: 'A photography community, with a photo of a lake and people asking how it was taken',
  },
  {
    id: 'community-garden',
    icon: 'garden-swap',
    name: 'Garden swap',
    color: '#42f5b0',
    body: 'Neighbours giving away seedlings, swapping cuttings and asking why their basil keeps dying.',
    alt: 'A garden swap community, where Judy offers spare tomato seedlings',
  },
];

/**
 * The second bubble of the page: choose a community to see it in the app,
 * and the bubble is tinted with its colour, as the app's panes are.
 */
export function CommunityShowcase({ className }: { className?: string }) {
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
    <motion.section
      aria-labelledby="communities"
      initial={false}
      animate={{ '--tint': shown.color }}
      transition={{ duration: 0.25 }}
      className={cn('bubble bubble-answers grid gap-x-10 gap-y-8 overflow-hidden ps-6 pt-10 sm:ps-10 sm:pt-12 lg:grid-cols-[minmax(21rem,27%)_1fr] 2xl:gap-x-16 lg:ps-12 lg:pt-0', className)}
    >
      <div className="pe-6 lg:self-center lg:py-12 lg:pe-0">
        <h2 id="communities" className="headline headline-section">
          Make a place for your people
        </h2>
        <p className="mt-4 max-w-[46ch] text-[15px] text-muted 2xl:text-lg">
          Give your group its own channels, voice channels and roles. It all runs on a server that’s yours, or a friend’s.{' '}
          <Link href="/docs/communities" className="font-medium whitespace-nowrap text-fg underline underline-offset-4">
            Start a community
          </Link>
        </p>
        <div role="tablist" aria-label="Kinds of community" aria-orientation="vertical" onKeyDown={onKeyDown} className="mt-6 grid gap-1 sm:max-lg:grid-cols-2">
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
              className={cn(
                '-ms-3 flex items-center gap-3 rounded-lg px-3 py-1.5 text-left focus-visible:outline-fg! font-display text-lg font-bold 2xl:text-xl',
                i === current ? 'bg-fg/10 text-fg' : 'text-muted hover:text-fg',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- as in app-picture.tsx. */}
              <img src={`/app/icons/${c.icon}.webp`} alt="" width={36} height={36} className="size-9 shrink-0 rounded-[10px]" />
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id="community-picture" aria-labelledby={`tab-${shown.id}`} className="min-w-0 self-end lg:pt-12">
        <p className="max-w-[60ch] pe-6 pb-5 text-[15px] 2xl:text-lg max-sm:min-h-[5.25rem]">{shown.body}</p>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={shown.id} {...fade}>
            <AppWindow name={shown.id} alt={shown.alt} className="rounded-none rounded-tl-xl border-e-0 border-b-0" />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
