import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'

import { VideoCard } from '@/components/ui/video-card'
import cover from '../assets/demo/tablero.jpg'
import video from '../assets/demo/periodo.mp4'
import captions from '../assets/demo/periodo.es.vtt?url'

const meta = {
  title: 'AuraData/Video card',
  component: VideoCard,
  args: {
    src: video,
    poster: cover,
    captions,
    title: 'Cambia el periodo de un informe',
    description: 'Elige otras fechas y compara cada mes con el del año anterior.',
    duration: '0:08',
  },
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
} satisfies Meta<typeof VideoCard>

export default meta
type Story = StoryObj<typeof meta>

/** At rest: the cover, and nothing of the video has loaded. */
export const Default: Story = {
  tags: ['mobile'],
  play: async ({ canvas, canvasElement }) => {
    const node = canvasElement.querySelector('video')!
    await expect(node.preload).toBe('none')
    await expect(node.readyState).toBe(0)
    await expect(node.controls).toBe(false)
    await expect(node.querySelector('track[kind="captions"]')).toHaveAttribute('srclang', 'es')
    await expect(canvas.getByRole('button', { name: 'Ver video: Cambia el periodo de un informe' })).toBeVisible()
  },
}

/** Play gives way to the browser's controls, silent and with the focus on the video; at the end the cover comes back. */
export const Playing: Story = {
  tags: ['!visual'],
  play: async ({ canvas, canvasElement }) => {
    const node = canvasElement.querySelector('video')!
    canvas.getByRole('button', { name: /^Ver video/ }).focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByRole('button', { name: /^Ver video/ })).toBeNull())
    await expect(node.controls).toBe(true)
    await expect(node.muted).toBe(true)
    await expect(node).toHaveFocus()
    node.pause()
    node.dispatchEvent(new Event('ended'))
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Ver video/ })).toHaveFocus())
    await expect(node.controls).toBe(false)
  },
}
