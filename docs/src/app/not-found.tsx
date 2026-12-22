import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { SearchButton } from '@docs/components/search-button';
import { baseOptions } from '@docs/lib/layout.shared';
import { sections } from '@docs/lib/sections';

export const metadata: Metadata = { title: 'No encontramos esta página' };

/** out/404.html: nginx answers with it for every address that does not exist. */
export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()} searchToggle={{ enabled: false }}>
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-10 px-6 py-16 md:py-24">
        <div className="grid gap-4">
          <p className="font-mono text-sm text-muted-foreground">Error 404</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance">No encontramos esta página</h1>
          <p className="max-w-140 text-lg text-pretty text-muted-foreground">
            Puede que el enlace esté mal escrito o que la página ya no exista. Búscala por su nombre o entra por una
            sección.
          </p>
          <div className="mt-2">
            <SearchButton />
          </div>
        </div>
        <nav aria-label="Secciones">
          <ul className="grid gap-2 sm:grid-cols-2">
            {sections.map(({ title, href, description, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="flex h-full gap-4 rounded-xl p-4 transition-colors hover:bg-accent">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="grid gap-1">
                    <span className="font-medium">{title}</span>
                    <span className="text-sm text-muted-foreground">{description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </HomeLayout>
  );
}
