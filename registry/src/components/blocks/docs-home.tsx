// registry: auradata (the home of a documentation site: one search, one first step, the product large, and guides by what the reader wants to do)
import * as React from "react"
import { cn } from "cn"
import type { LucideIcon } from "lucide-react"

import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { VideoCard, type VideoCardProps } from "@/components/ui/video-card"

type DocsHomeTask = {
  /** What the reader wants to do, with a verb: «Compartir un tablero con mi equipo». Not a part of the product. */
  title: string
  /** One line about what they get. */
  description?: string
  href: string
  icon: LucideIcon
}

type DocsHomeProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description: React.ReactNode
  /** The one search of the site: `CommandSearch`, or the button that opens the site's own. */
  search: React.ReactNode
  /** The one first step, under the search. */
  start?: { question?: string; label: string; href: string }
  /** The product, large: a picture or the real thing. */
  preview?: React.ReactNode
  tasks: DocsHomeTask[]
  tasksTitle?: string
  tutorials?: Pick<VideoCardProps, "src" | "poster" | "title" | "description" | "captions" | "duration">[]
  tutorialsTitle?: string
  /** The link of your router (`Link` of Next.js), so moving between pages does not reload the site. */
  linkComponent?: React.ElementType
}

/** The first page of a documentation site. Its columns follow its own width, not the window's. */
function DocsHome({
  title,
  description,
  search,
  start,
  preview,
  tasks,
  tasksTitle = "¿Qué quieres hacer?",
  tutorials,
  tutorialsTitle = "Míralo en menos de un minuto",
  linkComponent: LinkComponent = "a",
  className,
  children,
  ...props
}: DocsHomeProps) {
  const id = React.useId()
  return (
    <div data-slot="docs-home" className={cn("@container w-full text-foreground", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-12 *:min-w-0 @3xl:gap-24 @3xl:py-20">
        <header className="grid justify-items-start gap-6">
          <h1 className="m-0 max-w-3xl text-4xl font-semibold tracking-tight text-balance @3xl:text-6xl @3xl:leading-[1.05]">{title}</h1>
          <p className="m-0 max-w-140 text-lg text-pretty text-muted-foreground @3xl:text-xl">{description}</p>
          <div className="mt-2 w-full max-w-xl">{search}</div>
          {start && (
            <p className="m-0 text-muted-foreground">
              {start.question ?? "¿Primera vez aquí?"}{" "}
              <LinkComponent
                href={start.href}
                className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-current"
              >
                {start.label}
              </LinkComponent>
            </p>
          )}
          {preview && (
            <div data-slot="docs-home-preview" className="mt-6 w-full min-w-0 rounded-2xl bg-muted p-2 @3xl:mt-10 @3xl:p-3">
              <div className="overflow-hidden rounded-xl bg-background shadow-(--elevation-raised)">{preview}</div>
            </div>
          )}
        </header>

        <section aria-labelledby={`${id}-tasks`} className="grid gap-6">
          <h2 id={`${id}-tasks`} className="m-0 text-2xl font-semibold tracking-tight text-balance @3xl:text-3xl">
            {tasksTitle}
          </h2>
          <ul className="m-0 grid list-none gap-3 p-0 @2xl:grid-cols-2">
            {tasks.map(({ title, description, href, icon: Icon }) => (
              <li key={href} className="m-0 flex p-0">
                <Item variant="muted" className="items-start gap-4 rounded-xl p-5" render={<LinkComponent href={href} />}>
                  <ItemMedia>
                    <Icon aria-hidden className="size-5 text-primary" />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle className="line-clamp-none text-base">{title}</ItemTitle>
                    {description && <ItemDescription className="m-0 line-clamp-none">{description}</ItemDescription>}
                  </ItemContent>
                </Item>
              </li>
            ))}
          </ul>
        </section>

        {tutorials && tutorials.length > 0 && (
          <section aria-labelledby={`${id}-tutorials`} className="grid gap-6">
            <h2 id={`${id}-tutorials`} className="m-0 text-2xl font-semibold tracking-tight text-balance @3xl:text-3xl">
              {tutorialsTitle}
            </h2>
            <ul className="m-0 grid list-none gap-6 p-0 @xl:grid-cols-2 @4xl:grid-cols-3">
              {tutorials.map((tutorial) => (
                <li key={tutorial.src + tutorial.title} className="m-0 min-w-0 p-0">
                  <VideoCard {...tutorial} />
                </li>
              ))}
            </ul>
          </section>
        )}
        {children}
      </div>
    </div>
  )
}

export { DocsHome, type DocsHomeProps, type DocsHomeTask }
