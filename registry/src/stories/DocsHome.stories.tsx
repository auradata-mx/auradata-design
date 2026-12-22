import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColumnIcon, DatabaseIcon, FileTextIcon, Share2Icon } from 'lucide-react'
import { expect } from 'storybook/test'

import { DocsHome } from '@/components/blocks/docs-home'
import { CommandSearch } from '@/components/ui/command'
import cover from '../assets/demo/tablero.jpg'
import video from '../assets/demo/periodo.mp4'
import captions from '../assets/demo/periodo.es.vtt?url'

const TASKS = [
  { title: 'Crear mi primer informe', description: 'De tus datos a una página que se entiende.', href: '#crear', icon: ChartColumnIcon },
  { title: 'Compartirlo con mi equipo', description: 'Por correo o con un enlace de solo lectura.', href: '#compartir', icon: Share2Icon },
  { title: 'Conectar una base de datos', description: 'PostgreSQL, MySQL o BigQuery.', href: '#conectar', icon: DatabaseIcon },
  { title: 'Entregarlo en PDF', description: 'Una vez, o cada lunes en tu correo.', href: '#pdf', icon: FileTextIcon },
]

const meta = {
  title: 'Blocks/Docs home',
  component: DocsHome,
  parameters: { themeFrame: { padded: false } },
  args: {
    title: 'Tus datos, claros',
    description: 'Aprende a crear informes, a compartirlos con tu equipo y a preguntarle a tus datos.',
    search: (
      <CommandSearch
        className="h-12 max-w-none rounded-xl px-4 text-base"
        placeholder="Busca una guía"
        groups={[{ heading: 'Guías', items: TASKS.map(({ title, href }) => ({ id: href, label: title })) }]}
      >
        ¿Qué buscas?
      </CommandSearch>
    ),
    start: { label: 'Empieza por el inicio rápido', href: '#inicio' },
    preview: <img src={cover} width={1920} height={1080} alt="Un informe de ventas con sus indicadores y gráficas" className="block h-auto w-full" />,
    tasks: TASKS,
    tutorials: [
      {
        src: video,
        poster: cover,
        captions,
        title: 'Cambia el periodo de un informe',
        description: 'Compara cada mes con el del año anterior.',
        duration: '0:08',
      },
    ],
  },
} satisfies Meta<typeof DocsHome>

export default meta
type Story = StoryObj<typeof meta>

/** The whole home: search, first step, product, guides by task and tutorials. */
export const Default: Story = {
  tags: ['mobile'],
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    await expect(canvas.getByRole('link', { name: 'Empieza por el inicio rápido' })).toHaveAttribute('href', '#inicio')
    await expect(canvas.getByRole('link', { name: /Compartirlo con mi equipo/ })).toHaveAttribute('href', '#compartir')
    const home = canvasElement.querySelector('[data-slot="docs-home"]')!
    await expect(home.scrollWidth).toBeLessThanOrEqual(home.clientWidth)
  },
}

/** Without tutorials nor a picture of the product: only what there is. */
export const Minimal: Story = {
  args: { preview: undefined, tutorials: undefined, start: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('heading', { name: 'Míralo en menos de un minuto' })).toBeNull()
  },
}
