'use client';
import { DatabaseIcon, Share2Icon } from 'lucide-react';
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';

const guides = [
  { title: 'Compartir un informe con mi equipo', line: 'Por correo o con un enlace de solo lectura.', icon: Share2Icon },
  { title: 'Conectar una base de datos', line: 'PostgreSQL, MySQL o BigQuery.', icon: DatabaseIcon },
];

export default function ItemGuide() {
  return (
    <div className="@container w-full">
      <ul className="grid gap-3 @xl:grid-cols-2">
        {guides.map(({ title, line, icon: Icon }) => (
          <li key={title} className="flex">
            <Item variant="muted" className="items-start gap-4 rounded-xl p-5" render={<a href="#guia" />}>
              <ItemMedia>
                <Icon aria-hidden className="size-5 text-primary" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="line-clamp-none text-base">{title}</ItemTitle>
                <ItemDescription className="line-clamp-none">{line}</ItemDescription>
              </ItemContent>
            </Item>
          </li>
        ))}
      </ul>
    </div>
  );
}
