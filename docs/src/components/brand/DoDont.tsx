import type { ReactNode } from 'react';
import { CircleCheckIcon, CircleXIcon } from 'lucide-react';

/** «Así sí» and «Así no», side by side when the column has room: the example shows the rule before the text says it. */
export function DoDont({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose @container my-6">
      <div className="grid gap-4 @xl:grid-cols-2">{children}</div>
    </div>
  );
}

function Example({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={label} className="flex min-w-0 flex-col gap-5 rounded-2xl bg-muted p-5">
      <p className="flex items-center gap-2 text-sm font-medium">
        {icon}
        {label}
      </p>
      {children}
    </section>
  );
}

export function Do({ children }: { children: ReactNode }) {
  return (
    <Example label="Así sí" icon={<CircleCheckIcon aria-hidden className="size-4 text-success-700" />}>
      {children}
    </Example>
  );
}

export function Dont({ children }: { children: ReactNode }) {
  return (
    <Example label="Así no" icon={<CircleXIcon aria-hidden className="size-4 text-destructive-700" />}>
      {children}
    </Example>
  );
}
