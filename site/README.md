# Gourav Singh Gangola — portfolio

A static Next.js portfolio built from the approved editorial design: warm paper,
ink, rust, serif headings, thin rules, and hand-built SVG architecture diagrams.

## Stack

- Next.js App Router + React + TypeScript in strict mode.
- Tailwind CSS 4 plus custom CSS for the editorial layout and diagrams.
- MDX case studies and one typed content data file under `/content`.
- Self-hosted Gelasio, Noto Sans, and JetBrains Mono via Fontsource packages and
  `next/font/local`, with preloads for the primary display and body fonts.
- Static export to `out/`. No database or separate API is required.

Dependency versions are captured in `package-lock.json`; use `npm ci` to reproduce
the installation. Node.js 24 is the tested development runtime.

## Run

From this directory:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. For a production build and local static preview:

```bash
npm run typecheck
npm run build
npm run preview
```

The preview server serves `out/` with gzip and correct content types, and returns
the generated 404 page for unknown paths. It is a local verification tool, not a
production backend. Set `PORT` if 3000 is occupied.

## Edit content

| File | What to edit |
| --- | --- |
| `content/profile.ts` | Identity, contact links, introduction, experience, education, skills, study summaries, and TODOs |
| `content/work/*.mdx` | Problem, role, architecture, decisions/trade-offs, and next improvements for each case study |
| `public/resume.pdf` | Replace with the latest approved resume PDF |
| `public/opengraph.png` | Share preview image, 1200 × 630 |
| `app/globals.css` | Theme tokens, typography, responsive layout, and diagram styling |
| `components/diagram.tsx` | SVG architecture diagrams and accessible text alternatives |

To add a case study, create its MDX file, add one metadata entry in
`content/profile.ts`, and register its component in `lib/studies.ts`. Static routes
and the sitemap are generated from the study metadata.

Content remains editable without changing presentation components. New study
registration is the only code step needed when adding an entirely new page.

The resume is v3. The private project review informs design-level descriptions but
is deliberately not copied into the public assets or the source repository.

## Features

- Seven case studies, with SyncTube directly after the lead IoT study.
- Experience, education, grouped skills linked to project notes, and contact.
- Light/dark themes with system preference, an explicit toggle, and persistence.
- Responsive menu, skip link, visible focus, Escape to close the menu, and
  semantic navigation and page structure.
- SVG diagrams with captions and screen-reader descriptions; message-path motion
  runs for 180 ms only on hover/focus, respecting reduced-motion preferences.
- Copy email with success/failure feedback, mailto, LinkedIn, and resume links.
- Open Graph and Twitter metadata, canonical URLs, Person JSON-LD, sitemap, robots,
  favicon, and a custom 404 page.

## Browser and Lighthouse verification

```bash
npm run preview
# In another terminal:
npm run qa
npm run lighthouse
npm run lighthouse -- --desktop
```

The QA script uses Playwright and axe to check all eight routes at 390 px and
1440 px, horizontal overflow, browser errors, light and dark accessibility, menu
behavior, keyboard skip navigation, theme persistence, clipboard feedback,
internal links, downloadable assets, and 404 handling. Screenshots and reports go
to ignored `qa/`.

Lighthouse defaults to mobile audits on the homepage and lead case study; the
`--desktop` flag uses Lighthouse's standard desktop preset. Both write HTML and
JSON reports and exit unsuccessfully if any of the four category scores is below
95. Scores measure the served production build and can vary with hardware,
network, browser version, and hosting configuration. Do not interpret the presence
of the script as evidence that the target was met; inspect the reports.

Scripts use installed Chrome, Chromium, or Brave when available. Otherwise run
`npx playwright install chromium`, or set `CHROME_PATH` to a compatible browser.
Set `QA_URL` to audit another serving origin. Test a local production build for
reproducible performance results; a private hosting login gate will affect audits.

The recorded desktop run scored **100 / 100 / 100 / 100** on both pages. The final
mobile run scored **71 / 100 / 100 / 100** on the homepage and **92 / 100 / 100 / 100**
on the lead case study (performance / accessibility / best practices / SEO).
The requested 95+ performance target is therefore **not met on the mobile preset**.
The reports show main-thread blocking as the remaining cost, with substantial
run-to-run variation on this machine. Font preloading improved discovery, and
normal anchors avoid unnecessary link prefetch/hydration. No framework scripts
were stripped and no mobile throttling settings were weakened to produce a score.
See `QA.md` for the visual review and verification limits.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin before building. The default
is the assigned private Sites URL; use the same origin for canonical metadata,
schema, and the sitemap. Changing this variable requires a rebuild.

### Vercel

Import this `site/` directory as the project root, choose Next.js, and run
`npm run build`. Keep `output: 'export'` in `next.config.mjs`. No runtime environment
secrets, database, or NestJS service are needed.

### Cloudflare Pages

Use `site/` as the root, `npm run build` as the command, and `out` as the output
directory. Set a compatible Node runtime and `NEXT_PUBLIC_SITE_URL` in the build
environment. This is static hosting, so no Next.js Worker adapter is needed.

### Sites

`.openai/hosting.json` declares the private Site identity and `out` output. The
Sites workflow handles source synchronization, packaging, versioning, and private
deployment. Preserve the project ID when updating the same Site. Public access is
a separate user choice; the initial Site stays owner-private.

## Content TODO checklist

- [x] Add the GitHub profile URL in `content/profile.ts`.
- [ ] Add exact target roles, availability, and remote/India preference; update
      the explicit contact TODO when supplied.
- [ ] Decide whether to include a photo and supply the real file if desired.
- [ ] Complete SyncTube: confirmed stack, role, repo, demo, real screenshots,
      actual message flow, difficult decisions, and improvements. No fake links
      or screenshots are used.
- [ ] Add personal projects 2 and 3 if they exist, with verified materials.
- [ ] Confirm any workplace frontend contributions and frontend tools beyond React.
- [ ] Confirm personal next-improvement notes for the cache, auth, video, and QR
      studies; their MDX files explicitly mark missing details.
- [ ] Confirm the older AI aggregation-path improvement scope before treating it
      as a personal commitment.
- [ ] Confirm QR implementation trade-offs; the supplied source establishes the
      workflow rather than code-generation or verification internals.
- [ ] Specify any additional content to emphasize or exclude.
- [ ] Set the canonical origin if moving from Sites to a custom domain/provider.

## Evidence and limits

The supplied v3 resume and project review support the work descriptions. Resume
and project-review claims are attributed to those supplied materials; the employer
codebase itself was not independently audited during this portfolio build.

- The detailed review counts **87 spec files**, not a verified count of individual
  test cases. The portfolio uses that precise wording.
- MQTT publication and the simulator’s application callback are separate paths.
  The diagrams do not claim an implemented external-device ingestion service.
- App-level org checks do not establish broker-side MQTT ACLs; ACLs are described
  as an improvement.
- React is supported as personal-project experience. SyncTube’s actual frontend
  framework is not inferred, and Next.js/Tailwind used to build this portfolio are
  not silently added as past professional skills.
- Disabled observability, conversation history, and scheduled email code are not
  presented as enabled capabilities.
- There are no invented clients, testimonials, latency gains, traffic benchmarks,
  or real-product screenshots. Work code remains proprietary.
