# Khofifah Dharmasari: portfolio

A static portfolio for technical writing, QA and data roles. Every claim links to a sample that a recruiter can open. The samples use TaskFlow, a fictional task manager that is included in the site.

Built with Next.js, TypeScript and plain CSS. No server, database, login or tracking.

## Start

You need Node.js 22.18 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

To see the production version:

```bash
npm run build      # writes the site to out/
npm start          # http://localhost:4173
```

## Update the content

| What to change | File |
|---|---|
| Name, introduction, email, LinkedIn, GitHub, review sign-off | `src/content/site.ts` |
| Work history, skills, certificates, claims on the home page | `src/content/profile.ts` |
| Case studies | `src/content/projects.ts` |
| Document samples | `src/content/docs/` |
| Test cases and bug reports | `src/content/qa/` |
| Results of manual tests | `src/content/qa/manual-results.ts` |
| Indonesian introduction | `src/components/AboutIntro.tsx` |
| All other Indonesian text | `src/content/i18n/` |

The CV is the page `/cv`, made from `site.ts` and `profile.ts`. After a content change, recreate the PDFs, the CV and the workbook:

```bash
npm run build
npm run assets
```

### Two languages

The English text in the content files is also the key for its translation. After you change or add English text, add the same text with its Indonesian version in `src/content/i18n/`. `npm run build` prints `[i18n] No Indonesian text for ...` for each missing entry and shows the English text until it is added.

Text with changing values uses the `m` tag, for example ``m`${n} tests passed` ``. Its key is `"{0} tests passed"`. The PDFs and the workbook are in English only.

### Add a certificate

1. Make a copy without ID numbers, scores you do not want to publish, or other private data.
2. Put it in `public/files/`.
3. Set `file: "/files/your-file.pdf"` for that certificate in `src/content/profile.ts`.

The download button appears after the next build. Without a file, the page says that the certificate has not been added yet.

## Test

Install the test browser once with `npx playwright install chromium`. Tests use the production build, so run `npm run build` first.

| Command | What it does |
|---|---|
| `npm test` | TaskFlow 1.1.0 and the website |
| `npm run test:taskflow` | TaskFlow 1.1.0. All tests should pass |
| `npm run test:taskflow:defects` | TaskFlow 1.0.0. **Seven tests fail on purpose** |
| `npm run test:site` | Website on desktop and mobile sizes |
| `npm run report` | Opens the last HTML report |
| `npm run lint`, `npm run typecheck` | Code checks |

To show new results on the site:

```bash
npx playwright test     # all four groups. Ends with an error because of the seven planned failures
npm run results         # reads the report. Only the groups in that run are replaced
npm run assets          # updates the PDFs and builds the site
```

Results are never typed in by hand. The latest website results are in [docs/PORTFOLIO_QA_REPORT.md](docs/PORTFOLIO_QA_REPORT.md).

## Structure

```text
src/app/(site)/     Portfolio pages
src/app/(demo)/     TaskFlow routes
src/components/     Layout, filters, document and diagram rendering
src/content/        All text and data
src/lib/            Results, data checks, theme, language, page metadata
src/taskflow/       TaskFlow demo
tests/taskflow/     Tests for the demo, one for each automated test case
tests/site/         Tests for the website
scripts/            Workbook, screenshots, PDFs, results and local server
public/files/       Generated downloads
```

## Publish

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Note on AI

The site and its samples were created with AI coding tools. Every sample shows its review as open until `signOff` is set in `src/content/site.ts`. Set it only after reading and checking all samples.
