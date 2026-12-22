import { source } from '@docs/lib/source';
import { CatalogFilter, type CatalogEntry } from './component-catalog-filter';

const LAYERS = ['base', 'auradata', 'charts', 'effects'] as const;

/** The component pages by layer, from their own files: a new page is in the catalog without listing it here. */
export function ComponentCatalog() {
  const entries: CatalogEntry[] = source.getPages().flatMap((page) => {
    const layer = LAYERS.find((name) => page.path.startsWith(`components/(${name})/`));
    if (!layer) return [];
    return [{ layer, name: page.slugs.at(-1)!, title: page.data.title!, description: page.data.description ?? '', href: `${page.url}/` }];
  });
  return <CatalogFilter entries={entries.toSorted((a, b) => a.title.localeCompare(b.title, 'es'))} />;
}
