// registry: auradata (a short silent video with its cover and captions: only the cover loads until someone plays it, and it previews under the mouse)
"use client"

import * as React from "react"
import { cn } from "cn"
import { PlayIcon } from "lucide-react"

type VideoCardProps = Omit<React.ComponentProps<"figure">, "title"> & {
  src: string
  /** The cover: the only file that loads until someone plays the video. */
  poster: string
  /** What the video teaches: «Cambia el periodo de un informe». */
  title: string
  description?: React.ReactNode
  /** The captions, a WebVTT file. The video has no sound, so they carry the explanation. */
  captions: string
  captionsLang?: string
  captionsLabel?: string
  /** When the video or its captions live on another origin that allows it (CORS): `"anonymous"`. */
  crossOrigin?: "anonymous" | "use-credentials"
  /** How long it is, as text: «0:42». Keep it under a minute. */
  duration?: string
  /** Plays while the mouse is over it. Never on touch screens nor with reduced motion. */
  preview?: boolean
}

/** A tutorial of under a minute: its cover, what it teaches and, on play, the browser's own controls. */
function VideoCard({
  src,
  poster,
  title,
  description,
  captions,
  captionsLang = "es",
  captionsLabel = "Español",
  crossOrigin,
  duration,
  preview = true,
  className,
  ...props
}: VideoCardProps) {
  const video = React.useRef<HTMLVideoElement>(null)
  const play = React.useRef<HTMLButtonElement>(null)
  const [started, setStarted] = React.useState(false)
  const [previewing, setPreviewing] = React.useState(false)
  const returnFocus = React.useRef(false)

  // At the end the button is back: whoever was on the video goes on from it.
  React.useEffect(() => {
    if (started || !returnFocus.current) return
    returnFocus.current = false
    play.current?.focus()
  }, [started])

  const startPreview = () => {
    if (!preview || started || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return
    setPreviewing(true)
    video.current?.play().catch(() => setPreviewing(false))
  }
  /** Back to the cover. */
  const reset = () => {
    setPreviewing(false)
    video.current?.load()
  }
  const start = () => {
    const node = video.current
    if (!node) return
    setPreviewing(false)
    setStarted(true)
    node.currentTime = 0
    node.play().catch(() => {})
    // The button leaves: the focus goes on to the controls that replace it.
    node.controls = true
    node.focus()
  }

  return (
    <figure data-slot="video-card" className={cn("group/video-card m-0 grid min-w-0 content-start gap-3", className)} {...props}>
      <div
        className="relative overflow-hidden rounded-xl border bg-muted"
        onPointerEnter={startPreview}
        onPointerLeave={() => previewing && reset()}
      >
        <video
          ref={video}
          src={src}
          poster={poster}
          crossOrigin={crossOrigin}
          aria-label={title}
          preload="none"
          muted
          playsInline
          loop={previewing}
          controls={started}
          onEnded={() => {
            returnFocus.current = document.activeElement === video.current
            setStarted(false)
            reset()
          }}
          className="m-0 block aspect-video w-full object-cover outline-offset-[-2px]"
        >
          <track kind="captions" src={captions} srcLang={captionsLang} label={captionsLabel} default />
        </video>
        {!started && (
          <button
            ref={play}
            type="button"
            aria-label={`Ver video: ${title}`}
            onClick={start}
            className="absolute inset-0 grid cursor-pointer place-items-center rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <span
              data-previewing={previewing || undefined}
              className="grid size-12 place-items-center rounded-full bg-background/90 text-foreground shadow-(--elevation-overlay) transition-[opacity,scale] duration-200 group-hover/video-card:scale-105 data-previewing:opacity-0 motion-reduce:transition-none"
            >
              <PlayIcon aria-hidden className="size-5 translate-x-px fill-current" />
            </span>
          </button>
        )}
        {duration && !started && !previewing && (
          <span className="pointer-events-none absolute right-2 bottom-2 rounded-md bg-background/90 px-1.5 py-0.5 text-xs font-medium text-foreground tabular-nums">
            {duration}
          </span>
        )}
      </div>
      <figcaption className="m-0 grid gap-1">
        <span className="font-medium text-pretty text-foreground">{title}</span>
        {description && <span className="text-sm text-pretty text-muted-foreground">{description}</span>}
      </figcaption>
    </figure>
  )
}

export { VideoCard, type VideoCardProps }
