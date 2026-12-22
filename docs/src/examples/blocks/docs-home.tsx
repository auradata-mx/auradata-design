'use client';

import { ChartColumnIcon, DatabaseIcon, FileTextIcon, Share2Icon } from 'lucide-react';
import { DocsHome, type DocsHomeTask } from '@/components/blocks/docs-home';
import { CommandSearch } from '@/components/ui/command';

const tasks: DocsHomeTask[] = [
  { title: 'Crear mi primer informe', description: 'De tus datos a una página que se entiende.', href: '#crear', icon: ChartColumnIcon },
  { title: 'Compartirlo con mi equipo', description: 'Por correo o con un enlace de solo lectura.', href: '#compartir', icon: Share2Icon },
  { title: 'Conectar una base de datos', description: 'PostgreSQL, MySQL o BigQuery.', href: '#conectar', icon: DatabaseIcon },
  { title: 'Entregarlo en PDF', description: 'Una vez, o cada lunes en tu correo.', href: '#pdf', icon: FileTextIcon },
];

export default function DocsHomeExample() {
  return (
    <DocsHome
      title="Tus datos, claros"
      description="Aprende a crear informes, a compartirlos con tu equipo y a preguntarle a tus datos."
      search={
        <CommandSearch
          className="h-12 max-w-none rounded-xl px-4 text-base"
          placeholder="Busca una guía"
          groups={[{ heading: 'Guías', items: tasks.map(({ title, href }) => ({ id: href, label: title })) }]}
        >
          ¿Qué buscas?
        </CommandSearch>
      }
      start={{ label: 'Empieza por el inicio rápido', href: '#inicio' }}
      preview={
        <img
          src="/demo/tablero.jpg"
          width={1920}
          height={1080}
          alt="Un informe de ventas con sus indicadores y gráficas"
          className="block h-auto w-full"
        />
      }
      tasks={tasks}
      tutorials={[
        {
          src: '/demo/periodo.mp4',
          poster: '/demo/tablero.jpg',
          captions: '/demo/periodo.es.vtt',
          title: 'Cambia el periodo de un informe',
          description: 'Compara cada mes con el del año anterior.',
          duration: '0:08',
        },
      ]}
    />
  );
}
