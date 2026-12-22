'use client';
import { ImageZoom } from '@/components/ui/image-zoom';

export default function ImageZoomDemo() {
  return (
    <ImageZoom
      src="/demo/tablero.jpg"
      width={1920}
      height={1080}
      alt="Ventas del mes, con sus indicadores y la tendencia contra el año anterior"
      className="max-w-xl"
    />
  );
}
