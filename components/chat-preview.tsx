'use client';

import { Avatar, MessageItem, Pane, PaneHeader, TypingLine } from '@selfchat/ui';
import { Lock } from 'lucide-react';

/**
 * A direct chat as it looks in selfchat, drawn with the app's own
 * components (@selfchat/ui), for the landing page.
 */
export function ChatPreview() {
  return (
    <Pane className="mx-auto w-full max-w-xl text-left text-sm">
      <PaneHeader>
        <Avatar name="Alice" color="#f5b942" size="sm" status="online" />
        <span className="font-medium text-fg">Alice</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-faint">
          <Lock className="size-3.5" /> End-to-end encrypted
        </span>
      </PaneHeader>
      <div className="pb-3">
        <MessageItem author="Alice" color="#f5b942" time="18:02" body="Are we still on for the campsite this weekend? 🏕️" />
        <MessageItem author="Alice" color="#f5b942" time="18:02" body="I booked the spot by the lake." continued />
        <MessageItem author="You" color="#c8f542" time="18:04" body="Yes! I'll bring the tent and the good coffee ☕" status="read" />
        <div className="px-4 pt-1">
          <TypingLine names={['Alice']} />
        </div>
      </div>
    </Pane>
  );
}
