import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

/**
 * Marks a page or section about something selfchat is building but hasn't
 * released yet. Every page about an unreleased feature starts with one, so
 * nobody goes looking for a button that isn't there. See AGENTS.md.
 */
export function Coming({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 flex gap-3 rounded-xl border border-volt-text/40 bg-volt-soft p-4 text-sm">
      <Sparkles className="mt-0.5 size-4 shrink-0 text-volt-text" />
      <div>
        <p className="font-medium text-fg">Coming to selfchat</p>
        <div className="mt-1 text-muted [&_a]:text-volt-text [&_a]:underline">{children}</div>
      </div>
    </div>
  );
}

/** A small "Coming" label for cards, tables and lists. */
export function ComingBadge() {
  return (
    <Badge variant="outline" className="border-volt-text/40 bg-volt-soft text-volt-text">
      Coming
    </Badge>
  );
}
