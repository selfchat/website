import Link from 'next/link';
import type { ReactNode } from 'react';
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
          <dt className="font-display text-lg font-bold 2xl:text-xl">{p.title}</dt>
          <dd className="mt-1 max-w-[46ch] text-[15px] text-muted 2xl:text-[17px]">{p.body}</dd>
        </div>
      ))}
    </dl>
  );
}

// Text outside the bubbles lines up with the text in the first one.
const wrap = 'page';
const title = 'headline headline-section';
const textLink = 'whitespace-nowrap font-medium text-volt-text underline underline-offset-4';

/**
 * The page is laid out like the logo: two speech bubbles, one pushed left
 * and one right, with their sharp corners facing.
 */
export default async function HomePage() {
  const release = await fetchLatestRelease();
  return (
    <main className="flex flex-1 flex-col overflow-x-clip">
      <div className={`${wrap} pt-4`}>
        {/* The first bubble */}
        <section className="bubble bubble-says grid gap-x-10 gap-y-10 overflow-hidden ps-6 pt-10 sm:ps-10 sm:pt-12 lg:me-10 lg:grid-cols-[minmax(21rem,27%)_1fr] 2xl:gap-x-16 lg:ps-12 lg:pt-0">
          <div className="pe-6 lg:self-center lg:py-14 lg:pe-0">
            <h1 className="headline headline-first">
              <span className="block">Talk to your people.</span> <span className="block">Nobody in the middle.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-muted 2xl:mt-7 2xl:text-xl">
              Chats, calls, game streams and whole communities, in one private app. No phone number, no email, and no
              company server holding your conversations.
            </p>
            <DownloadButton initial={release} className="mt-7 items-start" />
          </div>
          <AppWindow
            name="gaming-voice"
            alt="selfchat with a gaming community open: six people in a voice channel, watching Bob stream a space game"
            cut="middle"
            className="self-end rounded-none rounded-tl-xl border-e-0 border-b-0 lg:mt-10"
          />
        </section>

        {/* The second, answering it */}
        <CommunityShowcase className="mt-3 lg:ms-10" />
      </div>

      {/* Gaming */}
      <section className="pt-20 sm:pt-24">
        <div className={wrap}>
          <h2 className={title}>Made for game night</h2>
        </div>
        {/* Beside the picture on a large screen, where it would be too tall on its own. */}
        <div className={`${wrap} mt-8 grid gap-x-16 gap-y-10 min-[110rem]:grid-cols-[2.1fr_1fr] min-[110rem]:items-center`}>
          <AppWindow
            name="gaming-full-screen"
            alt="Frank’s stream of a kart race in full screen, with the people in the voice channel and the call’s controls below"
            cut="middle"
          />
          <div>
            <Points points={gaming} className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 min-[110rem]:grid-cols-1" />
            <p className="mt-10 max-w-[65ch] text-muted">
              Finding your games, sharing their sound and the overlay work on Windows for now.{' '}
              <Link href="/docs/communities/games" className={textLink}>
                Read about games
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Friends */}
      <section className={`${wrap} grid items-center gap-x-16 gap-y-10 pt-20 sm:pt-28 lg:grid-cols-[1fr_1.7fr]`}>
        <div>
          <h2 className={title}>For every day, too</h2>
          <Points points={everyday} className="mt-8 grid gap-7" />
          <Link href="/docs/chats" className={`mt-8 inline-block ${textLink}`}>
            Read about chats and groups
          </Link>
        </div>
        <AppWindow name="direct-chat" alt="A direct chat with Carol, with a file and an album of photos from a trip" cut="middle" />
      </section>

      {/* Privacy, as the conversation it protects */}
      <section className="mt-20 bg-ground py-20 sm:mt-28">
        <div className={wrap}>
          <h2 className={title}>Between you and them</h2>
          <div className="mt-10 grid gap-2 font-display text-xl leading-snug font-semibold sm:text-2xl 2xl:text-3xl">
            <p className="max-w-[22em] justify-self-start rounded-[1.75rem] rounded-br-md bg-background px-7 py-5 sm:px-8">
              Still on for Saturday? I booked the spot by the lake.
            </p>
            <p className="max-w-[22em] justify-self-end rounded-[1.75rem] rounded-tl-md bg-volt px-7 py-5 text-on-volt sm:px-8">
              Yes! I’ll bring the tent and the good coffee.
            </p>
          </div>
          <Points points={privacy} className="mt-10 grid gap-x-12 gap-y-9 lg:grid-cols-3" />
          <Link href="/docs/privacy-and-safety/how-encryption-works" className={`mt-10 inline-block ${textLink}`}>
            How encryption works
          </Link>
        </div>
      </section>

      {/* Getting started */}
      <section className={`${wrap} py-20`}>
        <h2 className={title}>Start in a few minutes</h2>
        <ol className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span aria-hidden className="headline w-[0.65em] shrink-0 text-5xl text-volt-text">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold 2xl:text-xl">{s.title}</h3>
                <p className="mt-1 text-[15px] text-muted 2xl:text-[17px]">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* How it's built */}
      <section className="border-t border-line py-20">
        <div className={wrap}>
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className={title}>How it works without a company in it</h2>
            <p className="max-w-[52ch] text-muted 2xl:text-lg">
              Every piece is yours, a friend’s, or only ever sees data it can’t read.{' '}
              <Link href="/docs/how-it-works" className={textLink}>
                The full technical picture
              </Link>
            </p>
          </div>
          <div className="mt-10">
            <HowItFits />
          </div>
          <Points points={built} className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-line py-20">
        <div className={wrap}>
          <h2 className={title}>Where it’s going</h2>
          <Points points={roadmap} className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </section>

      {/* The last word */}
      <div className={wrap}>
        <section className="bubble bubble-answers flex flex-wrap items-center justify-between gap-x-12 gap-y-8 px-6 py-12 sm:px-12 lg:ms-10">
          <div>
            <h2 className="headline headline-first">Your turn.</h2>
            <Link href="/docs/getting-started" className={`mt-4 inline-block ${textLink}`}>
              Read the getting started guide
            </Link>
          </div>
          <DownloadButton initial={release} className="items-start" />
        </section>
      </div>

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
