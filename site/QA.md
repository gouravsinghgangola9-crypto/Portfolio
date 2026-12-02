# Verification and design critique

## Build

- Next.js production build and TypeScript checks passed.
- Homepage, seven case studies, sitemap, robots, and 404 are statically generated.
- The development server was started and returned HTTP 200.
- Production browser checks use the exported build through `npm run preview`.

## Browser verification

`npm run qa` checks all eight pages at 390 px and 1440 px with Playwright and axe.
It covers viewport overflow, one H1 per page, WCAG A/AA automated checks, browser
errors, theme persistence, dark-theme contrast checks on the homepage, menu
opening/closing and Escape, skip navigation, email copying, internal links,
downloadable assets, and 404 behavior. It does not replace a manual screen-reader
audit or real-device testing.

Generated evidence is kept locally under ignored `qa/`, including homepage and
case-study screenshots, `accessibility.json`, and Lighthouse HTML/JSON reports.

## Lighthouse results

Standard presets, served production build, measured on 16 November 2026:

| Preset / page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop / homepage | 100 | 100 | 100 | 100 |
| Desktop / IoT study | 100 | 100 | 100 | 100 |
| Mobile / homepage | 71 | 100 | 100 | 100 |
| Mobile / IoT study | 92 | 100 | 100 | 100 |

**Open limitation:** mobile performance is below the requested 95. Main-thread
blocking remains, and local measurements varied noticeably across runs. The
desktop results do not establish that mobile performance meets the target.
Production hosting, network behavior, and the private access gate are not covered
by the local audit scores. The final reports, not the best earlier run, are used.

## Visual critique against the brief

- **Editorial hierarchy:** large serif headings, compact protocol labels, quiet
  metadata, generous whitespace, and left-aligned reading order match the approved
  concept. The main work entry has a diagram; secondary work uses ruled rows.
- **Palette:** warm paper, ink, and rust; no gradients, neon, glass, glow, or stock
  illustrations. Dark mode uses ink and warm text, not decorative hacker styling.
- **Typography:** Gelasio is the display face, Noto Sans the body, JetBrains Mono
  the technical metadata. Fonts are self-hosted and important faces are preloaded.
- **Mobile diagrams:** the first browser pass showed that scaling the wide hero
  diagram made its labels too small. The final version has a separate stacked
  composition. The full study diagram also has a dedicated mobile arrangement.
- **Accuracy:** telemetry diagrams distinguish MQTT publication from the local
  callback, and show persistence and live delivery as separate responsibilities.
- **Motion:** hover/focus message paths last 180 ms; reduced motion disables them.
- **Content:** concrete systems, decisions, and limits replace slogans and invented
  outcome metrics. Employer work remains at design level. Missing personal data
  and SyncTube materials are clearly labeled TODO.
- **Layout checks:** review both mobile and desktop screenshots. Keyboard controls
  and automated contrast checks supplement visual inspection.

## Remaining user content

The full checklist is in `README.md` and `content/profile.ts`. Main missing items
are GitHub, job/remote preferences, SyncTube repo/demo/screenshots, and personal
next-improvement notes for secondary studies. No placeholder URL points to a
nonexistent repository or demo.
