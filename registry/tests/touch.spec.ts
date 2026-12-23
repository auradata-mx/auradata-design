import { readFileSync } from "node:fs"
import { join } from "node:path"
import { expect, test } from "@playwright/test"

type Entry = { id: string; type: string; title: string; name: string }

const index = JSON.parse(readFileSync(join(import.meta.dirname, "../storybook-static/index.json"), "utf8")) as {
  entries: Record<string, Entry>
}

/** The first story of each component and block: its resting state, with every control it has. */
const first = [...new Map(Object.values(index.entries).filter(({ type }) => type === "story").toReversed().map((story) => [story.title, story])).values()].toReversed()

/** A finger needs 44 px (Apple, Microsoft). Where neighbours leave no room, 36 px. */
const TARGET = 44
const DENSE = 36
/**
 * Where the room is another control's: days of a month (seven in a row), the legend inside a chart, the actions
 * of a code block, chips and the controls inside a field.
 */
const DENSE_IN = [
  '[data-slot="calendar"]',
  '[data-slot="chart-legend"]',
  '[data-slot="code-block-actions"]',
  '[data-slot="combobox-chips"]',
  '[data-slot="filter-chips"]',
  '[data-slot="input-group"]',
  '[data-slot="input-otp"]',
].join(", ")

for (const story of first) {
  test(`${story.title}: every control takes a finger`, { tag: "@mobile" }, async ({ page }) => {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=theme:light`)
    await page.locator("#storybook-root > *").first().waitFor()
    await page.waitForFunction(() => {
      const phase = (window as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } }).__STORYBOOK_PREVIEW__?.currentRender?.phase
      return phase === "finished" || phase === "errored" || phase === "aborted"
    })
    await page.evaluate(() => document.fonts.ready)

    const small = await page.evaluate(
      ({ TARGET, DENSE, DENSE_IN }) => {
        const controls = [
          ...document.querySelectorAll<HTMLElement>(
            'button, a[href], input:not([type="hidden"], [type="file"]), select, textarea, [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="slider"]'
          ),
        ].filter(
          (control) =>
            control.offsetWidth > 2 &&
            control.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
            !control.matches(':disabled, [aria-disabled="true"], [data-disabled]') &&
            // A link inside a text is as tall as its line (WCAG 2.5.8 leaves it out too).
            !control.closest("p, [data-slot$='description']")
        )
        const report: string[] = []
        for (const control of controls) {
          control.scrollIntoView({ block: "center", inline: "center" })
          const box = control.getBoundingClientRect()
          const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
          /** Whether a tap there reaches the control, by itself, by its label or by the field around it. */
          const reaches = (px: number, py: number) => {
            const hit = document.elementFromPoint(px, py)
            if (!hit) return false
            if (control.contains(hit)) return true
            const label = hit.closest("label")
            return !!label && (label.control === control || label.contains(control))
          }
          // Covered by an open menu or out of the screen: not at hand in this state.
          if (!reaches(x, y)) continue
          const reach = (dx: number, dy: number) => {
            let distance = 0
            while (distance < TARGET && reaches(x + dx * (distance + 1), y + dy * (distance + 1))) distance++
            return distance
          }
          const height = reach(0, -1) + reach(0, 1) + 1
          const width = reach(-1, 0) + reach(1, 0) + 1
          const least = control.closest(DENSE_IN) ? DENSE : TARGET
          // A rounded edge loses a pixel at each side.
          if (height < least - 2 || width < least - 2) {
            const name = control.getAttribute("aria-label") ?? control.textContent?.trim().slice(0, 24) ?? ""
            report.push(`${control.dataset.slot ?? control.tagName.toLowerCase()} «${name}» ${width}×${height}, needs ${least}`)
          }
        }
        return [...new Set(report)]
      },
      { TARGET, DENSE, DENSE_IN }
    )
    expect(small).toEqual([])
  })
}
