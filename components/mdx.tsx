import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import { AppPicture } from './app-picture';
import { Coming, ComingBadge } from './coming';
import { DownloadButton } from './download/download-button';
import { HowItFits } from './how-it-fits';
import type { ReactNode } from 'react';

/**
 * The technical side of a page, folded away so everyone else can skip it.
 * Every guide explains things in plain words first; this is where the
 * details go for people who want them. See AGENTS.md › Writing the docs.
 */
function UnderTheHood({ title = 'Under the hood', children }: { title?: string; children: ReactNode }) {
  return (
    <Accordions className="my-6">
      <Accordion title={title}>{children}</Accordion>
    </Accordions>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    UnderTheHood,
    AppPicture,
    Coming,
    ComingBadge,
    HowItFits,
    DownloadButton,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
