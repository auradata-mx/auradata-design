import type { ReactNode } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { sections } from '@docs/lib/sections';

/** The first page of a section presents its pages: an icon, a title and one line each. Its columns follow its own width. */
export function Guides({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose @container my-8">
      <ul className="grid gap-3 @xl:grid-cols-2">{children}</ul>
    </div>
  );
}

export function Guide({ title, href, icon: Icon, children }: { title: string; href: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex">
      <Item variant="muted" className="items-start gap-4 rounded-xl p-5" render={<Link href={href} />}>
        <ItemMedia>
          <Icon aria-hidden className="size-5 text-primary" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle className="line-clamp-none text-base">{title}</ItemTitle>
          <ItemDescription className="line-clamp-none">{children}</ItemDescription>
        </ItemContent>
      </Item>
    </li>
  );
}

/** Every section of the site, for its first page. */
export function SectionGuides() {
  return (
    <Guides>
      {sections.map(({ title, href, description, icon }) => (
        <Guide key={href} title={title} href={href} icon={icon}>
          {description}
        </Guide>
      ))}
    </Guides>
  );
}
