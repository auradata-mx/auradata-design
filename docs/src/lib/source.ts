import { llms, loader } from 'fumadocs-core/source';
import { agentMarkdown, listItem } from './agent-markdown.mjs';
import { charts } from './charts';
import { sections } from './sections';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // Files that start with `_` are notes for authors (components/_template.md), not pages.
    files: ['**/*.{md,mdx}', '!**/_*'],
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [],
});

const LAYERS = ['base', 'auradata', 'charts', 'effects'] as const;

/** The component pages with their layer, from their own files: a new page is in the catalog without listing it. */
export function componentPages() {
  return source
    .getPages()
    .flatMap((page) => {
      const layer = LAYERS.find((name) => page.path.startsWith(`components/(${name})/`));
      if (!layer) return [];
      return [{ layer, name: page.slugs.at(-1)!, title: page.data.title!, description: page.data.description ?? '', href: `${page.url}/` }];
    })
    .toSorted((a, b) => a.title.localeCompare(b.title, 'es'));
}

/** `/llms.txt`, `/llms-full.txt` and `/docs/<page>.md`: the docs as Markdown, for AI agents that build with AuraData. */
export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${agentMarkdown(await page.data.getText('processed'), {
  SectionGuides: sections.map(listItem).join('\n'),
  ChartGuides: charts.map(listItem).join('\n'),
  ComponentCatalog: componentPages().map(listItem).join('\n'),
})}`,
});
