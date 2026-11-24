'use client';

import { collapse } from '@selfchat/ui';
import { cn } from '@selfchat/ui/cn';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import { useHomeLayout } from 'fumadocs-ui/layouts/home';
import type { LinkItemType } from 'fumadocs-ui/layouts/shared';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ComponentProps, useEffect, useId, useState } from 'react';

/**
 * The site's headers, replacing Fumadocs' own so phones get a hamburger
 * menu: on the landing and download pages it opens the site's links, in
 * the docs it opens the docs sidebar.
 */

const iconButton =
  'inline-flex size-9 items-center justify-center rounded-[10px] text-muted transition-colors hover:bg-hover hover:text-fg [&_svg]:size-5';

type TextLink = { text: string; url: string; external?: boolean };
type IconLink = { label: string; url: string; icon: React.ReactNode; external?: boolean };

function textLinks(items: LinkItemType[]): TextLink[] {
  return items.flatMap((i) =>
    i.type !== 'icon' && 'url' in i && i.url && typeof i.text === 'string' ? [{ text: i.text, url: i.url, external: i.external }] : [],
  );
}

function iconLinks(items: LinkItemType[]): IconLink[] {
  return items.flatMap((i) =>
    i.type === 'icon' && 'url' in i && i.url ? [{ label: i.label ?? i.text?.toString() ?? '', url: i.url, icon: i.icon, external: i.external }] : [],
  );
}

/** Landing and download pages. */
export function HomeHeader(props: ComponentProps<'header'>) {
  const { navItems, slots } = useHomeLayout();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const links = textLinks(navItems);
  const icons = iconLinks(navItems);

  // Close when the page changes or Escape is pressed.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      id="nd-nav"
      {...props}
      className={cn('sticky top-0 z-40 border-b border-line bg-background/80 backdrop-blur-lg', props.className)}
    >
      <div className="mx-auto flex h-14 max-w-(--fd-layout-width) items-center gap-2 px-4">
        {slots.navTitle ? <slots.navTitle className="inline-flex items-center" /> : null}
        <nav aria-label="Site" className="ms-4 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.url}
              href={l.url}
              aria-current={pathname === l.url || pathname.startsWith(`${l.url}/`) ? 'page' : undefined}
              className="rounded-lg px-2.5 py-1.5 text-sm text-muted transition-colors hover:text-fg aria-[current=page]:text-fg"
            >
              {l.text}
            </Link>
          ))}
        </nav>
        <div className="flex-1" />
        <div className="hidden items-center gap-1.5 md:flex">
          {slots.searchTrigger ? <slots.searchTrigger.full hideIfDisabled className="w-56 rounded-full ps-2.5" /> : null}
          {slots.themeSwitch ? <slots.themeSwitch /> : null}
          {icons.map((i) => (
            <a key={i.url} href={i.url} aria-label={i.label} className={iconButton} {...(i.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {i.icon}
            </a>
          ))}
        </div>
        <div className="-me-1.5 flex items-center md:hidden">
          {slots.searchTrigger ? <slots.searchTrigger.sm hideIfDisabled className="p-2" /> : null}
          <button
            type="button"
            className={iconButton}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div key="menu" id={menuId} {...collapse} className="overflow-hidden md:hidden">
            <nav aria-label="Site" className="flex flex-col gap-1 px-4 pt-1 pb-4">
              {links.map((l) => (
                <Link
                  key={l.url}
                  href={l.url}
                  onClick={() => setOpen(false)}
                  className="rounded-[10px] px-3 py-2.5 text-[15px] text-fg transition-colors hover:bg-hover"
                >
                  {l.text}
                </Link>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-line pt-3">
                {icons.map((i) => (
                  <a key={i.url} href={i.url} aria-label={i.label} className={iconButton} {...(i.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {i.icon}
                  </a>
                ))}
                <div className="flex-1" />
                {slots.themeSwitch ? <slots.themeSwitch /> : null}
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

/** The docs' bar on phones and tablets: the hamburger opens the docs sidebar. */
export function DocsHeader(props: ComponentProps<'header'>) {
  const {
    isNavTransparent,
    slots,
    props: { nav },
  } = useDocsLayout();
  if (nav?.component) return nav.component;
  return (
    <header
      id="nd-subnav"
      data-transparent={isNavTransparent}
      {...props}
      className={cn(
        '[grid-area:header] sticky top-(--fd-docs-row-1) z-30 flex h-(--fd-header-height) items-center border-b ps-4 pe-2.5 backdrop-blur-sm transition-colors md:hidden max-md:layout:[--fd-header-height:--spacing(14)] data-[transparent=false]:bg-fd-background/80',
        props.className,
      )}
    >
      {slots.navTitle ? <slots.navTitle className="inline-flex items-center" /> : null}
      <div className="flex-1">{nav?.children}</div>
      {slots.searchTrigger ? <slots.searchTrigger.sm hideIfDisabled className="p-2" /> : null}
      {slots.sidebar ? (
        <slots.sidebar.trigger className={iconButton} aria-label="Open menu">
          <Menu />
        </slots.sidebar.trigger>
      ) : null}
    </header>
  );
}
