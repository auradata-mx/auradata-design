import { Blocks, BookOpen, Bot, ChartColumn, LayoutGrid, Palette, Wrench } from 'lucide-react';

/** The sections of the docs, for the pages that send a reader to one of them. */
export const sections = [
  { title: 'Instalación', href: '/docs/installation/', description: 'Agrega la marca y los componentes a tu app.', icon: Wrench },
  { title: 'Componentes', href: '/docs/components/', description: 'Cada pieza en vivo, con su comando y sus props.', icon: LayoutGrid },
  { title: 'Gráficas', href: '/docs/charts/', description: 'Cuál elegir para cada pregunta.', icon: ChartColumn },
  { title: 'Bloques', href: '/docs/blocks/', description: 'Pantallas completas listas para copiar.', icon: Blocks },
  { title: 'Marca', href: '/docs/brand/', description: 'Logotipo, tipografía, color y voz.', icon: Palette },
  { title: 'IA', href: '/docs/ia/', description: 'AuraData para tu agente: registro, MCP y skill.', icon: Bot },
  { title: 'Recursos', href: '/docs/guides/', description: 'Cómo contribuir al sistema de diseño.', icon: BookOpen },
] as const;
