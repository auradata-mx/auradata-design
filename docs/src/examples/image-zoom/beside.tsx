'use client';
import { ImageZoom } from '@/components/ui/image-zoom';

export default function ImageZoomBeside() {
  return (
    <div className="@container w-full">
      <div className="grid items-start gap-6 @lg:grid-cols-[1fr_auto]">
        <div className="grid gap-3 text-sm leading-relaxed text-muted-foreground">
          <p className="text-base font-medium text-foreground">El filtro de periodo</p>
          <p className="max-w-[70ch]">
            Arriba están los periodos que más se usan. Debajo, el calendario, para marcar cualquier rango con dos clics.
          </p>
        </div>
        <ImageZoom src="/demo/periodo.jpg" width={552} height={928} alt="El filtro de periodo, con sus atajos y el calendario" className="w-48" />
      </div>
    </div>
  );
}
