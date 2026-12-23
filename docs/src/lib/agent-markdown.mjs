// The Markdown an agent reads (/docs/<page>.md, /llms-full.txt): what a page draws with a component is written as text.
// Plain JavaScript so `node --test` runs it as is (scripts/agent-markdown.test.mjs).

/**
 * @param {{ title: string, href: string, description?: string }} entry
 */
export const listItem = ({ title, href, description }) => `- [${title}](${href})${description ? `: ${description}` : ''}`;

/**
 * @param {string} markdown A page as Fumadocs writes it: Markdown with the JSX of its components.
 * @param {Record<string, string>} drawn The text of each component that draws a list: `{ SectionGuides: '- [Marca](…)' }`.
 */
export function agentMarkdown(markdown, drawn) {
  return markdown
    .split(/(^```[\s\S]*?^```$)/m)
    .map((part, index) => {
      // Code is what the reader copies: it stays as it is.
      if (index % 2 === 1) return part;
      return part
        .replace(/^<Guide title="([^"]*)" href="([^"]*)"[^\n]*>\n([\s\S]*?)\n<\/Guide>\n*/gm, (_, title, href, description) => `${listItem({ title, href, description })}\n`)
        .replace(/^<\/?Guides>\n?/gm, '')
        .replace(/^<([A-Z]\w*) \/>$/gm, (tag, name) => drawn[name] ?? tag)
        // A live example the page imports, whose name the build shortened: nothing to read.
        .replace(/^<[A-Za-z]{1,2} \/>\n*/gm, '');
    })
    .join('');
}
