# @cristianruben-dev/auradata-tokens

## 0.6.1

### Patch Changes

- [`14428c0`](https://github.com/auradata-mx/auradata-design/commit/14428c07376dd8e7a36fb695e8fef816fe30a7dd) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - `antd.json` sets `colorBgBase`. Without it antd paints the dark base pure black, so what uses it stood out as a hole in the gray page.

## 0.6.0

### Minor Changes

- [#26](https://github.com/auradata-mx/auradata-design/pull/26) [`d52bf54`](https://github.com/auradata-mx/auradata-design/commit/d52bf54a8cb3c5ad32842522137a756982ba245f) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - `infima.css` now dresses a whole Docusaurus site: secondary text, surfaces, the bar and its menus, the sidebar, tables, notes, code, the footer and `--ifm-color-info`, in light and dark. It also fixes the dark background, which Infima's own dark theme was overriding.

- [#26](https://github.com/auradata-mx/auradata-design/pull/26) [`38d7000`](https://github.com/auradata-mx/auradata-design/commit/38d7000ca1a222e72e5c3b30ad0a7e423f1ca3d3) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - On a touch screen every control takes at least 44px, the size Apple and Microsoft ask for: buttons, fields, tabs and menu rows grow, and checkboxes, switches and lone icons answer around themselves without changing their look. With a mouse nothing changes. New tokens `touch-target` and `touch-dense`; an app sets `--touch-target: 0px` to turn it off. Fields also keep their text at 16px there, so iPhones do not zoom into them.

## 0.5.0

### Minor Changes

- [`765df3c`](https://github.com/auradata-mx/auradata-design/commit/765df3c760e2b34adc10b5dad22a6d7826b4456c) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Make the dark theme neutral and softer: the backgrounds, borders and fills drop their blue tint (page `#141414`, container `#1A1A1A`, elevated `#222222`, border `#2E2E2E`) and the text eases from `#F5F5F7` to `#F0F0F0`, keeping every pair at WCAG AA. Floating glass surfaces are more translucent so the blur reads over content: `--surface-glass` goes to 55% white in light and 58% neutral night in dark. The tour card leaves the glass layer and stays solid, since it sits over its own scrim.

## 0.4.0

### Minor Changes

- [`b274650`](https://github.com/cristianruben-dev/auradata-design/commit/b2746500f66fee84ae7cfb77d5bf7b82491f21e9) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add an elevation scale with depth, light and dark: `--aura-shadow-{raised,raised-hover,control,control-hover,pressed,sunken,overlay,modal}` (a top-edge highlight, a contact and an ambient shadow; `pressed` and `sunken` are inset) and the surface gradients `--aura-surface-{raised,filled}`, plus an opt-in dark grain, `--aura-surface-grain` (`none` in light). `shadcn.css` and `shadcn-theme.json` map them to `--elevation-*` and `--surface-*`, used as `shadow-(--elevation-raised)` and `bg-(image:--surface-raised)`. The theme raises the stock shadcn card (`[data-slot="card"]`) to `--elevation-raised` with `--surface-raised` from the base layer, so `shadow-none` on a card still wins. In forced colors, cards and elements with `shadow-(--elevation-raised)`, `-overlay` or `-modal` get a 1px `CanvasText` outline, since shadows vanish there. `shadow-card` and `shadow-float` keep their values, so AuraData BI (`antd.json`) does not change.

- [`8acc502`](https://github.com/cristianruben-dev/auradata-design/commit/8acc5029a642c1fef24e166add6637345b8c0735) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - A softer focus and softer fields. `color-focus-ring` is Azul Aura (#2563EB light, 5.2:1; #60A5FA dark, 7.4:1) instead of near-black and near-white, and the theme draws focus as a halo: a 1px edge of `--ring` inside a 3px glow of it at 25 %, composed with the elevation shadow, with a transparent outline left for forced colors. A focused field (input, textarea, select trigger, native select, input group, combobox chips) turns its own border `--ring` and only glows; an invalid one glows `--destructive`. New `color-border-field` (#C4C4CC light, #3B3B47 dark; shadcn `--field-border`) is the soft edge of fields; `color-border-control` keeps 3:1 for checkboxes, radios and steps. Plain elements (links) keep a 2px outline, now blue.

- [`1f74703`](https://github.com/cristianruben-dev/auradata-design/commit/1f747037fec044034e86a24459a1291fef5ff318) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add frosted floating surfaces (`--surface-glass` with `backdrop-filter: blur(14px) saturate(1.6)`, gated on `@supports` and disabled in forced colors, including neutral Sonner toasts), `--ease-fluid` and `--selection` (`::selection` highlight + discrete dark-aware scrollbars) in shadcn theme outputs, synchronized skeleton shimmer, smooth collapsible transitions, checkbox stroke-draw keyframes, concentric radii for nested cards and floating selection toolbars, asymmetric trigger-origin popup animations (`160ms` fluid enter / `90ms` fast exit with `prefers-reduced-motion` support), and View Transition rules for circular theme switching.

- [`67b423a`](https://github.com/cristianruben-dev/auradata-design/commit/67b423a011e9b7a0f333a0e82a520b0f65270e22) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Remove the global compact density and the print styles: `--aura-density-compact` and the `data-density` rules are gone (the AuraData data table keeps its own row density), and `tokens.css`, `shadcn.css` and `shadcn-theme.json` no longer carry `@media print` (the light values on paper, hidden navigation, page breaks, link URLs, `data-print="hide"` and `data-print="only"`).

### Patch Changes

- [`edb7228`](https://github.com/cristianruben-dev/auradata-design/commit/edb7228000dde36bbe4c8e552e68b73edee491c1) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - License the package under MIT (it was `UNLICENSED`). The AuraData name and the Continua logos in `assets/continua` stay trademarks, outside the MIT license: see `TRADEMARKS.md`.

## 0.3.0

### Minor Changes

- [`498abc1`](https://github.com/cristianruben-dev/auradata-design/commit/498abc10a32e6dd81b673242884d0fa6b218ea6f) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - `shadcn.css` and `shadcn-theme.json` (new `css` key, for the registry theme item) give every shadcn component the brand focus ring: 2px of `--ring`, 2px away, on `:focus-visible`, instead of shadcn's 3px ring at 50%.

- [`9d924ac`](https://github.com/cristianruben-dev/auradata-design/commit/9d924aca16cb8f36f52b21a4462a70de288b5a4e) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add compact density: `data-density="compact"` on `<html>` or a section scales Tailwind's `--spacing` by `--aura-density-compact` (0.875), so shadcn controls, table rows and menu items shrink (a 32px button becomes 28px) while the type stays; `data-density="normal"` restores it inside a compact section. It ships in `shadcn.css` and the `css` of the registry theme item.

- [`dc61472`](https://github.com/cristianruben-dev/auradata-design/commit/dc614727be819e5997ce56aebd2f5824c260a3c9) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add `color-border-control` ([#858585](https://github.com/cristianruben-dev/auradata-design/issues/858585) light, #6B6B76 dark; shadcn `--control-border`): unchecked checkboxes and radios take it as their `--input`, so their edge reads 3:1 on every surface (WCAG 1.4.11) instead of 1.26:1.

- [`7635e11`](https://github.com/cristianruben-dev/auradata-design/commit/7635e117e1c6388922c72a634500381cb2e8cb8e) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add the sequential (`--aura-color-sequential-1` … `-9`, Azul Aura) and diverging (`--aura-color-diverging-1` … `-9`, red, neutral, blue) data palettes in light and dark, and map them into shadcn as `--sequential-*` and `--diverging-*` (Tailwind `bg-sequential-3`). The categorical `chart-1` … `chart-8` stay as they were.

- [`92d339c`](https://github.com/cristianruben-dev/auradata-design/commit/92d339cedaadb435ebed5cacd126921987a9e6ec) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - The horizontal Continua logos (`horizontal-*.svg`) start at the mark: their `viewBox` is `23 0 634 144` (was `0 0 680 144`, with 23 px of empty space before the mark and 23 px after the wordmark), so a logo lines up with the text beside or under it. They are 634 × 144; at the same height a logo is about 7 % narrower.

- [`898d538`](https://github.com/cristianruben-dev/auradata-design/commit/898d538ac004e964a909efe20af21045ae564036) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - The vertical Continua logos (`vertical-*.svg`) are cropped to their artwork: their `viewBox` is `42 51 392 305` (was `0 0 480 420`, with about 42 px of empty space on the left, 47 px on the right, 51 px above the mark and 64 px under the wordmark), so a logo lines up with the text beside or under it. They are 392 × 305; at the same height the artwork draws about 38 % larger.

- [`b9a59e6`](https://github.com/cristianruben-dev/auradata-design/commit/b9a59e6aec319e14ed4db3bc4e5947a8a38a269b) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add `color-fill-accent` (#EFEFF2 light, #26262F dark) and map shadcn `--accent` to it instead of `color-fill-secondary`: the highlighted row of a menu, select or command palette now stands out from the popover (it was #1C1C24 on [#191921](https://github.com/cristianruben-dev/auradata-design/issues/191921) in dark, invisible). Text reads 17.2:1 and 13.8:1 on it.

- [`083c4ce`](https://github.com/cristianruben-dev/auradata-design/commit/083c4cec40fc2e910eb1f737986a8c79051b4dad) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add print styles for reports to `shadcn.css` and the `css` of the registry theme item, and the light values of the dark theme under `@media print` in `tokens.css`: paper is light (dark mode prints with the light values, backgrounds kept), drop shadows, animations and transitions go (card rings stay), navigation goes (`nav`, the sidebar and the app bar, toasts, `data-print="hide"`), headings stay with what follows, cards, charts, KPI cards and table rows are not split, table headers repeat, scrolling tables print whole, external links print their URL, and `data-print="only"` shows something only on paper.

- [`304e011`](https://github.com/cristianruben-dev/auradata-design/commit/304e011b367e598d2e6baedf817bbd2ba918b84a) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add a 50-900 scale of each status (`--aura-color-{success,warning,info,error}-{50…900}`), Tailwind's emerald, amber, blue and red in light and inverted in dark so 50 stays the faintest tint, and map them into shadcn as `--{success,warning,info,destructive}-{50…900}` (Tailwind `bg-success-50 text-success-700`). Text: 700 on 50, 100 and every surface, 800 on 200, all WCAG AA.

## 0.2.0

### Minor Changes

- [`c00e517`](https://github.com/cristianruben-dev/auradata-design/commit/c00e5175ffadf6f72e999824de9514e30f32bbeb) Thanks [@cristianruben-dev](https://github.com/cristianruben-dev)! - Add an ECharts theme (echarts.json), light and dark.
