import { PreviewCard } from './preview-card';

/** The way into a chart is the question it answers, with the chart in sight. */
const charts = [
  { name: 'cartesian-chart', title: 'Comparar o ver una tendencia', description: 'Líneas, áreas y barras: cómo cambia en el tiempo o entre categorías.' },
  { name: 'donut-chart', title: 'Ver las partes de un total', description: 'Hasta seis partes, con el total al centro.' },
  { name: 'funnel-chart', title: 'Saber dónde se va la gente', description: 'Cuántas personas pasan de una etapa a la siguiente.' },
  { name: 'gauge', title: 'Medir contra una meta', description: 'Qué tan cerca está un valor de su objetivo o de su límite.' },
  { name: 'heatmap', title: 'Encontrar un patrón', description: 'Dos dimensiones a la vez: día y hora, región y producto.' },
  { name: 'sparkline', title: 'Dar contexto a una cifra', description: 'La forma de la tendencia junto al número, en una fila o un indicador.' },
];

export function ChartGuides() {
  return (
    <div className="not-prose @container my-8">
      <ul className="grid gap-x-5 gap-y-8 @lg:grid-cols-2 @4xl:grid-cols-3">
        {charts.map((chart) => (
          <li key={chart.name} className="min-w-0">
            <PreviewCard {...chart} href={`/docs/components/${chart.name}/`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
