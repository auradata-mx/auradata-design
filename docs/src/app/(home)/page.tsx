import Link from 'next/link';
import { ArrowRightIcon, BookOpenIcon, BotIcon, ChartColumnIcon, RocketIcon } from 'lucide-react';
// The real registry modules, not copies: the docs render exactly what `npx shadcn add` installs.
import { DocsHome, type DocsHomeTask } from '@/components/blocks/docs-home';
import { HomeShowcase } from '@docs/components/home-showcase';
import { InstallCommand } from '@docs/components/install-command';
import { PreviewCard } from '@docs/components/preview-card';
import { SearchButton } from '@docs/components/search-button';
import { registryUrl } from '@docs/lib/shared';

const tasks: DocsHomeTask[] = [
  { title: 'Empezar una app', href: '/docs/installation/', description: 'La marca y los primeros componentes, con dos comandos.', icon: RocketIcon },
  { title: 'Elegir una gráfica', href: '/docs/charts/', description: 'Por la pregunta que quieres responder.', icon: ChartColumnIcon },
  { title: 'Vestir un sitio de documentación', href: '/docs/guides/docusaurus/', description: 'Los colores y la tipografía de AuraData en Docusaurus.', icon: BookOpenIcon },
  { title: 'Darle AuraData a mi agente de IA', href: '/docs/ia/', description: 'El registro, el servidor MCP y la skill con las reglas.', icon: BotIcon },
];

const pieces = [
  { name: 'data-table', title: 'Data table', description: 'Ordena, filtra y exporta miles de filas.' },
  { name: 'date-picker', title: 'Date picker', description: 'Un día, o un día y su hora, en español.' },
  { name: 'heatmap', title: 'Heatmap', description: 'Patrones en dos dimensiones, de un vistazo.' },
  { name: 'filter', title: 'Filter', description: 'Valores, rangos y periodos con el mismo control.' },
  { name: 'file-dropzone', title: 'File dropzone', description: 'Arrastra archivos y mira cómo va cada uno.' },
  { name: 'command', title: 'Command', description: 'La búsqueda de toda la app, con ⌘K.' },
];

export default function HomePage() {
  return (
    <DocsHome
      title={
        <>
          Claramente imaginado.{' '}
          <span className="bg-(image:--aura-gradient-brand) bg-clip-text text-transparent">Precisamente construido.</span>
        </>
      }
      description="El sistema de diseño de AuraData: la marca, los tokens y los componentes de React con los que se construyen sus productos."
      search={<SearchButton label="Busca un componente o una guía" />}
      start={{ label: 'Instala la marca en tu app', href: '/docs/installation/' }}
      preview={<HomeShowcase />}
      tasks={tasks}
      linkComponent={Link}
    >
      <section aria-labelledby="pieces" className="grid gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="pieces" className="text-2xl font-semibold tracking-tight @3xl:text-3xl">
            Piezas listas para tu código
          </h2>
          <Link href="/docs/components/" className="inline-flex items-center gap-1 font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-current">
            Ver todos los componentes
            <ArrowRightIcon aria-hidden className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-x-5 gap-y-8 @lg:grid-cols-2 @4xl:grid-cols-3">
          {pieces.map((piece) => (
            <li key={piece.name} className="min-w-0">
              <PreviewCard {...piece} href={`/docs/components/${piece.name}/`} />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="install" className="grid gap-4 rounded-2xl bg-muted p-6 *:min-w-0 @3xl:p-10">
        <h2 id="install" className="text-2xl font-semibold tracking-tight">
          La marca, en un comando
        </h2>
        <p className="max-w-[70ch] text-muted-foreground">
          Agrega los colores, la tipografía y el foco de AuraData a una app con shadcn. Lo que instalas queda en tu código.
        </p>
        <InstallCommand command={`npx shadcn add ${registryUrl}/auradata-theme.json`} />
      </section>
    </DocsHome>
  );
}
