# Grade Calculator

**Live app:** https://github.com/arinokk, https://github.com/MARIBarS, https://github.com/VahagnZeynalyan, https://github.com/NarineManukyan-git, https://github.com/MariaAghajanyan;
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
- Simple average, Weighted average: Mari Barsegyan
- professional design and final exam change: Arina
- Dark mode, print and small phones. HTML structure and accessibility: Narine Manukyan
- French mention, pass or fail section: Maria Aghajanyan
- Documentation and GitHub templates and shared helpers refactor: Vahagn Zeynalyan
