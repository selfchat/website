import Link from 'next/link';
import {
  ArrowRight,
  BellOff,
  Download,
  FileText,
  Image as ImageIcon,
  KeyRound,
  Laptop,
  Lock,
  MailOpen,
  MessageCircle,
  Server,
  ShieldCheck,
  Smile,
  UserPlus,
  Users,
} from 'lucide-react';
import { LogoMark } from '@/components/logo';
import { downloadUrl } from '@/lib/shared';

const pillars = [
  {
    icon: KeyRound,
    title: 'No phone number, no email',
    body: 'Pick a username and start. Your account is a key on your own devices, not a row in a company database.',
  },
  {
    icon: Lock,
    title: 'Only your friends can read it',
    body: 'Every message and file is end-to-end encrypted. Not even the servers that help carry it can open it.',
  },
  {
    icon: Laptop,
    title: 'Your devices, your messages',
    body: 'Your chats live on your own computers. A mailbox you choose holds new messages while you’re away.',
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

const features = [
  { icon: MessageCircle, title: 'Direct chats and groups', body: 'Replies, reactions, pins, edits and search, in chats with one friend or many.' },
  { icon: FileText, title: 'Files up to 100 MB', body: 'Pictures, videos and documents, encrypted like everything else.' },
  { icon: ImageIcon, title: 'GIFs and link previews', body: 'Search GIFs and share links without telling anyone who you are.' },
  { icon: UserPlus, title: 'Friend requests you approve', body: 'Nobody can message you out of the blue unless you let them.' },
  { icon: BellOff, title: 'Quiet when you want', body: 'Mute chats, set Do not disturb, ignore or block people.' },
  { icon: ShieldCheck, title: 'App lock', body: 'A PIN, or Windows Hello, keeps people who use your computer out.' },
  { icon: Users, title: 'All your computers', body: 'Add another computer with a short code, and your friends and chats come along.' },
  { icon: Smile, title: 'Feels like home', body: 'Light and dark themes, your own picture and banner, your own sounds.' },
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
            Chat with your friends.
            <br />
            Nobody in the middle.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-fd-muted-foreground">
            selfchat is a messenger without a phone number, an email or a company holding your conversations. End-to-end
            encrypted, and your own devices keep your messages.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={downloadUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-volt px-5 py-3 font-medium text-on-volt transition-transform hover:-translate-y-0.5"
            >
              <Download className="size-4" /> Download selfchat
            </a>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-xl border border-fd-border bg-fd-card px-5 py-3 font-medium hover:bg-fd-accent"
            >
              Read the guide <ArrowRight className="size-4" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-fd-muted-foreground">Free, for Windows, macOS and Linux.</p>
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

      {/* How it works */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-semibold">How it works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-fd-muted-foreground">
            Three steps, and no forms to fill in.
          </p>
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

      {/* Mailboxes */}
      <section className="px-4 pb-20">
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
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-fd-border p-5">
                <f.icon className="size-5 text-fd-primary" />
                <h3 className="mt-3 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-fd-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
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
          <nav className="flex gap-5">
            <Link href="/docs">Docs</Link>
            <Link href="/docs/privacy-and-safety/how-encryption-works">Security</Link>
            <a href={downloadUrl}>Download</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
