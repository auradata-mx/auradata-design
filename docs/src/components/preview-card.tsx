import Link from 'next/link';

/**
 * A component page as a picture of its first example, in the theme of the site, and what it is for. The pictures are
 * taken by scripts/capture-previews.mjs; both are lazy, so only the one of the theme in use downloads.
 */
export function PreviewCard({ name, title, description, href }: { name: string; title: string; description?: string; href: string }) {
  const image = 'aspect-[8/5] w-full rounded-xl object-cover object-top ring-1 ring-foreground/10 transition-shadow group-hover/preview:ring-primary/60';
  return (
    <Link
      href={href}
      className="group/preview flex h-full flex-col gap-3 rounded-xl outline-offset-4"
    >
      <img src={`/previews/${name}-light.webp`} alt="" width={640} height={400} loading="lazy" decoding="async" className={`${image} dark:hidden`} />
      <img src={`/previews/${name}-dark.webp`} alt="" width={640} height={400} loading="lazy" decoding="async" className={`${image} hidden dark:block`} />
      <span className="grid gap-1">
        <span className="font-medium group-hover/preview:text-primary">{title}</span>
        {description && <span className="line-clamp-2 text-sm text-pretty text-muted-foreground">{description}</span>}
      </span>
    </Link>
  );
}
