// registry: auradata (numbered instructions to read: a visible number, what belongs to each step under it, and a list for screen readers)
import * as React from "react"
import { cn } from "cn"

type StepsProps = Omit<React.ComponentProps<"ol">, "reversed" | "type">

/** Instructions in order. For the progress of a form in several parts, use `Stepper`. */
function Steps({ className, start = 1, style, ...props }: StepsProps) {
  return (
    <ol
      // Safari drops the list role from a list without markers.
      role="list"
      data-slot="steps"
      start={start}
      className={cn("m-0 grid list-none p-0", className)}
      style={{ counterReset: `step ${start - 1}`, ...style }}
      {...props}
    />
  )
}

type StepProps = Omit<React.ComponentProps<"li">, "title"> & {
  /** What to do, in one line: «Elige el periodo». */
  title: React.ReactNode
  /** The element of the title: a heading when readers should reach it from the table of contents. */
  titleAs?: "p" | "h2" | "h3" | "h4"
}

/** One step: its number, its title and, under it, the text, the picture or the code that belong to it. */
function Step({ title, titleAs: Title = "p", className, children, ...props }: StepProps) {
  return (
    <li
      data-slot="step"
      className={cn(
        "relative m-0 min-w-0 pb-8 pl-11 [counter-increment:step] last:pb-0",
        // The number is drawn, not read: the list already says «1 de 3».
        "before:absolute before:top-0 before:left-0 before:grid before:size-7 before:place-items-center before:rounded-full before:bg-info-50 before:text-sm before:font-semibold before:text-info-700 before:tabular-nums before:content-[counter(step)_/_''] forced-colors:before:border",
        // The thread to the next step.
        "after:absolute after:top-9 after:bottom-2 after:left-3.5 after:w-px after:-translate-x-1/2 after:bg-border last:after:hidden",
        className
      )}
      {...props}
    >
      <Title data-slot="step-title" className="m-0 text-base leading-7 font-medium text-pretty text-foreground">
        {title}
      </Title>
      {children && (
        <div data-slot="step-content" className="mt-1.5 grid max-w-none min-w-0 gap-4 text-sm leading-relaxed text-muted-foreground [&>p]:m-0 [&>p]:max-w-[70ch]">
          {children}
        </div>
      )}
    </li>
  )
}

export { Steps, Step, type StepsProps, type StepProps }
