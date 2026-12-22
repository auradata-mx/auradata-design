import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { ComponentPropsWithoutRef } from 'react';
import type { MDXComponents } from 'mdx/types';
import { storybookUrl } from '@docs/lib/shared';
import { ChartGuides } from '@docs/components/chart-guides';
import { ComponentCatalog } from '@docs/components/component-catalog';
import { Guide, Guides, SectionGuides } from '@docs/components/guides';
import { ComponentInstall, ComponentPreview, ComponentProps, StorybookLink } from '@docs/components/component-docs';

/**
 * Markdown links: Storybook (served beside the site under /storybook/) and files (/llms.txt) are not Next.js routes,
 * so they are a plain `<a>` the browser loads, never prefetched; every other link keeps the Fumadocs link.
 */
export function MdxLink(props: ComponentPropsWithoutRef<'a'>) {
  if (props.href?.startsWith(storybookUrl) || /^\/[^?#]*\.(txt|md|xml|json)$/.test(props.href ?? '')) return <a {...props} />;
  const DefaultLink = defaultMdxComponents.a;
  return <DefaultLink {...props} />;
}

/**
 * The components every MDX page can use without importing them: the Fumadocs defaults (Callout, Card, Cards,
 * code blocks with copy, headings with anchors), Steps and Tabs, and the component page kit (component-docs.tsx).
 */
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    a: MdxLink,
    Step,
    Steps,
    Tab,
    Tabs,
    ComponentInstall,
    ComponentPreview,
    ComponentProps,
    StorybookLink,
    // Registered, not imported by the page: the search index and the Markdown for agents write their name, and an imported one is minified.
    ChartGuides,
    ComponentCatalog,
    Guide,
    Guides,
    SectionGuides,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
