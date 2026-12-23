'use client';

import { useEffect, useState } from 'react';
import { SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { matches } from '@docs/lib/match.mjs';
import { PreviewCard } from './preview-card';

export type CatalogEntry = { layer: string; name: string; title: string; description: string; href: string };

/** The ids are the addresses other pages link to (`/docs/components/#efectos`). */
const LAYERS = [
  { layer: 'base', id: 'base', title: 'Base', line: 'Los de shadcn sobre Base UI, con los estados, el contraste y los textos de AuraData.' },
  { layer: 'auradata', id: 'auradata', title: 'AuraData', line: 'Lo que shadcn no tiene: la tabla de datos, los filtros, los formularios avanzados y la documentación.' },
  { layer: 'charts', id: 'gráficas', title: 'Gráficas', line: 'Las gráficas de la marca. Para elegir una por lo que quieres mostrar, entra a la sección Gráficas.' },
  { layer: 'effects', id: 'efectos', title: 'Efectos', line: 'Movimiento y decoración para páginas de marketing. Todos respetan el movimiento reducido.' },
];

/** The index of the components: it filters while you type, and keeps what you typed in the address, so going back finds it. */
export function CatalogFilter({ entries }: { entries: CatalogEntry[] }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
  }, []);

  const search = (next: string) => {
    setQuery(next);
    const url = new URL(window.location.href);
    if (next.trim()) url.searchParams.set('q', next);
    else url.searchParams.delete('q');
    window.history.replaceState(window.history.state, '', url);
  };

  // The group too: «gráfica» finds the seven charts, whatever each one calls itself.
  const groups = new Map(LAYERS.map(({ layer, title }) => [layer, title]));
  const found = entries.filter(({ layer, name, title, description }) => matches(query, `${title} ${name} ${description} ${groups.get(layer)}`));

  return (
    <div className="not-prose @container grid gap-12">
      <div className="grid gap-2">
        <InputGroup className="h-11 max-w-md">
          <InputGroupInput
            type="search"
            value={query}
            onChange={(event) => search(event.target.value)}
            placeholder="Filtra por nombre o por lo que hace"
            aria-label="Filtrar componentes"
          />
          <InputGroupAddon>
            <SearchIcon aria-hidden />
          </InputGroupAddon>
        </InputGroup>
        <p role="status" className="text-sm text-muted-foreground tabular-nums">
          {found.length === 1 ? '1 componente' : `${found.length} componentes`}
        </p>
      </div>
      {found.length === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Ningún componente coincide con «{query.trim()}»</EmptyTitle>
            <EmptyDescription>Prueba con lo que hace, como «fecha» o «archivo».</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => search('')}>
              Ver todos
            </Button>
          </EmptyContent>
        </Empty>
      )}
      {LAYERS.map(({ layer, id, title, line }) => {
        const group = found.filter((entry) => entry.layer === layer);
        if (group.length === 0) return null;
        return (
          <section key={layer} aria-labelledby={id} className="grid gap-6">
            <div className="grid gap-1">
              <h2 id={id} className="scroll-mt-24 text-2xl font-semibold tracking-tight">
                {title}
              </h2>
              <p className="max-w-[70ch] text-muted-foreground">{line}</p>
            </div>
            <ul className="grid gap-x-5 gap-y-8 @lg:grid-cols-2 @4xl:grid-cols-3">
              {group.map((entry) => (
                <li key={entry.name} className="min-w-0">
                  <PreviewCard {...entry} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
