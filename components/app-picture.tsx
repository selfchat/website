import { cn } from '@selfchat/ui/cn';

/** Every picture is the app's window at 1440 × 900, taken at 1.5 times the size. */
const SIZE = { width: 2160, height: 1350 };
const THEMES = ['dark', 'light'] as const;
const shown = { dark: 'hidden dark:block', light: 'block dark:hidden' };

/**
 * The app's window in the reader's theme, for the home page. Pictures are
 * in public/app, taken from the app's sample data (see AGENTS.md ›
 * Pictures of the app). Both load lazily, so only the one that shows is
 * downloaded. On a phone a whole window is too small to read, so it's cut
 * to the part that matters: `cut` is how far in from the left that starts.
 */
export function AppWindow({ name, alt, cut = 'start', className }: { name: string; alt: string; cut?: 'start' | 'middle'; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-line bg-ground', className)}>
      {THEMES.map((theme) => (
        // eslint-disable-next-line @next/next/no-img-element -- a static site: nothing resizes pictures on the way.
        <img
          key={theme}
          src={`/app/${name}-${theme}.webp`}
          alt={alt}
          {...SIZE}
          loading="lazy"
          decoding="async"
          className={cn('h-auto w-[190%] max-w-none sm:ms-0 sm:w-full', cut === 'middle' && '-ms-[42%]', shown[theme])}
        />
      ))}
    </div>
  );
}

/** A picture of the app in a guide. Click it to see it at full size. */
export function AppPicture({ name, alt, caption, oneLook }: { name: string; alt: string; caption?: string; oneLook?: boolean }) {
  return (
    <figure className="not-prose my-6">
      {/* A picture over a game (<name>.webp, 1920 × 1080) is the same in both themes. */}
      {oneLook ? (
        <a href={`/app/${name}.webp`} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element -- as above. */}
          <img src={`/app/${name}.webp`} alt={alt} width={1920} height={1080} loading="lazy" decoding="async" className="h-auto w-full rounded-xl border border-line" />
        </a>
      ) : null}
      {(oneLook ? [] : THEMES).map((theme) => (
        <a key={theme} href={`/app/${name}-${theme}.webp`} target="_blank" rel="noreferrer" className={shown[theme]}>
          {/* eslint-disable-next-line @next/next/no-img-element -- as above. */}
          <img src={`/app/${name}-${theme}.webp`} alt={alt} {...SIZE} loading="lazy" decoding="async" className="h-auto w-full rounded-xl border border-line" />
        </a>
      ))}
      {caption ? <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
