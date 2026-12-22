import { componentPages } from '@docs/lib/source';
import { CatalogFilter } from './component-catalog-filter';

/** Every component page, by layer. */
export function ComponentCatalog() {
  return <CatalogFilter entries={componentPages()} />;
}
