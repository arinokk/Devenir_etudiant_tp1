# Grade Calculator

**Live app:** Add your GitHub Pages URL here after publishing.

A one-page grade calculator for students using the 20-point grading scale. Grades go from 0 to 20 in steps of 0.5 (0, 0.5, 1, … 19.5, 20); any other value is rejected with a clear message. It is built with plain HTML, CSS and JavaScript. There are no frameworks, packages, logins or external services.

## Features
- **Simple average** of grades, with the number of grades, highest and lowest
- **Weighted average** using subject coefficients; add or remove subjects
- **Required final-exam grade** to reach a target, rounded up to the next 0.5 (an exact need of 14.67 means 15)
- **Pass/fail check** (10/20 is the passing threshold) with the margin above or below it
- **French mention** (Ajourné, Passable, Assez bien, Bien, Très bien) and the points needed for the next one
- Press **Enter** in any field to calculate
- Light and dark mode (follows your device setting), mobile layout and a clean print view

## Run on a laptop
1. Download or clone this repository.
2. Keep all files in the same folder.
3. Open `index.html` in a browser. No installation or build step is needed.

## Project files
- `index.html` — page structure and feature sections
- `style.css` — shared responsive design, dark mode and print styles
- `average.js` — simple average
- `weighted.js` — weighted average
- `final.js` — required final-exam grade
- `passfail.js` — pass/fail result
- `mention.js` — French mention
- `TESTING.md` — manual test cases
- `AI_USAGE.md` — AI-use disclosure
- `.github/` — pull request and issue templates

## Team contributions
- Simple average and weighted average: Mari Barsegyan
- Final exam and professional design: Arina
- HTML structure and accessibility, dark mode, print and small phones: Narine Manukyan
- French mention and pass/fail: Maria Aghajanyan
- Documentation and GitHub templates: Vahagn Zeynalyan

### GitHub profiles
- Arina: https://github.com/arinokk
- Mari Barsegyan: https://github.com/MARIBarS
- Vahagn Zeynalyan: https://github.com/VahagnZeynalyan
- Narine Manukyan: https://github.com/NarineManukyan-git
- Maria Aghajanyan: https://github.com/MariaAghajanyan

## Collaboration workflow
1. Pull the latest `main`: `git checkout main && git pull`
2. Create a branch for your change: `git checkout -b feature/short-description` (use `fix/...` for bug fixes, `docs/...` for documentation)
3. Make small commits with clear messages, e.g. `Fix pass/fail message for grades just below 10`
4. Push and open a pull request. The PR template asks what changed and how you tested it.
5. Request a review from a teammate. Merge only after approval. Do not push feature work directly to `main`.
6. Report bugs as GitHub Issues using the bug report template, and link the fixing PR with `Closes #<issue number>`.
