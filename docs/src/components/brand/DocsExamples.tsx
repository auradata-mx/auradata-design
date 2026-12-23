'use client';

/** The live examples of the «Documentación» guide. What is wrong on purpose is drawn, never a working control. */
import { ChevronDownIcon, DatabaseIcon, InfoIcon, SearchIcon, Share2Icon } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Step, Steps } from '@/components/ui/steps';
import { VideoCard } from '@/components/ui/video-card';
import { ImageZoom } from '@/components/ui/image-zoom';
import { Do, DoDont, Dont } from './DoDont';

const guides = [
  { title: 'Compartir un tablero con mi equipo', line: 'Por correo o con un enlace.', icon: Share2Icon },
  { title: 'Conectar mis datos', line: 'Una base de datos o un archivo.', icon: DatabaseIcon },
];

export function EntryExample() {
  return (
    <DoDont>
      <Do>
        <div className="grid gap-2">
          {guides.map(({ title, line, icon: Icon }) => (
            <Item key={title} className="gap-3 bg-background p-4">
              <ItemMedia>
                <Icon aria-hidden className="size-5 text-primary" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="line-clamp-none">{title}</ItemTitle>
                <ItemDescription>{line}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </div>
      </Do>
      <Dont>
        <div className="grid text-sm [&>p]:border-b [&>p]:py-2.5">
          <p className="font-medium">Sección</p>
          <p>Módulo de tableros</p>
          <p>Módulo de permisos</p>
          <p>Módulo de conexiones</p>
          <p>Configuración avanzada</p>
        </div>
      </Dont>
    </DoDont>
  );
}

export function OpeningExample() {
  return (
    <DoDont>
      <Do>
        <div className="grid gap-2">
          <p className="text-lg font-semibold">Compartir un tablero</p>
          <p className="text-pretty text-muted-foreground">Dale acceso a tu equipo en un minuto y decide quién puede editar y quién solo ver.</p>
        </div>
      </Do>
      <Dont>
        <div className="grid gap-2">
          <p className="text-lg font-semibold">Módulo de compartición</p>
          <p className="text-pretty text-muted-foreground">En esta sección se describen las funcionalidades disponibles del módulo de compartición de contenidos.</p>
        </div>
      </Dont>
    </DoDont>
  );
}

export function TableExample() {
  return (
    <DoDont>
      <Do>
        <table className="w-full text-sm [&_td]:py-2 [&_th]:pb-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-b">
          <thead>
            <tr>
              <th scope="col">Rol</th>
              <th scope="col">Ve</th>
              <th scope="col">Edita</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lector</td>
              <td>Sí</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Editor</td>
              <td>Sí</td>
              <td>Sí</td>
            </tr>
          </tbody>
        </table>
      </Do>
      <Dont>
        <div className="grid grid-cols-[auto_1fr] border-t border-l border-foreground/20 text-sm [&>span]:border-r [&>span]:border-b [&>span]:border-foreground/20 [&>span]:p-2">
          <span className="font-medium">Botón</span>
          <span className="font-medium">Descripción</span>
          <span>Guardar</span>
          <span>Guarda los cambios</span>
          <span>Cerrar</span>
          <span>Cierra la ventana</span>
        </div>
      </Dont>
    </DoDont>
  );
}

export function StepsExample() {
  return (
    <DoDont>
      <Do>
        <Steps>
          <Step title="Abre el tablero y elige «Compartir»" />
          <Step title="Escribe el correo de cada persona">
            <p>Sepáralos con una coma.</p>
          </Step>
          <Step title="Elige «Enviar»" />
        </Steps>
      </Do>
      <Dont>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Para compartir, primero hay que abrir el tablero y después dar clic en «Compartir», donde se deberán escribir los
          correos de las personas separados por comas y finalmente presionar «Enviar» para que les llegue el acceso.
        </p>
      </Dont>
    </DoDont>
  );
}

export function NoteExample() {
  return (
    <DoDont>
      <Do>
        <div className="flex gap-3 rounded-xl bg-info-50 p-4 text-sm">
          <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-info-700" />
          <p className="text-pretty">
            Quien reciba el enlace necesita una cuenta. Si no la tiene,{' '}
            <span className="underline decoration-foreground/40 underline-offset-4">invítalo primero</span>.
          </p>
        </div>
      </Do>
      <Dont>
        <div className="border border-l-4 border-info-300 border-l-info-600 p-4 text-sm">
          <p className="font-bold tracking-wide uppercase">Nota importante</p>
          <p className="mt-1">
            Quien reciba el enlace necesita una cuenta. Si no la tiene, <span className="text-info-700">invítalo primero</span>.
          </p>
        </div>
      </Dont>
    </DoDont>
  );
}

export function FoldedExample() {
  return (
    <div className="not-prose my-6 max-w-xl">
      <Collapsible className="rounded-xl bg-muted">
        <CollapsibleTrigger className="group/folded flex w-full items-center justify-between gap-3 rounded-xl p-4 text-left text-sm font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          Si tu empresa usa un proxy
          <ChevronDownIcon aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-data-panel-open/folded:rotate-180 motion-reduce:transition-none" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="px-4 pb-4 text-sm text-muted-foreground">Pide a tu administrador que permita el dominio de la app en el puerto 443.</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export function PictureExample() {
  return (
    <div className="not-prose @container my-6 rounded-2xl bg-muted p-5">
      <div className="grid items-start gap-6 @lg:grid-cols-[1fr_auto]">
        <div className="grid gap-2">
          <p className="font-medium">El filtro de periodo</p>
          <p className="max-w-[70ch] text-sm leading-relaxed text-muted-foreground">
            Arriba están los periodos que más se usan. Debajo, el calendario, para marcar cualquier rango con dos clics. Abre la
            imagen para verla en grande.
          </p>
        </div>
        <ImageZoom src="/demo/periodo.jpg" width={552} height={928} alt="El filtro de periodo, con sus atajos y el calendario" className="w-44" />
      </div>
    </div>
  );
}

export function VideoExample() {
  return (
    <VideoCard
      className="not-prose my-6 max-w-md"
      src="/demo/periodo.mp4"
      poster="/demo/tablero.jpg"
      captions="/demo/periodo.es.vtt"
      title="Cambia el periodo de un informe"
      description="Ocho segundos, una sola tarea."
      duration="0:08"
    />
  );
}

export function SearchExample() {
  return (
    <DoDont>
      <Do>
        <SearchResults
          results={[
            { page: 'Compartir un tablero', line: 'Elige quién puede ', match: 'editar', kind: 'Guía' },
            { page: 'Roles', line: 'El rol Editor puede ', match: 'editar', kind: 'Referencia' },
          ]}
        />
      </Do>
      <Dont>
        <SearchResults
          results={[
            { page: 'Roles', line: '…editar un tablero…', kind: 'Referencia' },
            { page: 'Roles', line: '…editar un gráfico…', kind: 'Referencia' },
            { page: 'Roles', line: '…editar una conexión…', kind: 'Referencia' },
          ]}
        />
      </Dont>
    </DoDont>
  );
}

function SearchResults({ results }: { results: { page: string; line: string; match?: string; kind: string }[] }) {
  return (
    <div className="grid gap-1 rounded-xl bg-background p-2 text-sm">
      <p className="flex items-center gap-2 border-b px-2 pb-2 text-muted-foreground">
        <SearchIcon aria-hidden className="size-4" />
        editar
      </p>
      {results.map(({ page, line, match, kind }, index) => (
        <div key={index} className="flex items-baseline justify-between gap-3 px-2 py-1.5">
          <p className="min-w-0">
            <span className="block font-medium">{page}</span>
            <span className="text-muted-foreground">
              {line}
              {match && <mark className="rounded-sm bg-info-100 px-0.5 text-info-800">{match}</mark>}
            </span>
          </p>
          <span className="shrink-0 text-xs text-muted-foreground">{kind}</span>
        </div>
      ))}
    </div>
  );
}
