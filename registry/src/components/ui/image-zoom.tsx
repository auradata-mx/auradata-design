// registry: auradata (a picture that opens large in a dialog: Esc or a click outside closes it, and it can show at its real size)
"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"
import { Maximize2Icon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogOverlay, DialogPortal, DialogTrigger } from "@/components/ui/dialog"

type ImageZoomProps = Omit<React.ComponentProps<"img">, "alt" | "src"> & {
  src: string
  /** What the picture shows. It is also its caption when it opens. */
  alt: string
  /** A larger file for the open picture; it loads only then. By default, the same one. */
  zoomSrc?: string
}

/** A picture of a page that opens large. `className` and the other props go to the picture. */
function ImageZoom({ src, zoomSrc, alt, className, ...props }: ImageZoomProps) {
  const [actualSize, setActualSize] = React.useState(false)
  const [canEnlarge, setCanEnlarge] = React.useState(false)

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setActualSize(false)
      }}
    >
      <DialogTrigger
        data-slot="image-zoom"
        aria-label={`Ampliar imagen: ${alt}`}
        className="group/image-zoom relative block w-fit max-w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("m-0 block h-auto max-w-full", className)} {...props} />
        <span
          aria-hidden
          className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-lg bg-background/90 text-foreground opacity-0 shadow-(--elevation-control) transition-opacity group-hover/image-zoom:opacity-100 group-focus-visible/image-zoom:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100"
        >
          <Maximize2Icon className="size-4" />
        </span>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="bg-black/60 dark:bg-black/75" />
        <DialogPrimitive.Popup
          data-slot="image-zoom-content"
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-fit max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl bg-popover text-sm text-popover-foreground shadow-(--elevation-modal) ring-1 ring-foreground/10 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none"
        >
          <div className="flex shrink-0 items-center gap-2 border-b py-2 pr-2 pl-4">
            <DialogPrimitive.Title data-slot="image-zoom-caption" className="m-0 min-w-0 flex-1 text-sm font-normal text-pretty text-muted-foreground">
              {alt}
            </DialogPrimitive.Title>
            {canEnlarge && (
              <Button variant="ghost" size="sm" onClick={() => setActualSize((value) => !value)}>
                {actualSize ? "Ajustar a la pantalla" : "Ver a tamaño real"}
              </Button>
            )}
            <DialogPrimitive.Close render={<Button variant="ghost" size="icon-sm" />}>
              <XIcon />
              <span className="sr-only">Cerrar</span>
            </DialogPrimitive.Close>
          </div>
          <div
            // At its real size the picture is larger than the screen: the arrow keys move it.
            {...(actualSize && { tabIndex: 0, role: "region", "aria-label": "Imagen a tamaño real" })}
            className={cn("min-h-0 bg-muted", actualSize ? "overflow-auto outline-offset-[-2px]" : "overflow-hidden")}
          >
            <img
              src={zoomSrc ?? src}
              alt={alt}
              onLoad={(event) => {
                const image = event.currentTarget
                setCanEnlarge(image.naturalWidth > image.clientWidth + 1)
              }}
              className={cn("m-0 mx-auto block", actualSize ? "max-w-none" : "max-h-[calc(100dvh-6rem)] w-auto max-w-full object-contain")}
            />
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}

export { ImageZoom, type ImageZoomProps }
