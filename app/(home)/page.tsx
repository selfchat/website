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
  { title: 'Just drop in', body: 'Click a voice channel and you’re in. Nobody has to call anybody.' },
  { title: 'Know who’s talking', body: 'Names sit in the corner of your game and light up when someone speaks. Your clicks go straight through to the game.' },
  { title: 'Watch each other play', body: 'Stream your game with its sound, in up to 4K at 120 frames a second. You can watch a few people at once, side by side.' },
  { title: 'See who’s on', body: 'Your friends’ games show up on your Friends page. One click asks to join.' },
  { title: 'Push to talk your way', body: 'Pick any key you like, without holding Ctrl. It works while you’re in the game.' },
  { title: 'No pings mid-fight', body: 'Turn on Quiet while playing and messages stay silent until you’re done. Calls still ring.' },
];

const everyday: Point[] = [
  { title: 'All the usual things', body: 'Replies, reactions, pins, edits, GIFs, and files up to 100 MB.' },
  { title: 'Call, or share your screen', body: 'With one friend, or in a group of up to five.' },
  { title: 'Use it on all your computers', body: 'Type a short code on the new one, and your friends and chats come across.' },
  { title: 'Make it look like yours', body: 'Light or dark, with your own wallpaper, message sound and shortcuts.' },
];

const privacy: Point[] = [
  { title: 'Nothing to hand over', body: 'You pick a username, and that’s it. Your account is a key that lives on your devices, not a row in a company’s database.' },
  { title: 'Only your friends can read it', body: 'Your chats, files and calls with friends are locked before they leave your device. The servers that help carry them can’t open them.' },
  { title: 'Strangers have to ask', body: 'People you don’t know send a request first, and you decide. Your chats are saved on your own computers, not in someone’s cloud.' },
];

/** Every place selfchat keeps or passes on data: what you get without doing anything, and what you can run. */
const hosting: { what: string; start: string; own: ReactNode }[] = [
  {
    what: 'Your chats and friends',
    start: 'An encrypted database on your own computer.',
    own: 'Already yours. There’s no server to run.',
  },
  {
    what: 'Communities',
    start: 'Join one, or start your own on a friend’s server.',
    own: <Link href="/docs/communities/run-a-community-server">Run a community server</Link>,
  },
  {
    what: 'Messages for friends who are offline',
    start: 'The mailbox built into the app.',
    own: <Link href="/docs/mailboxes/mailbox-server">Run a mailbox server</Link>,
  },
  {
    what: 'Connections that can’t go direct',
    start: 'Public relays, which can’t read what they pass on.',
    own: <Link href="/docs/mailboxes/your-own-relay">Run your own relay</Link>,
  },
  {
    what: 'GIF search',
    start: 'The GIF relay selfchat runs.',
    own: <Link href="/docs/run-a-gif-relay">Run your own GIF relay</Link>,
  },
];

const steps: Point[] = [
  { title: 'Download it and pick a name', body: 'Then save your recovery words somewhere safe. They get you back in if you ever lose your computer.' },
  { title: 'Add a friend', body: 'Read them your friend code, or send them your link. They ask, you say yes.' },
  { title: 'Say hello', body: 'If they’re offline, your message waits in a mailbox until they’re back.' },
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
  { title: 'Out now', body: 'Chats, calls, streaming and communities, on Windows, macOS and Linux.' },
  { title: 'Next, phones', body: 'iPhone and Android, with the same account and the same chats.' },
  { title: 'Then, no server needed', body: 'Run a small community straight from your own computer.' },
  { title: 'Later, backup servers', body: 'Members can keep a copy, so a community carries on if its server goes down.' },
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
              Chat, call, stream your games and run a whole community with the people you like. You don’t need a phone
              number or an email, and there’s no company sitting on your messages.
            </p>
            <DownloadButton initial={release} className="mt-7 items-start" />
          </div>
          <AppWindow
            name="gaming-voice"
            alt="selfchat with a gaming community open: six people in a voice channel, watching Bob stream a block-building game"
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
          {/* eslint-disable-next-line @next/next/no-img-element -- as in app-picture.tsx. The overlay looks the same in both themes. */}
          <img
            src="/app/gaming-overlay.webp"
            alt="A block-building game, with the names of six friends in a voice channel in its corner. Bob and Heidi are lit up, because they’re talking."
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-xl border border-line"
          />
          <div>
            <Points points={gaming} className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 min-[110rem]:grid-cols-1" />
            <p className="mt-10 max-w-[65ch] text-muted">
              For now, the overlay, spotting your games and sharing their sound are only on Windows.{' '}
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
          <h2 className={title}>And for every other day</h2>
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

      {/* Self-hosting */}
      <section className={`${wrap} pt-20`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className={title}>
              <span className="block">Your server.</span> <span className="block">Your database.</span>{' '}
              <span className="block">Your control.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-muted 2xl:text-lg">
              You can use selfchat without running a thing. If you’d rather run it yourself, go ahead: the servers are open
              source, and they’re happy on a home server, a NAS or a cheap rented one.
            </p>
            <p className="mt-4 max-w-[46ch] text-muted 2xl:text-lg">
              A community keeps its channels and members in a database on its server, SQLite or PostgreSQL, with its files next
              to it. Whoever runs that server can read the channels, so run it yourself or pick someone you trust. Your chats
              with friends never go near it.
            </p>
          </div>
          <table className="w-full self-start text-left text-[15px] max-sm:block 2xl:text-[17px]">
            <thead className="max-sm:sr-only">
              <tr className="border-b border-line-strong align-bottom">
                <th scope="col" className="w-[32%] pe-6 pb-3 font-medium text-muted">What it’s for</th>
                <th scope="col" className="pe-6 pb-3 font-medium text-muted">From the start</th>
                <th scope="col" className="w-[28%] pb-3 font-medium text-muted">Your own</th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {hosting.map((h) => (
                <tr key={h.what} className="border-b border-line align-top max-sm:block max-sm:py-4">
                  <th scope="row" className="font-display font-bold max-sm:block sm:py-4 sm:pe-6">{h.what}</th>
                  <td className="text-muted max-sm:mt-1 max-sm:block sm:py-4 sm:pe-6">{h.start}</td>
                  <td className="max-sm:mt-1 max-sm:block sm:py-4 [&_a]:font-medium [&_a]:text-volt-text [&_a]:underline [&_a]:underline-offset-4">{h.own}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Getting started */}
      <section className={`${wrap} py-20`}>
        <h2 className={title}>Get going in a few minutes</h2>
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
            <h2 className={title}>How it works with nobody in the middle</h2>
            <p className="max-w-[52ch] text-muted 2xl:text-lg">
              Nobody looks after your account or your chats but you. Your devices do the work, and anyone can run the servers that help.{' '}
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
          <h2 className={title}>What’s next</h2>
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

      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-10 text-sm text-muted`}>
        <span className="inline-flex items-center gap-2">
          <LogoMark className="size-5" small /> selfchat
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <Link href="/docs" className="hover:text-fg">Docs</Link>
          <Link href="/docs/how-it-works" className="hover:text-fg">How it works</Link>
          <Link href="/docs/privacy-and-safety/how-encryption-works" className="hover:text-fg">Security</Link>
          <Link href={downloadUrl} className="hover:text-fg">Download</Link>
        </nav>
        {/* The games' licences ask for this: see AGENTS.md › Pictures of the app. */}
        <p className="w-full text-[13px]">
          Game pictures:{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Luanti-5.12-voxelibre-valley.png" className="underline underline-offset-4 hover:text-fg">VoxeLibre</a>{' '}
          by Antimundo (<a href="https://www.gnu.org/licenses/gpl-3.0.html" className="underline underline-offset-4 hover:text-fg">GPLv3</a>) and{' '}
          <a href="https://commons.wikimedia.org/wiki/File:SuperTuxKart_in-race_(2018).png" className="underline underline-offset-4 hover:text-fg">SuperTuxKart</a>{' '}
          by QwertyChouskie (<a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline underline-offset-4 hover:text-fg">CC BY-SA 4.0</a>), shown inside selfchat.
        </p>
      </footer>
    </main>
  );
}
