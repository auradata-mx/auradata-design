import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@docs/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  // The home has its own search, large: a second one in the bar would compete with it. ⌘K still opens it.
  return <HomeLayout {...baseOptions()} searchToggle={{ enabled: false }}>{children}</HomeLayout>;
}
