'use client';
import { VideoCard } from '@/components/ui/video-card';

export default function VideoCardDemo() {
  return (
    <VideoCard
      className="w-full max-w-md"
      src="/demo/periodo.mp4"
      poster="/demo/tablero.jpg"
      captions="/demo/periodo.es.vtt"
      title="Cambia el periodo de un informe"
      description="Elige otras fechas y compara cada mes con el del año anterior."
      duration="0:08"
    />
  );
}
