'use client';

/** The product on the home, live: the registry pieces with demo data, exactly what `npx shadcn add` installs. */
import { useState } from 'react';
import { ChartCard } from '@/components/blocks/chart-card';
import { KpiCard } from '@/components/blocks/kpi-card';
import { Button } from '@/components/ui/button';
import { LineChart } from '@/components/ui/cartesian-chart';
import { DonutChart } from '@/components/ui/donut-chart';
import { Filter, presetRange } from '@/components/ui/filter';
import { PageHeader } from '@/components/ui/page-header';
import { formatCompact, formatCurrency } from '@/lib/format';

const TODAY = new Date(2026, 10, 21);
const REGIONS = [
  { value: 'norte', label: 'Norte', share: 0.38 },
  { value: 'centro', label: 'Centro', share: 0.34 },
  { value: 'sur', label: 'Sur', share: 0.28 },
];
const MONTHS = [
  { mes: 'Jun', ventas: 3_820_000, ventasAnterior: 3_510_000 },
  { mes: 'Jul', ventas: 3_890_000, ventasAnterior: 3_600_000 },
  { mes: 'Ago', ventas: 4_010_000, ventasAnterior: 3_640_000 },
  { mes: 'Sep', ventas: 4_030_000, ventasAnterior: 3_770_000 },
  { mes: 'Oct', ventas: 4_161_000, ventasAnterior: 3_920_000 },
  { mes: 'Nov', ventas: 4_240_000, ventasAnterior: 3_990_000 },
];
const CHANNELS = [
  { canal: 'Distribuidores', ventas: 1_875_000 },
  { canal: 'Tienda en línea', ventas: 1_230_000 },
  { canal: 'Ventas directas', ventas: 777_000 },
  { canal: 'Marketplaces', ventas: 358_000 },
];
const pesos = (value: number) => formatCurrency(value);
const pesosShort = (value: number) => formatCompact(value, { currency: 'MXN' });

export function HomeShowcase() {
  const [regions, setRegions] = useState<string[]>([]);
  const share = regions.length ? REGIONS.filter(({ value }) => regions.includes(value)).reduce((sum, region) => sum + region.share, 0) : 1;
  const months = MONTHS.map(({ mes, ventas, ventasAnterior }) => ({ mes, ventas: ventas * share, ventasAnterior: ventasAnterior * share }));
  const channels = CHANNELS.map(({ canal, ventas }) => ({ canal, ventas: ventas * share }));

  return (
    <div className="@container">
      <div className="grid gap-5 p-4 @3xl:p-6">
        <PageHeader
          titleAs="h2"
          title="Ventas"
          description="Un ejemplo en vivo: filtra por región y mira cómo cambian las ventas."
        />
        <div className="flex flex-wrap gap-2">
          <Filter type="select" title="Región" options={REGIONS} value={regions} onValueChange={setRegions} />
          <Filter type="date" today={TODAY} defaultValue={presetRange('this-month', TODAY)} />
        </div>
        <div className="grid gap-4 *:min-w-0 @2xl:grid-cols-3">
          <KpiCard label="Ventas del mes" value={pesosShort(4_240_000 * share)} change={0.019} comparison="vs. octubre" trend={months.map(({ ventas }) => ventas)} />
          <KpiCard label="Ticket promedio" value="$1,284" change={0.021} comparison="vs. octubre" trend={[1.2, 1.22, 1.25, 1.24, 1.26, 1.28]} />
          <KpiCard label="Costo de adquisición" value="$312" change={-0.08} goodDirection="down" comparison="vs. octubre" trend={[3.5, 3.4, 3.3, 3.3, 3.2, 3.12]} />
        </div>
        <div className="grid gap-4 *:min-w-0 @3xl:grid-cols-[2fr_1fr]">
          <ChartCard
            title="Ventas por mes"
            description="Este año contra el anterior"
            data={months}
            columns={[
              { key: 'mes', label: 'Mes' },
              { key: 'ventas', label: 'Ventas', format: (value) => pesos(value as number) },
              { key: 'ventasAnterior', label: 'Año anterior', format: (value) => pesos(value as number) },
            ]}
          >
            <LineChart
              data={months}
              index="mes"
              series={{ ventas: 'Ventas' }}
              previousKey={(key) => `${key}Anterior`}
              comparison="vs. año anterior"
              startAtZero={false}
              valueFormatter={pesos}
              axisFormatter={pesosShort}
              animate={false}
            />
          </ChartCard>
          <ChartCard
            title="Ventas por canal"
            description="Del periodo"
            data={channels}
            columns={[
              { key: 'canal', label: 'Canal' },
              { key: 'ventas', label: 'Ventas', format: (value) => pesos(value as number) },
            ]}
          >
            <DonutChart data={channels} index="canal" value="ventas" valueFormatter={pesos} centerFormatter={pesosShort} animate={false} />
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
