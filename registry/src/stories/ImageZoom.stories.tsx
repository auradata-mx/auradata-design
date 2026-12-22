import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

import { ImageZoom } from '@/components/ui/image-zoom'
import dashboard from '../assets/demo/tablero.jpg'
import panel from '../assets/demo/periodo.jpg'

const meta = {
  title: 'AuraData/Image zoom',
  component: ImageZoom,
  args: { src: dashboard, alt: 'Ventas del mes, con sus indicadores y la tendencia contra el año anterior', width: 1920, height: 1080 },
  decorators: [(Story) => <div className="max-w-2xl"><Story /></div>],
} satisfies Meta<typeof ImageZoom>

export default meta
type Story = StoryObj<typeof meta>

/** The picture opens with a click or Enter; Esc closes it and the focus comes back. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: /^Ampliar imagen: Ventas del mes/ })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const dialog = await screen.findByRole('dialog', { name: /Ventas del mes/ })
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    // The picture fits the screen whole.
    const picture = within(dialog).getByRole('img')
    await waitFor(() => expect(picture.getBoundingClientRect().height).toBeGreaterThan(100))
    await expect(dialog.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight)
    await expect(dialog.getBoundingClientRect().right).toBeLessThanOrEqual(window.innerWidth)
    // It takes the screen it has, not half of it.
    await expect(dialog.getBoundingClientRect().width).toBeGreaterThan(Math.min(window.innerWidth * 0.75, 900) - 1)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}

/** Open, at the size of the screen; «Ver a tamaño real» shows only when the file is larger, and then it scrolls. */
export const ActualSize: Story = {
  tags: ['mobile'],
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Ampliar imagen/ }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(await within(dialog).findByRole('button', { name: 'Ver a tamaño real' }))
    const region = within(dialog).getByRole('region', { name: 'Imagen a tamaño real' })
    await expect(region.scrollWidth).toBeGreaterThan(region.clientWidth)
    await userEvent.click(within(dialog).getByRole('button', { name: 'Ajustar a la pantalla' }))
    await waitFor(() => expect(within(dialog).queryByRole('region')).toBeNull())
  },
}

/** A click outside the picture closes it; a small picture offers no real size. */
export const Small: Story = {
  args: { src: panel, alt: 'El filtro de periodo', width: undefined, height: undefined, className: 'w-40' },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ampliar imagen: El filtro de periodo' }))
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(within(dialog).getByRole('img')).toHaveProperty('complete', true))
    const overlay = document.querySelector<HTMLElement>('[data-slot="dialog-overlay"]')!
    await userEvent.pointer([{ target: overlay, coords: { clientX: 4, clientY: 4 }, keys: '[MouseLeft]' }])
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}
