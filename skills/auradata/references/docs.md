# Product documentation with AuraData

Source: https://design.auradata.mx/docs/brand/documentacion/ (live examples of each rule). Applies to guides, help centers, tutorials and reference sites. Voice and product names: [brand.md](brand.md).

## Organize

- Enter by what the reader wants to do, with a verb («Compartir un tablero con mi equipo»), never by the parts of the product («Módulo de permisos»).
- Home: the product large, one search, one first step, guides by task. Install the `docs-home` block.
- The first page of a section presents its guides with an icon and one line each (`item` with `render={<a />}`), never a table of links.
- One main page per topic; the others link to it. Split a long page by use.
- Anyone can finish the quick start: no step asks for an administrator.
- A page that moves to another section keeps its address.

## Write

- The first paragraph says what the reader gets, not what the page contains.
- Prose at about 70 characters (`max-w-[70ch]`); pictures, tables and code use the whole column.
- A table compares. If it compares nothing, it is a list. Lines between rows only, no cell frames.
- Instructions in order: `steps`, one action per step, its picture or code under it. What few readers need is folded (`Collapsible`), titled by who needs it.
- A note is a soft wash of its color (`bg-info-50` with a `text-info-700` icon): no side bar, no capitals. Group with surfaces, not frames.
- A link inside a text is underlined: color alone does not tell it apart.
- Names quoted with «» are checked in the app, never from memory.

## Pictures and video

- A narrow capture (a panel, a menu) goes beside its text; the width of the column decides (`@container`), not the window.
- Captures: well-designed demo data, the same window and theme, taken by a script. Never customer data. Every one opens large: `image-zoom` with `width`, `height` and an `alt` that works as its caption.
- Video: `video-card`, one task, under a minute, silent, captions in a separate `.vtt`; only the cover loads until played, and it respects `prefers-reduced-motion`. It goes with the written steps, never instead of them.

## Search and reference

- One result per page, with the part that matches; accents do not matter; guides before reference; going back keeps the place in the list.
- A long reference has an index that filters while typing.

## Check before publishing

- [ ] Every page opened at 390, 1024 and 1440 px, light and dark: no console errors, no overflow, no broken links.
- [ ] AA contrast in both themes, also inside notes and code; everything reachable by keyboard with a visible focus.
- [ ] One `h1` per page; a 404 in the language of the site with the search and the sections.
- [ ] A guide does not download the heavy parts of another section; the main content is not lazy-loaded over server HTML.
- [ ] Printed: black on white, with the folded parts open.

## Docusaurus

Import `@auradata/tokens/infima.css` in `customCss` before your own styles: it dresses the text, surfaces, bar, menu, tables, notes and code in both themes. Steps: https://design.auradata.mx/docs/guides/docusaurus/.
