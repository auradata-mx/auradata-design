import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { ImageZoom } from '@/components/ui/image-zoom'
import { Kbd } from '@/components/ui/kbd'
import { Step, Steps } from '@/components/ui/steps'
import panel from '../assets/demo/periodo.jpg'

const meta = {
  title: 'AuraData/Steps',
  component: Steps,
} satisfies Meta<typeof Steps>

export default meta
type Story = StoryObj<typeof meta>

/** Instructions: the number stands out and what belongs to a step stays under it. */
export const Default: Story = {
  tags: ['mobile'],
  render: (args) => (
    <Steps className="max-w-2xl" {...args}>
      <Step title="Abre el filtro de periodo">
        <p>Está arriba de los indicadores y dice qué fechas ves: «1 nov 2026 – 21 nov 2026».</p>
      </Step>
      <Step title="Elige «Este año»">
        <p>
          También puedes marcar dos días en el calendario. Con el teclado, muévete con las flechas y elige con <Kbd>Enter</Kbd>.
        </p>
        <ImageZoom src={panel} alt="El filtro de periodo abierto en «Este mes»" className="w-48" />
      </Step>
      <Step title="Cierra el filtro">
        <p>Los indicadores, las gráficas y la tabla ya muestran el periodo nuevo.</p>
      </Step>
    </Steps>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    // The number is a drawing, and the text of the step never starts under it.
    const [first, second] = within(list).getAllByRole('listitem')
    await expect(getComputedStyle(first, '::before').content).toContain('counter(step)')
    await expect(second.querySelector('[data-slot="step-content"]')!.getBoundingClientRect().left).toBeGreaterThan(
      second.getBoundingClientRect().left + 28,
    )
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth)
  },
}

/** Titles alone, going on from another list (`start`), as headings of the page (`titleAs`). */
export const Continued: Story = {
  render: () => (
    <Steps start={4} className="max-w-2xl">
      <Step titleAs="h3" title="Comparte el informe" />
      <Step titleAs="h3" title="Avisa a tu equipo" />
    </Steps>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list')).toHaveAttribute('start', '4')
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(2)
  },
}
