# Portfolio QA report

The results below are generated from the Playwright report. Do not edit them by hand. To update this file, see "Test" in the README.

## Results

| Suite | Run on | Passed | Tests |
|---|---|---|---|
| Website, desktop | 17 December 2026 | 29 | 29 |
| Website, mobile | 17 December 2026 | 29 | 29 |
| TaskFlow 1.0.0 | 17 December 2026 | 28 | 35 |
| TaskFlow 1.1.0 | 17 December 2026 | 35 | 35 |

TaskFlow 1.0.0 contains seven defects on purpose, so seven of its tests are expected to fail. The website was tested at 1366 × 820 and with a Pixel 7 profile, in Chromium.

## Website tests

| Test | Desktop | Mobile |
|---|---|---|
| the theme can be switched both ways and survives a refresh and navigation | Passed | Passed |
| the theme follows a change of the system setting until one is chosen | Passed | Passed |
| the language can be switched both ways and survives a refresh and navigation | Passed | Passed |
| switching the language keeps the project page | Passed | Passed |
| switching the language keeps filters and search text | Passed | Passed |
| messages of the data checker and the demo are translated | Passed | Passed |
| a saved language is shown without a flash of English | Passed | Passed |
| every page is translated, without errors or overflow | Passed | Passed |
| no automated accessibility violations in Indonesian | Passed | Passed |
| all internal links and downloads exist | Passed | Passed |
| links to a section on a page have a target | Passed | Passed |
| every page has one heading, a title, a description and no errors or overflow | Passed | Passed |
| no automated accessibility violations in the light theme | Passed | Passed |
| no automated accessibility violations in the dark theme | Passed | Passed |
| the navigation opens every page and marks it | Passed | Passed |
| the theme follows the system until the visitor chooses one | Passed | Passed |
| the saved theme is applied before the page is drawn | Passed | Passed |
| choosing a role filters the evidence list | Passed | Passed |
| projects can be searched and filtered | Passed | Passed |
| documents can be searched and downloaded | Passed | Passed |
| certificates without a file do not offer a download | Passed | Passed |
| the CV and workbook download as valid files | Passed | Passed |
| contact links have the correct destinations | Passed | Passed |
| the data checker cleans, filters and sorts records | Passed | Passed |
| the data entry form rejects a duplicate and accepts a valid record | Passed | Passed |
| test cases can be filtered by build and status | Passed | Passed |
| the introduction can be read in Indonesian | Passed | Passed |
| the keyboard can skip to the content and follow a link | Passed | Passed |
| an unknown address shows the not-found page | Passed | Passed |

## Failures in this run

None.

## Problems found and fixed during development

| Problem | Found by | Fix |
|---|---|---|
| A link in the demo sometimes did nothing. Prefetch files had the wrong names in builds made on Windows. | Repeated TaskFlow tests | `scripts/fix-export.mjs` corrects the names after each build |
| The user manual PDF showed empty boxes instead of screenshots. | Opening the PDF | The PDFs are created after the images are in the build. A missing image now stops the script |
| Wide diagrams were cut off at a width of 1366 pixels. | Looking at the page | Diagrams shrink to fit, and the contents list appears only on wider screens |
| The Issues column of the data checker was outside the visible area. | Looking at the page | The column is now next to the record ID |
| The sidebar was not a landmark for screen readers. | Accessibility scan | The sidebar is now a header element |

## Not tested

- Firefox, Safari and real mobile devices.
- A screen reader. The automated scan finds only some accessibility problems.
- Whether LinkedIn opens the profile for visitors who are not signed in.
- The site on its public address, because it has not been published.
