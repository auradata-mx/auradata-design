'use client';
import { ImageZoom } from '@/components/ui/image-zoom';
import { Step, Steps } from '@/components/ui/steps';

export default function StepsDemo() {
  return (
    <Steps className="w-full max-w-xl">
      <Step title="Abre el filtro de periodo">
        <p>Está arriba de los indicadores y dice qué fechas ves: «1 nov 2026 – 21 nov 2026».</p>
      </Step>
      <Step title="Elige «Este año»">
        <p>También puedes marcar dos días en el calendario.</p>
        <ImageZoom src="/demo/periodo.jpg" width={552} height={928} alt="El filtro de periodo abierto en «Este mes»" className="w-48" />
      </Step>
      <Step title="Cierra el filtro">
        <p>Los indicadores, las gráficas y la tabla ya muestran el periodo nuevo.</p>
      </Step>
    </Steps>
  );
}
