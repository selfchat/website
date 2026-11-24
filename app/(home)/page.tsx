import Link from 'next/link';
import {
  ArrowRight,
  BellOff,
  Cpu,
  Download,
  FileText,
  Hash,
  Image as ImageIcon,
  KeyRound,
  Laptop,
  Lock,
  MailOpen,
  MessageCircle,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Smile,
  UserPlus,
  Users,
  Video,
  Waypoints,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { ComingBadge } from '@/components/coming';
import { HowItFits } from '@/components/how-it-fits';
import { LogoMark } from '@/components/logo';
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

const ways: {
  icon: Icon;
  title: string;
  coming?: boolean;
  body: string;
  points: string[];
  href: string;
}[] = [
  {
    icon: MessageCircle,
    title: 'Direct chats and groups',
    body: 'Talk with one friend or a few. Everything you’d expect from a messenger, end-to-end encrypted and with no server in the middle.',
    points: ['Replies, reactions, pins, edits and search', 'Files up to 100 MB, GIFs and link previews', 'Groups with owners and permissions'],
    href: '/docs/chats',
  },
  {
    icon: Phone,
    title: 'Voice and video calls',
    coming: true,
    body: 'Call a friend from your direct chat with them. Every device of theirs rings, and the call goes straight between your devices.',
    points: ['Voice and video in direct chats', 'Group calls with up to 5 people', 'Shows whether you’re direct or through a relay'],
    href: '/docs/calls',
  },
  {
    icon: Hash,
    title: 'Communities',
    coming: true,
    body: 'Bigger places for clubs, teams and open groups, on a community server anyone can run, so a community belongs to its people.',
    points: ['Rooms, announcement rooms and voice rooms', 'Roles, moderators and one-click invites', 'Backup servers keep it online'],
    href: '/docs/communities',
  },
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

const features: { icon: Icon; title: string; body: string; coming?: boolean }[] = [
  { icon: MessageCircle, title: 'Direct chats and groups', body: 'Replies, reactions, pins, edits and search, with one friend or many.' },
  { icon: FileText, title: 'Files up to 100 MB', body: 'Pictures, videos and documents, encrypted like everything else.' },
  { icon: ImageIcon, title: 'GIFs and link previews', body: 'Search GIFs and share links without telling anyone who you are.' },
  { icon: UserPlus, title: 'Friend requests you approve', body: 'Nobody can message you out of the blue unless you let them.' },
  { icon: BellOff, title: 'Quiet when you want', body: 'Mute chats, set Do not disturb, ignore or block people.' },
  { icon: ShieldCheck, title: 'App lock', body: 'A PIN, or Windows Hello, keeps people who use your computer out.' },
  { icon: Users, title: 'All your computers', body: 'Add another computer with a short code, and your friends and chats come along.' },
  { icon: Smile, title: 'Feels like home', body: 'Light and dark themes, your own picture and banner, your own message sound.' },
  { icon: Video, title: 'Voice and video calls', body: 'Call friends directly, and group calls with up to 5 people.', coming: true },
  { icon: Hash, title: 'Communities', body: 'Rooms, roles and voice rooms on a server anyone can run.', coming: true },
];

const roadmap = [
  { when: 'Now', title: 'Chats, groups and mailboxes', body: 'Everyday messaging on Windows, macOS and Linux.' },
  { when: 'Next', title: 'Calls', body: 'Voice and video in direct chats, then group calls.' },
  { when: 'Then', title: 'Communities', body: 'Rooms, roles and voice rooms on community servers.' },
  { when: 'Later', title: 'Phones', body: 'iPhone and Android, on the same core.' },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-20 pb-24 sm:pt-28">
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
          <p className="mt-5 max-w-2xl text-lg text-fd-muted-foreground">
            selfchat is a private messenger for chats, groups, and soon calls and communities. There’s no phone number,
            no email and no company server holding your conversations: your devices talk straight to your friends’
            devices, end-to-end encrypted.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={downloadUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-volt px-5 py-3 font-medium text-on-volt transition-transform hover:-translate-y-0.5"
            >
              <Download className="size-4" /> Download selfchat
            </a>
            <Link
              href="/docs/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-fd-border bg-fd-card px-5 py-3 font-medium hover:bg-fd-accent"
            >
              See how it works <ArrowRight className="size-4" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-fd-muted-foreground">Free, for Windows, macOS and Linux. Phones are coming.</p>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-y border-fd-border bg-fd-card px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title}>
              <span className="flex size-10 items-center justify-center rounded-xl bg-fd-muted text-fd-primary">
                <p.icon className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{p.title}</h2>
              <p className="mt-1.5 text-fd-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ways to talk */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Every way you talk, in one app</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fd-muted-foreground">
            From a message to one friend to a community of hundreds, with the same keys and the same privacy rules.
          </p>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {ways.map((w) => (
              <Link
                key={w.title}
                href={w.href}
                className="group flex flex-col rounded-2xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-primary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-fd-muted text-fd-primary">
                    <w.icon className="size-5" />
                  </span>
                  {w.coming ? <ComingBadge /> : null}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 text-fd-muted-foreground">{w.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {w.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fd-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Getting started */}
      <section className="border-t border-fd-border px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Start in a few minutes</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fd-muted-foreground">Three steps, and no forms to fill in.</p>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl border border-fd-border bg-fd-card p-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-volt font-semibold text-on-volt">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-fd-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it's built */}
      <section className="border-t border-fd-border bg-fd-card px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">How it’s built</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-fd-muted-foreground">
            No central service knows who you are or who you talk to. Every piece is either yours, a friend’s, or only
            ever sees data it can’t read.
          </p>
          <HowItFits />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {built.map((b) => (
              <div key={b.title} className="rounded-2xl border border-fd-border bg-fd-background p-5">
                <b.icon className="size-5 text-fd-primary" />
                <h3 className="mt-3 font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-fd-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/docs/how-it-works" className="inline-flex items-center gap-1.5 font-medium text-fd-primary">
              The full technical picture <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mailboxes */}
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-3xl border border-fd-border bg-fd-card p-8 sm:grid-cols-[1fr_1.1fr] sm:p-12">
          <div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-fd-muted text-fd-primary">
              <MailOpen className="size-5" />
            </span>
            <h2 className="mt-4 text-3xl font-semibold">Messages wait for you, safely</h2>
            <p className="mt-3 text-fd-muted-foreground">
              When a friend is offline, your message waits in a <strong className="text-fd-foreground">mailbox</strong>: one
              built into selfchat on your computer, a small server of your own, or a friend’s. A mailbox holds the message
              sealed, so it can’t read it, and hands it over when your friend comes back.
            </p>
            <Link href="/docs/mailboxes" className="mt-5 inline-flex items-center gap-1.5 font-medium text-fd-primary">
              How mailboxes work <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-3 text-sm">
            {[
              { icon: Laptop, t: 'Built-in mailbox', d: 'Inside selfchat on your computer. Nothing to set up.' },
              { icon: Server, t: 'A mailbox server', d: 'On a Raspberry Pi, a NAS or a small rented server. Always on.' },
              { icon: Users, t: 'A friend’s mailbox', d: 'A friend with a mailbox server can hold your messages too.' },
            ].map((m) => (
              <div key={m.t} className="flex items-start gap-3 rounded-xl border border-fd-border bg-fd-background p-4">
                <m.icon className="mt-0.5 size-5 shrink-0 text-fd-primary" />
                <div>
                  <p className="font-medium">{m.t}</p>
                  <p className="text-fd-muted-foreground">{m.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-fd-border px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Everything you’d expect</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fd-muted-foreground">
            Without trading away who you talk to and what you say.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-fd-border p-5">
                <div className="flex items-center justify-between gap-2">
                  <f.icon className="size-5 text-fd-primary" />
                  {f.coming ? <ComingBadge /> : null}
                </div>
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-fd-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-fd-border px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">Where selfchat is going</h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-4">
            {roadmap.map((r, i) => (
              <li key={r.when} className="relative rounded-2xl border border-fd-border bg-fd-card p-5">
                <span
                  className={`text-xs font-semibold tracking-wide uppercase ${i === 0 ? 'text-fd-primary' : 'text-fd-muted-foreground'}`}
                >
                  {r.when}
                </span>
                <h3 className="mt-2 font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-fd-muted-foreground">{r.body}</p>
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
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={downloadUrl} className="inline-flex items-center gap-2 rounded-xl bg-on-volt px-5 py-3 font-medium text-volt">
              <Download className="size-4" /> Download
            </a>
            <Link href="/docs/getting-started" className="inline-flex items-center gap-2 rounded-xl border border-on-volt/30 px-5 py-3 font-medium">
              Getting started <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-fd-border px-4 py-8 text-sm text-fd-muted-foreground">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2">
            <LogoMark className="size-5" /> selfchat
          </span>
          <nav className="flex flex-wrap gap-5">
            <Link href="/docs">Docs</Link>
            <Link href="/docs/how-it-works">How it works</Link>
            <Link href="/docs/privacy-and-safety/how-encryption-works">Security</Link>
            <a href={downloadUrl}>Download</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
