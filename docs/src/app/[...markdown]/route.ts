import { notFound } from 'next/navigation';
import { docsLlms } from '@docs/lib/source';

// Every page as Markdown beside its HTML: /docs/installation/ is also /docs/installation.md, the address /llms.txt links.
export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  const files = await docsLlms.files();
  return files.filter((file) => file.endsWith('.md')).map((file) => ({ markdown: file.slice(1).split('/') }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ markdown: string[] }> }) {
  const { markdown } = await params;
  return (await docsLlms.serve(`/${markdown.join('/')}`)) ?? notFound();
}
