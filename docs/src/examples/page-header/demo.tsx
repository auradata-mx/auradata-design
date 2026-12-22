'use client';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';

export default function PageHeaderDemo() {
  return (
    <PageHeader
      className="w-full"
      // This page already has its h1; in your app leave it out.
      titleAs="h2"
      title="Informes"
      description="Los informes de tu equipo, del más reciente al más antiguo."
      actions={
        <>
          <Button variant="outline">Importar</Button>
          <Button>Nuevo informe</Button>
        </>
      }
    />
  );
}
