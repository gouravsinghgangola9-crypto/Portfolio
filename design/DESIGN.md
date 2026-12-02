# Gourav Singh Gangola — portfolio design proposal

Status: approved design direction. The Next.js implementation is in `../site/`.
These boards preserve the original proposal; the implemented site includes the
full content and responsive refinements beyond these representative layouts.

## Direction

An engineer’s field notebook: a warm paper background, large editorial headings,
quiet metadata, thin rules, and diagrams that explain real implementation decisions.
Your work supplies the visual interest. No stock images, decorative terminals,
gradients, glass effects, percentage bars, or repeated card grids.

## Review boards

- `homepage-desktop.png` / editable `homepage-desktop.svg`: 1440 px homepage concept.
- `case-study-desktop.png` / editable `case-study-desktop.svg`: 1440 px case-study concept.
- `homepage-mobile.png` / editable `homepage-mobile.svg`: 390 px mobile homepage concept.

These are visual mockups. Buttons and diagram interactions are specifications,
not working controls. The homepage concept shows representative work entries;
the implementation will include all the sections below.

## Typography

- **Gelasio** for headings: an editorial serif with compact, readable shapes. Use
  italic sparingly to emphasize the backend positioning.
- **Noto Sans** for body and navigation: clear at small sizes and suitable for
  technical explanations, including multilingual query examples.
- **JetBrains Mono** for metadata and protocol labels: makes identifiers and
  labels distinct without making the whole page resemble a terminal.

Self-host the necessary Latin WOFF2 files in the eventual implementation. Limit
weights and subsets to control page size. Body text targets 16–18 px on the actual
site; small metadata is supplementary, never the only carrier of meaning.

## Palette

| Token | Light theme | Dark theme |
| --- | --- | --- |
| Background | `#F7F5EF` | `#171D19` |
| Primary text | `#252D28` | `#F0EFE8` |
| Secondary text | `#60675D` | `#B9C1B5` |
| Accent | `#9C472E` | `#E0A287` |
| Divider | `#D6D8CD` | `#414B41` |
| Diagram surface | `#ECEEE5` | `#232C25` |

The rust accent points to actions and selected labels. Text colors must meet WCAG
AA against their surfaces. Diagram node boundaries and actionable controls need
3:1 contrast in the implementation; pale rules are decorative separators only.
Include a labeled, keyboard-accessible theme control, respect the system
preference initially, and remember an explicit selection.

## Site map

- `/` — hero, selected work, also built, experience and education, grouped skills,
  contact, and the proprietary-work notice.
- `/work/iot-telemetry/` — lead case study.
- `/work/synctube/` — personal project directly after the lead study; keep missing
  content marked TODO and do not publish unverified screenshots or links.
- `/work/redis-cache/` — cache-aside, request coalescing, version invalidation.
- `/work/auth-security/` — session lifecycle, refresh rotation, access controls.
- `/work/ai-query-assistant/` — constrained action orchestration and UI filters.
- `/work/video-pipeline/` — upload, queue, compression, delivery.
- `/work/qr-certificates/` — QR scan through certificate generation.
- `/resume.pdf` — supplied v2 until the requested v3 is provided.

The “also built” list covers search across 30+ modules, Pims product/SKU hierarchy,
and GitHub Actions deployments gated on type checks and 87 tests. Use these as
scope and implementation facts; do not turn them into invented impact metrics.

## Layout sketches

```text
HOME / DESKTOP
Name + role                         Work  About  Contact  Resume  Theme
----------------------------------------------------------------------
Positioning eyebrow                 A reading, end to end
Full-stack thinking.                [Device] → [Alert engine] → [Live UI]
Backend depth.                                  ↓
Short introduction                          [MongoDB]
Location + actions
----------------------------------------------------------------------
Focus areas
----------------------------------------------------------------------
Selected work + proprietary-code notice
01  Lead case study + summary                 Small architecture figure
02  SyncTube                                 Details / repo / demo
03… Remaining studies, in varied text rows
----------------------------------------------------------------------
Also built → experience → education → grouped skills → contact

CASE STUDY / DESKTOP
Back to work
Case title + concrete summary                 Role + stack
----------------------------------------------------------------------
The problem                         Context and constraints
----------------------------------------------------------------------
                       Architecture diagram
----------------------------------------------------------------------
Key decisions                       Decision 01       Decision 02
                                    Decision 03       Decision 04
----------------------------------------------------------------------
What I’d improve                    Honest next steps
----------------------------------------------------------------------
Next case study
```

On mobile, navigation collapses into an accessible menu, the hero stacks above
the diagram, case-study metadata follows the summary, and decision columns become
a single reading order. Diagrams get a mobile composition rather than shrinking
labels until they become unreadable.

## Interaction and implementation plan after approval

1. Build with Astro, Tailwind, MDX, and TypeScript; keep content under `/content`
   in MDX plus one typed data file. Start fully static; add a React island only
   if the chosen diagram interaction actually needs it.
2. Build semantic navigation, skip link, visible focus states, theme toggle,
   functioning email / LinkedIn / resume links, and accessible diagram summaries.
3. Hand-build SVG architecture diagrams. Animate message paths only on hover or
   keyboard focus, use transitions under 200 ms, and disable motion for reduced
   motion preferences. Present diagrams as design-level work, not product captures.
4. Add all case studies, experience, education, skills, and contact. Unknown
   “what I’d improve” sections stay TODO rather than impersonating your opinion.
5. Add a generated Open Graph image, JSON-LD Person schema, and sitemap. The
   canonical URL and sitemap host require the real deployment URL.
6. Run a local preview, capture actual 390 px and 1440 px screenshots, test keyboard
   access and navigation, and inspect text wrapping and diagram legibility.
7. Run Lighthouse and target at least 95 in performance, accessibility, best
   practices, and SEO. These scores have not been measured at the design stage.
8. Write a README with run, content editing, deployment, and all outstanding TODOs.

## Source status

At the initial design stage, the supplied v2 resume and pasted brief were available.
The user subsequently supplied the v3 resume and `PROJECT_REVIEW.md`; these are
the sources used for implementation. The review also clarified the telemetry
callback flow and the count of 87 spec files, reflected in the implemented site.
No client names, product screenshots, proprietary code, or internal URLs are used.

## Every unanswered MY DETAILS field

- **Remote preference:** yes/no.
- **GitHub:** exact profile URL.
- **Photo:** yes/no and filename if yes.
- **Currently looking for:** exact role and location preference; the mockup shows
  your verified current role instead of claiming an availability status.
- **Frontend skills actually used:** React is supported by the v2 resume;
  confirm Next.js, Tailwind, state-management tools, and any other additions.
- **SyncTube:** complete stack, repository, demo URL, screenshots, and what was
  hard. Only the Node server + Chromium extension description is supplied.
- **Personal project 2:** name, purpose, stack, repository, demo, screenshots.
- **Personal project 3:** name, purpose, stack, repository, demo, screenshots.
- **Frontend work at your job, optional:** actual dashboards, forms, charts, or
  other contributions you are permitted to describe.
- **Things to emphasize:** your priorities beyond those already in the brief.
- **Things to leave out:** anything beyond the stated confidentiality limits.

Additional content TODOs: confirmed role
and trade-offs for each secondary study; your chosen next improvements for the
non-IoT studies; canonical site URL. No invented links or improvement claims.

## Design critique

- Left-aligned, asymmetric hero with a real flow diagram; no centered slogan wall.
- Typographic hierarchy and rules replace a grid of identical rounded cards.
- Warm paper and rust avoid neon, glowing backgrounds, and blue-purple gradients.
- Case studies show architecture and trade-offs, not unverifiable outcomes.
- The mobile diagram changes arrangement instead of scaling down desktop text.
- The dark theme still needs an implementation preview and contrast checks.
- SyncTube is intentionally marked incomplete; a screenshot-led treatment must
  wait for real screenshots and links.

The user approved implementation with Next.js + TypeScript; a separate NestJS
backend can be added when a real feature requires it. See `../site/README.md` for
the current implementation and remaining TODOs.
