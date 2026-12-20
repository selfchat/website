import Link from 'next/link';
import {
  ArrowRight,
  BellOff,
  Cpu,
  FileText,
  Image as ImageIcon,
  Keyboard,
  KeyRound,
  Laptop,
  Lock,
  MailOpen,
  Network,
  Server,
  ShieldCheck,
  Smile,
  UserPlus,
  Users,
  Waypoints,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { buttonClass } from '@selfchat/ui/button';
import { LogoMark } from '@selfchat/ui/logo';
import { AppWindow } from '@/components/app-picture';
import { CommunityShowcase } from '@/components/community-showcase';
import { DownloadButton } from '@/components/download/download-button';
import { HowItFits } from '@/components/how-it-fits';
import { Card } from '@/components/ui/card';
import { fetchLatestRelease } from '@/lib/releases';
import { downloadUrl } from '@/lib/shared';

type Icon = ComponentType<{ className?: string }>;

const pillars: { icon: Icon; title: string; body: string }[] = [
  {
    icon: KeyRound,
    title: 'No phone number, no email',
    body: 'Pick a username and start. Your account is a key on your own devices, not a row in a company database.',
  },
  {
    icon: Lock,
    title: 'Only your friends can read it',
    body: 'Messages, files and calls are end-to-end encrypted. Not even the servers that help carry them can open them.',
  },
  {
    icon: Laptop,
    title: 'Your devices, your messages',
    body: 'Your chats live on your own computers, not in someone’s cloud. A mailbox you choose holds new messages while you’re away.',
  },
];

const gaming: { title: string; body: string }[] = [
  { title: 'Drop in and talk', body: 'Voice channels are always open. Click one and you’re with your squad, however many of you there are.' },
  { title: 'Watch everyone’s screen', body: 'Stream your game with its sound, at up to 4K and 120 frames a second, and watch several streams side by side.' },
  { title: 'See who’s playing', body: 'Your friends’ games show on your Friends page, with one click to ask to join.' },
  { title: 'Know who’s talking, mid-game', body: 'An overlay in the corner of your game shows who’s speaking. Your clicks still go to the game.' },
  { title: 'Any key for push to talk', body: 'F8, J, whatever you like, with no Ctrl needed. It works while you’re in the game.' },
];

const everyday: { title: string; body: string }[] = [
  { title: 'Say it your way', body: 'Replies, reactions, pins, edits, GIFs, and files up to 100 MB.' },
  { title: 'Call or share your screen', body: 'Voice and video calls with a friend, or a group of up to 5, straight between your devices.' },
  { title: 'Encrypted from end to end', body: 'Only the people in the chat can read it. Not us, and not the servers that help carry it.' },
];

const steps = [
  {
    n: '1',
    title: 'Create an account',
    body: 'Download selfchat and pick a username. Then keep your account safe with a second device or your recovery words.',
  },
  {
    n: '2',
    title: 'Add your friends',
    body: 'Share your friend link or show your friend code. They send a request, you approve it, and you can talk.',
  },
  {
    n: '3',
    title: 'Chat from anywhere',
    body: 'Messages go straight from your device to theirs. When they’re offline, a mailbox holds them until they’re back.',
  },
];

const built: { icon: Icon; title: string; body: string }[] = [
  {
    icon: Lock,
    title: 'Encrypted with MLS',
    body: 'Every chat is an MLS group (the IETF standard for encrypted group messaging), with every device its own member. Keys rotate as you talk.',
  },
  {
    icon: Waypoints,
    title: 'Straight between devices',
    body: 'Devices connect by key over QUIC, punching through home routers. When they can’t, a relay forwards packets it can’t read.',
  },
  {
    icon: KeyRound,
    title: 'Keys, not accounts',
    body: 'Your account is a key from 24 recovery words. Each device gets its own key, signed by yours. No sign-up server exists.',
  },
  {
    icon: Network,
    title: 'A directory nobody owns',
    body: 'Devices find each other through a public peer-to-peer directory, using records signed by your key. No IP addresses go in it.',
  },
  {
    icon: MailOpen,
    title: 'Mailboxes that can’t read',
    body: 'Offline mail waits in padded, sealed envelopes under anonymous inboxes, so a mailbox can’t tell who it’s for or who sent it.',
  },
  {
    icon: Cpu,
    title: 'A Rust core',
    body: 'Encryption, storage and networking run in Rust. Chats are stored in an encrypted database, and every update is signed.',
  },
];

const features: { icon: Icon; title: string; body: string }[] = [
  { icon: FileText, title: 'Files up to 100 MB', body: 'Pictures, videos and documents, encrypted like everything else.' },
  { icon: ImageIcon, title: 'GIFs and link previews', body: 'Search GIFs and share links without telling anyone who you are.' },
  { icon: UserPlus, title: 'Friend requests you approve', body: 'Nobody can message you out of the blue unless you let them.' },
  { icon: BellOff, title: 'Quiet when you want', body: 'Mute chats, set Do not disturb, or stay undisturbed while you play.' },
  { icon: ShieldCheck, title: 'App lock', body: 'A PIN keeps people who use your device out, on every system.' },
  { icon: Users, title: 'All your computers', body: 'Add another computer with a short code, and your friends and chats come along.' },
  { icon: Smile, title: 'Feels like home', body: 'Light and dark themes, your own picture, banner and wallpapers, and your own message sound.' },
  { icon: Keyboard, title: 'Your own shortcuts', body: 'Choose a key for anything you do often. A key on its own works too.' },
];

const roadmap = [
  { when: 'Now', title: 'On your computer', body: 'Chats, calls, streaming and communities on Windows, macOS and Linux.' },
  { when: 'Next', title: 'Phones', body: 'iPhone and Android, on the same core as the desktop app.' },
  { when: 'Then', title: 'Communities without a server', body: 'Run a small community from your own computer, with nothing to install.' },
  { when: 'Later', title: 'Backup servers', body: 'Members help keep a community online if its server goes away.' },
];

export default async function HomePage() {
  const release = await fetchLatestRelease();
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-16 pb-20 sm:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 size-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #c8f542, transparent 60%)' }}
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <LogoMark className="size-14" />
          <h1 className="mt-6 text-4xl font-semibold sm:text-6xl">
            Talk to your people.
            <br />
            Nobody in the middle.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Chats, calls, game streams and whole communities, in one private app. There’s no phone number, no email and no
            company server holding your conversations: your devices talk straight to your friends’.
          </p>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-3">
            <DownloadButton initial={release} />
            <Link href="/docs/how-it-works" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
              See how it works <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="relative mx-auto mt-14 max-w-6xl">
          <AppWindow
            name="gaming-voice"
            alt="selfchat with a gaming community open: six people in a voice channel, watching Bob stream a space game"
            cut="middle"
            className="shadow-pop"
          />
        </div>
      </section>

      {/* Communities */}
      <section className="border-t border-line bg-card px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">A place for whatever brings you together</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            A community has channels to talk in, voice channels to hang out in, and roles that keep it running. It lives on a
            server you or a friend run, so it belongs to its people.
          </p>
          <div className="mt-10">
            <CommunityShowcase />
          </div>
          <Link href="/docs/communities" className="mt-6 inline-flex items-center gap-1.5 font-medium text-volt-text">
            Start a community <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Gaming */}
      <section className="border-t border-line px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">Made for game night</h2>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.75fr_1fr]">
            <AppWindow
              name="gaming-side-by-side"
              alt="Two game streams side by side in a voice channel: a space flight and a kart race, each with its own volume"
              cut="middle"
            />
            <div>
              <dl className="divide-y divide-line">
                {gaming.map((g) => (
                  <div key={g.title} className="py-3.5 first:pt-0">
                    <dt className="font-semibold">{g.title}</dt>
                    <dd className="mt-0.5 text-muted">{g.body}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-muted">Finding your games, sharing their sound and the overlay work on Windows for now.</p>
              <Link href="/docs/communities/games" className="mt-4 inline-flex items-center gap-1.5 font-medium text-volt-text">
                More about games <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Friends */}
      <section className="border-t border-line bg-card px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">And for the people you talk to every day</h2>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_1.75fr]">
            <div className="max-lg:order-last">
              <dl className="divide-y divide-line">
                {everyday.map((g) => (
                  <div key={g.title} className="py-3.5 first:pt-0">
                    <dt className="font-semibold">{g.title}</dt>
                    <dd className="mt-0.5 text-muted">{g.body}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/docs/chats" className="mt-4 inline-flex items-center gap-1.5 font-medium text-volt-text">
                Chats and groups <ArrowRight className="size-4" />
              </Link>
            </div>
            <AppWindow name="direct-chat" alt="A direct chat with Carol, with a file and an album of photos from a trip" cut="middle" />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-t border-line px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title}>
              <span className="flex size-10 items-center justify-center rounded-xl bg-surface-2 text-volt-text">
                <p.icon className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{p.title}</h2>
              <p className="mt-1.5 text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Getting started */}
      <section className="border-t border-line px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Start in a few minutes</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">Three steps, and no forms to fill in.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <Card key={s.n} className="gap-0 p-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-volt font-semibold text-on-volt">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-muted">{s.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it's built */}
      <section className="border-t border-line bg-card px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">How it’s built</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
            No central service knows who you are or who you talk to. Every piece is either yours, a friend’s, or only
            ever sees data it can’t read.
          </p>
          <HowItFits />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {built.map((b) => (
              <Card key={b.title} className="gap-0 bg-background p-5 shadow-none">
                <b.icon className="size-5 text-volt-text" />
                <h3 className="mt-3 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted">{b.body}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/docs/how-it-works" className="inline-flex items-center gap-1.5 font-medium text-volt-text">
              The full technical picture <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mailboxes */}
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-3xl border border-line bg-card p-8 sm:grid-cols-[1fr_1.1fr] sm:p-12">
          <div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-surface-2 text-volt-text">
              <MailOpen className="size-5" />
            </span>
            <h2 className="mt-4 text-3xl font-semibold">Messages wait for you, safely</h2>
            <p className="mt-3 text-muted">
              When a friend is offline, your message waits in a <strong className="text-fg">mailbox</strong>: one
              built into selfchat on your computer, a small server of your own, or a friend’s. A mailbox holds the message
              sealed, so it can’t read it, and hands it over when your friend comes back.
            </p>
            <Link href="/docs/mailboxes" className="mt-5 inline-flex items-center gap-1.5 font-medium text-volt-text">
              How mailboxes work <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-3 text-sm">
            {[
              { icon: Laptop, t: 'Built-in mailbox', d: 'Inside selfchat on your computer. Nothing to set up.' },
              { icon: Server, t: 'A mailbox server', d: 'On a Raspberry Pi, a NAS or a small rented server. Always on.' },
              { icon: Users, t: 'A friend’s mailbox', d: 'A friend with a mailbox server can hold your messages too.' },
            ].map((m) => (
              <div key={m.t} className="flex items-start gap-3 rounded-xl border border-line bg-background p-4">
                <m.icon className="mt-0.5 size-5 shrink-0 text-volt-text" />
                <div>
                  <p className="font-medium">{m.t}</p>
                  <p className="text-muted">{m.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-line px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">And the things you’d expect</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">
            Without trading away who you talk to and what you say.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="gap-0 p-5 shadow-none">
                <f.icon className="size-5 text-volt-text" />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted">{f.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-line px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Where selfchat is going</h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-4">
            {roadmap.map((r, i) => (
              <li key={r.when} className="flex">
                <Card className="flex-1 gap-0 p-5">
                <span
                  className={`text-xs font-semibold tracking-wide uppercase ${i === 0 ? 'text-volt-text' : 'text-muted'}`}
                >
                  {r.when}
                </span>
                <h3 className="mt-2 font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-muted">{r.body}</p>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-4 pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl bg-volt px-6 py-14 text-center text-on-volt">
          <h2 className="text-3xl font-semibold">Ready when you are</h2>
          <p className="mt-3 max-w-md opacity-80">Download selfchat, pick a username, and send your friend link.</p>
          <div className="mt-7 flex flex-wrap items-start justify-center gap-3">
            <DownloadButton initial={release} tone="volt" />
            <Link
              href="/docs/getting-started"
              className={buttonClass({ variant: 'ghost', size: 'lg', className: 'border border-on-volt/30 text-on-volt hover:bg-on-volt/10 hover:text-on-volt' })}
            >
              Getting started <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-4 py-8 text-sm text-muted">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2">
            <LogoMark className="size-5" /> selfchat
          </span>
          <nav className="flex flex-wrap gap-5">
            <Link href="/docs">Docs</Link>
            <Link href="/docs/how-it-works">How it works</Link>
            <Link href="/docs/privacy-and-safety/how-encryption-works">Security</Link>
            <Link href={downloadUrl}>Download</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
