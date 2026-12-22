'use client';
import { SearchIcon } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { Kbd, KbdGroup } from '@/components/ui/kbd';

/** Opens the search of the docs from the page itself, as the field a reader expects there. */
export function SearchButton({ label = 'Buscar en la documentación' }: { label?: string }) {
  const { setOpenSearch } = useSearchContext();
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="flex h-12 w-full max-w-xl items-center gap-3 rounded-xl border bg-card px-4 text-left text-muted-foreground shadow-(--elevation-control) transition-colors hover:bg-accent hover:text-foreground"
    >
      <SearchIcon aria-hidden className="size-5 shrink-0" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <KbdGroup aria-hidden className="max-sm:hidden">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </button>
  );
}
