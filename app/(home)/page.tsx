import Link from 'next/link';
import type { ReactNode } from 'react';
import { buttonClass } from '@selfchat/ui/button';
import { LogoMark } from '@selfchat/ui/logo';
import { AppWindow } from '@/components/app-picture';
import { CommunityShowcase } from '@/components/community-showcase';
import { DownloadButton } from '@/components/download/download-button';
import { HowItFits } from '@/components/how-it-fits';
import { fetchLatestRelease } from '@/lib/releases';
import { downloadUrl } from '@/lib/shared';

type Point = { title: string; body: ReactNode };

const gaming: Point[] = [
  { title: 'Drop in and talk', body: 'Voice channels are always open. Click one and you’re with your squad, however many of you there are.' },
  { title: 'Watch everyone’s screen', body: 'Stream your game with its sound, at up to 4K and 120 frames a second. Watch several streams side by side.' },
  { title: 'See who’s playing', body: 'Your friends’ games show on your Friends page, with one click to ask to join.' },
  { title: 'Know who’s talking, mid-game', body: 'An overlay in the corner of your game shows who’s speaking. Your clicks still go to the game.' },
  { title: 'Push to talk on any key', body: 'F8, J, whatever you like, with no Ctrl needed. It works while you’re in the game.' },
  { title: 'Play in peace', body: 'Quiet while playing holds back message sounds and notifications. Calls still ring.' },
];

const everyday: Point[] = [
  { title: 'Say it your way', body: 'Replies, reactions, pins, edits, GIFs, and files up to 100 MB.' },
  { title: 'Call, or share your screen', body: 'Voice and video with a friend, or a group of up to 5.' },
  { title: 'Bring all your computers', body: 'Add another one with a short code, and your friends and chats come along.' },
  { title: 'Make it yours', body: 'Light and dark themes, wallpapers, your own message sound and your own shortcuts.' },
];

const privacy: Point[] = [
  { title: 'No phone number, no email', body: 'Pick a username and start. Your account is a key on your own devices, not a row in a company’s database.' },
  { title: 'Only your friends can read it', body: 'Messages, files and calls are end-to-end encrypted. The servers that help carry them can’t open them.' },
  { title: 'Your chats stay with you', body: 'They live on your computers, not in someone’s cloud. Nobody can message you until you approve them.' },
];

const steps: Point[] = [
  { title: 'Create an account', body: 'Download selfchat and pick a username. Then save your recovery words, or add a second computer.' },
  { title: 'Add your friends', body: 'Read them your friend code, or send your link. They send a request, and you approve it.' },
  { title: 'Say hello', body: 'Messages go straight to their device. If they’re offline, a mailbox holds them until they’re back.' },
];

const built: Point[] = [
  { title: 'Encrypted with MLS', body: 'Every chat uses the IETF standard for encrypted group messaging, with every device its own member. Keys rotate as you talk.' },
  { title: 'Straight between devices', body: 'Devices connect by key over QUIC, through home routers. When they can’t, a relay forwards packets it can’t read.' },
  { title: 'No sign-up server', body: 'Your account is a key made from 24 recovery words. Each device gets its own key, signed by yours.' },
  { title: 'A directory nobody owns', body: 'Devices find each other through a public peer-to-peer directory, using records you sign. No IP addresses go in it.' },
  { title: 'Mailboxes that can’t read', body: 'Offline mail waits in padded, sealed envelopes under anonymous inboxes. Use the one in the app, your own server’s, or a friend’s.' },
  { title: 'Open source, in Rust', body: 'Encryption, storage and networking run in Rust. Chats are kept in an encrypted database, and every update is signed.' },
];

const roadmap: Point[] = [
  { title: 'Out now', body: 'Chats, calls, streaming and communities on Windows, macOS and Linux.' },
  { title: 'Next: phones', body: 'iPhone and Android, on the same core as the desktop app.' },
  { title: 'Then: no server needed', body: 'Run a small community from your own computer, with nothing to install.' },
  { title: 'Later: backup servers', body: 'Members keep a community online if its server goes away.' },
];

/** Headings and short text in columns: no boxes, the type does the work. */
function Points({ points, className }: { points: Point[]; className?: string }) {
  return (
    <dl className={className}>
      {points.map((p) => (
        <div key={p.title}>
          <dt className="font-display text-xl font-bold">{p.title}</dt>
          <dd className="mt-1 max-w-[46ch] text-muted">{p.body}</dd>
        </div>
      ))}
    </dl>
  );
}

// Text outside the bubbles lines up with the text in the first one.
const wrap = 'w-full px-5 sm:px-15 lg:px-19';
const title = 'headline text-[clamp(2.5rem,5.5vw,5rem)]';
const textLink = 'whitespace-nowrap font-semibold text-volt-text underline decoration-2 underline-offset-4';

/**
 * The page is laid out like the logo: two speech bubbles, one pushed left
 * and one right, with their sharp corners facing.
 */
export default async function HomePage() {
  const release = await fetchLatestRelease();
  return (
    <main className="flex flex-1 flex-col overflow-x-clip">
      {/* The first bubble */}
      <section className="bubble-says ms-2 me-[5vw] mt-2 overflow-hidden bg-volt text-on-volt sm:ms-3">
        <div className="px-6 pt-12 sm:px-12 sm:pt-16 lg:px-16">
          <h1 className="headline text-[clamp(3.25rem,9.9vw,11rem)]">
            Talk to your people.
            <br />
            Nobody in the middle.
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 sm:mt-10">
            <p className="max-w-[52ch] text-lg sm:text-xl">
              Chats, calls, game streams and whole communities, in one private app. No phone number, no email, and no
              company server holding your conversations.
            </p>
            <DownloadButton initial={release} tone="volt" className="items-start" />
          </div>
        </div>
        <div className="mt-10 ps-6 sm:mt-14 sm:ps-12 lg:ps-16">
          <AppWindow
            name="gaming-voice"
            alt="selfchat with a gaming community open: six people in a voice channel, watching Bob stream a space game"
            cut="middle"
            className="rounded-none rounded-tl-2xl border-0"
          />
        </div>
      </section>

      {/* The second, answering it */}
      <CommunityShowcase className="ms-[5vw] me-2 mt-3 sm:me-3" />

      {/* Gaming */}
      <section className="pt-24 sm:pt-32">
        <div className={wrap}>
          <h2 className={title}>Made for game night</h2>
        </div>
        <div className="mt-10 sm:mx-3">
          <AppWindow
            name="gaming-full-screen"
            alt="Frank’s stream of a kart race in full screen, with the people in the voice channel and the call’s controls below"
            cut="middle"
            className="rounded-none border-0 sm:rounded-2xl"
          />
        </div>
        <div className={wrap}>
          <Points points={gaming} className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" />
          <p className="mt-10 max-w-[65ch] text-muted">
            Finding your games, sharing their sound and the overlay work on Windows for now.{' '}
            <Link href="/docs/communities/games" className={textLink}>
              Read about games
            </Link>
          </p>
        </div>
      </section>

      {/* Friends */}
      <section className={`${wrap} grid items-center gap-x-16 gap-y-10 pt-28 sm:pt-40 lg:grid-cols-[1fr_1.5fr]`}>
        <div>
          <h2 className={title}>For every day, too</h2>
          <Points points={everyday} className="mt-8 grid gap-7" />
          <Link href="/docs/chats" className={`mt-8 inline-block ${textLink}`}>
            Read about chats and groups
          </Link>
        </div>
        <AppWindow name="direct-chat" alt="A direct chat with Carol, with a file and an album of photos from a trip" cut="middle" className="lg:-me-36" />
      </section>

      {/* Privacy, as the conversation it protects */}
      <section className="mt-28 bg-ground py-24 sm:mt-40 sm:py-32">
        <div className={wrap}>
          <h2 className={title}>Between you and them</h2>
          <div className="mt-12 grid gap-2 font-display text-2xl leading-tight font-semibold sm:text-4xl">
            <p className="max-w-[18em] justify-self-start rounded-[2rem] rounded-br-md bg-background px-7 py-5 sm:px-10 sm:py-7">
              Still on for Saturday? I booked the spot by the lake.
            </p>
            <p className="max-w-[18em] justify-self-end rounded-[2rem] rounded-tl-md bg-volt px-7 py-5 text-on-volt sm:px-10 sm:py-7">
              Yes! I’ll bring the tent and the good coffee.
            </p>
          </div>
          <Points points={privacy} className="mt-14 grid gap-x-12 gap-y-9 lg:grid-cols-3" />
          <Link href="/docs/privacy-and-safety/how-encryption-works" className={`mt-10 inline-block ${textLink}`}>
            How encryption works
          </Link>
        </div>
      </section>

      {/* Getting started */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <h2 className={title}>Start in a few minutes</h2>
        <ol className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span aria-hidden className="headline w-[0.65em] shrink-0 text-7xl text-volt-text">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* How it's built */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className={wrap}>
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className={title}>How it works without a company in it</h2>
            <p className="max-w-[52ch] text-lg text-muted">
              Every piece is yours, a friend’s, or only ever sees data it can’t read.{' '}
              <Link href="/docs/how-it-works" className={textLink}>
                The full technical picture
              </Link>
            </p>
          </div>
          <div className="mt-12">
            <HowItFits />
          </div>
          <Points points={built} className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-line py-24 sm:py-32">
        <div className={wrap}>
          <h2 className={title}>Where it’s going</h2>
          <Points points={roadmap} className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </section>

      {/* The last word */}
      <section className="bubble-answers ms-[5vw] me-2 bg-volt px-6 py-16 text-on-volt sm:me-3 sm:px-12 sm:py-24 lg:px-16">
        <h2 className="headline text-[clamp(3rem,9vw,8.5rem)]">Your turn.</h2>
        <div className="mt-10 flex flex-wrap items-start gap-3">
          <DownloadButton initial={release} tone="volt" className="items-start" />
          <Link
            href="/docs/getting-started"
            className={buttonClass({ variant: 'ghost', size: 'lg', className: 'border border-on-volt/40 text-on-volt hover:bg-on-volt/10 hover:text-on-volt' })}
          >
            Read the getting started guide
          </Link>
        </div>
      </section>

      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-10 text-sm text-muted`}>
        <span className="inline-flex items-center gap-2">
          <LogoMark className="size-5" small /> selfchat
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <Link href="/docs" className="hover:text-fg">Docs</Link>
          <Link href="/docs/how-it-works" className="hover:text-fg">How it works</Link>
          <Link href="/docs/privacy-and-safety/how-encryption-works" className="hover:text-fg">Security</Link>
          <Link href={downloadUrl} className="hover:text-fg">Download</Link>
        </nav>
      </footer>
    </main>
  );
}
