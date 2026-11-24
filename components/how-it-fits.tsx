import { Laptop, MailOpen, Radio, Server, Users } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';
import { ComingBadge } from './coming';

/**
 * The whole of selfchat in one picture: your devices talk straight to your
 * friends' devices; a relay passes traffic along when they can't; a mailbox
 * holds sealed messages while a friend is offline; a community server hosts
 * communities. Used on the landing page and the docs home.
 */
export function HowItFits() {
  return (
    <figure className="not-prose my-8">
      <div className="rounded-2xl border border-fd-border bg-fd-card p-4 sm:p-6">
        <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_1.15fr_1fr]">
          <Box icon={Laptop} title="Your devices" body="Your computers, each with its own key. Your chats live here, encrypted." />
          <div className="flex flex-col justify-center gap-2 py-1 text-xs">
            <Link label="Direct and encrypted" detail="whenever the two devices can reach each other" strong />
            <Link label="Through a relay" detail="when they can't: it passes on locked data it can't read" />
          </div>
          <Box icon={Users} title="Your friend’s devices" body="Every device of theirs gets the message, and only theirs can open it." />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Box
            icon={MailOpen}
            title="Mailbox"
            body="Holds sealed messages while your friend is offline, and hands them over when they’re back. In the app, on a server of yours, or a friend’s."
            tone="muted"
          />
          <Box
            icon={Server}
            title="Community server"
            body="Hosts communities: rooms, roles and voice rooms for bigger groups of people. Anyone can run one."
            tone="muted"
            badge
          />
        </div>
      </div>
      <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">
        There’s no selfchat company server in this picture. Every piece is either yours, a friend’s, or can’t read what it carries.
      </figcaption>
    </figure>
  );
}

function Box({
  icon: Icon,
  title,
  body,
  tone,
  badge,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  body: ReactNode;
  tone?: 'muted';
  badge?: boolean;
}) {
  return (
    <div className={`rounded-xl border border-fd-border p-4 ${tone === 'muted' ? 'bg-fd-background' : 'bg-fd-muted'}`}>
      <div className="flex items-center gap-2">
        <Icon className="size-4 text-fd-primary" />
        <p className="font-medium">{title}</p>
        {badge ? <ComingBadge /> : null}
      </div>
      <p className="mt-1.5 text-sm text-fd-muted-foreground">{body}</p>
    </div>
  );
}

function Link({ label, detail, strong }: { label: string; detail: string; strong?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span aria-hidden className={`h-px flex-1 ${strong ? 'bg-fd-primary' : 'border-t border-dashed border-fd-muted-foreground/60'}`} />
      <span className="max-w-[14rem] text-center">
        <span className={`inline-flex items-center gap-1 font-medium ${strong ? 'text-fd-primary' : 'text-fd-foreground'}`}>
          {strong ? null : <Radio className="size-3" />}
          {label}
        </span>
        <span className="block text-fd-muted-foreground">{detail}</span>
      </span>
      <span aria-hidden className={`h-px flex-1 ${strong ? 'bg-fd-primary' : 'border-t border-dashed border-fd-muted-foreground/60'}`} />
    </div>
  );
}
