import { charts } from '@docs/lib/charts';
import { PreviewCard } from './preview-card';

/** The charts by the question they answer, each one in sight. */
export function ChartGuides() {
  return (
    <div className="not-prose @container my-8">
      <ul className="grid gap-x-5 gap-y-8 @lg:grid-cols-2 @4xl:grid-cols-3">
        {charts.map((chart) => (
          <li key={chart.name} className="min-w-0">
            <PreviewCard {...chart} />
          </li>
        ))}
      </ul>
    </div>
  );
}
