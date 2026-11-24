import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * Marks a page or section about something selfchat is building but hasn't
 * released yet. Every page about an unreleased feature starts with one, so
 * nobody goes looking for a button that isn't there. See AGENTS.md.
 */
export function Coming({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 flex gap-3 rounded-xl border border-fd-primary/40 bg-fd-primary/5 p-4 text-sm">
      <Sparkles className="mt-0.5 size-4 shrink-0 text-fd-primary" />
      <div>
        <p className="font-medium text-fd-foreground">Coming to selfchat</p>
        <div className="mt-1 text-fd-muted-foreground [&_a]:text-fd-primary [&_a]:underline">{children}</div>
      </div>
    </div>
  );
}

/** A small "Coming" label for cards and lists. */
export function ComingBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-fd-primary/40 bg-fd-primary/10 px-2 py-0.5 text-xs font-medium text-fd-primary">
      Coming
    </span>
  );
}
