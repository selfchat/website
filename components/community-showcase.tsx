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
    name: 'Last Light Squad',
    color: '#ff7a59',
    body: 'A gaming squad. Find a fourth, plan raid night, and see who’s already in the game.',
    alt: 'A gaming community: channels for finding a squad, clips and builds, two busy voice channels, and the games people are playing',
  },
  {
    id: 'community-book-club',
    name: 'Book club',
    color: '#f2b544',
    body: 'This month’s book, a private channel for spoilers, and a voice channel for the meeting.',
    alt: 'A book club’s community, with people discussing chapter 12 and three members talking in Reading hour',
  },
  {
    id: 'community-photography',
    name: 'Photography',
    color: '#42d6f5',
    body: 'Post your shots, ask for honest feedback and take on the weekly theme.',
    alt: 'A photography community, with a photo of a lake and people asking how it was taken',
  },
  {
    id: 'community-garden',
    name: 'Garden swap',
    color: '#42f5b0',
    body: 'Seeds, cuttings and spare seedlings, for the people on your street.',
    alt: 'A garden swap community, where Judy offers spare tomato seedlings',
  },
];

/**
 * The second bubble of the page: choose a community to see it in the app,
 * and the whole bubble takes its colour, as the app's panes do.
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
      animate={{ backgroundColor: shown.color }}
      transition={{ duration: 0.25 }}
      className={cn('bubble-answers overflow-hidden text-on-volt', className)}
    >
      <div className="grid gap-x-12 gap-y-8 px-6 pt-14 sm:px-12 sm:pt-20 lg:grid-cols-[1.2fr_1fr] lg:px-16">
        <h2 id="communities" className="headline text-[clamp(2.75rem,6.5vw,6rem)]">
          A place for whatever brings you together
        </h2>
        <div className="max-w-md text-lg lg:self-end">
          <p>
            A community has channels to talk in, voice channels to hang out in, and roles to keep it running. It lives on a
            server you or a friend run, so it belongs to its people.
          </p>
          <Link href="/docs/communities" className="mt-4 inline-block font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-on-volt">
            Start a community
          </Link>
        </div>
      </div>

      <div role="tablist" aria-label="Kinds of community" onKeyDown={onKeyDown} className="mt-12 flex flex-wrap gap-x-8 gap-y-2 px-6 sm:px-12 lg:px-16">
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
              'border-b-4 py-2 font-display text-xl font-bold focus-visible:outline-on-volt sm:text-2xl',
              i === current ? 'border-on-volt' : 'border-transparent hover:border-on-volt/30',
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="community-picture" aria-labelledby={`tab-${shown.id}`} className="mt-5 ps-6 sm:ps-12 lg:ps-16">
        <p className="max-w-xl pe-6 text-lg max-sm:min-h-[5.25rem]">{shown.body}</p>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={shown.id} {...fade} className="mt-8">
            <AppWindow name={shown.id} alt={shown.alt} className="rounded-none rounded-tl-2xl border-0" />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
