# AI Usage Disclosure

This file records how AI tools were used in the Grade Calculator project, which prompts mattered, and what each team member reviewed or corrected. Every member is responsible for understanding and being able to explain the code in their own parts.

## Tools used

| Tool | Used for |
|---|---|
| ChatGPT (GPT-6) | First version of the HTML, CSS, JavaScript and documentation |
| Claude (Anthropic, Claude Opus 5.5) | Code review of the whole project and drafting the improvements, split into parts for each member |

## Summary by member

| Member | Parts | Files |
|---|---|---|
| Mari Barsegyan | 1 Simple average · 2 Weighted average | `average.js`, `weighted.js` |
| Arina | 3 Final exam · 4 Professional design | `final.js`, `style.css` |
| Maria Aghajanyan | 5 French mention · 6 Pass/fail | `mention.js`, `passfail.js` |
| Narine | 7 HTML structure · 8 Dark mode, print, small phones | `index.html`, `style.css` |
| Vahagn Zeynalyan | 9 Documentation and GitHub templates | `README.md`, `TESTING.md`, `AI_USAGE.md`, `.github/`, `.gitignore`, `.editorconfig` |

---

## Mari Barsegyan — Parts 1 and 2

### Part 1: Simple average (`average.js`)
**Prompt (summary):** Validate a comma-separated list of grades before calculating the average. Grades must be from 0 to 20 in steps of 0.5. Letters and symbols are errors. Two commas in a row (`12,,15`) are an error because a grade is missing. A trailing comma (`12, 15, 9,`) is ignored as a common typo, and extra spaces are ignored. Keep the code simple, comment the important lines, and explain how it works.

**Key result:**
```js
// grade * 2 is a whole number only for multiples of 0.5 (12 → 24, 12.5 → 25, 12.3 → 24.6)
return parts[index] === "" || !Number.isFinite(grade) || grade < 0 || grade > 20 ||
  !Number.isInteger(grade * 2);
```

### Part 2: Weighted average (`weighted.js`)
**Prompt (summary):** Write `calculateWeightedAverage`. Check each subject row in turn. Stop at the first invalid row (empty value, letters, grade outside 0–20 or not a multiple of 0.5, coefficient 0 or negative) and show an error naming the subject. Otherwise return the weighted average to 2 decimals, with a detail line giving the number of subjects and the total coefficient. Use the existing `showWeightedMessage` function.

**Key result:** a loop over the rows that adds `grade × coefficient` to one total and the coefficient to another, divides the two at the end, and returns early with "Subject N: …" on the first invalid row.

**Review and testing:**
- Simple average: `12, 15, 9` gives 12.00; `12, 15, 9,` (trailing comma) gives the same result; `12.5, 13` gives 12.75; `12.3, 15`, `12,,9`, `12, abc` and `25, 10` each show an error.
- Weighted average: grades 12 and 16 with coefficients 3 and 1 give 13.00; a grade of 16.25 or a coefficient of 0 shows an error naming that subject; "+ Add subject" adds a row and × removes it; the last row cannot be removed.
- Checked that pressing Enter gives the same result as clicking the button in both calculators.

---

## Arina — Parts 3 and 4

### Part 3: Final exam (`final.js`)
**Prompt (summary):** Round the required exam grade up to the next 0.5. Accept only grades in steps of 0.5. Make the error message match the code. Let Enter run the calculation. Keep the code simple and commented.

**Changes:**
| Area | Before | After |
|---|---|---|
| Rounding | `needed.toFixed(2)` → 14.67 | `Math.ceil(value * 2 - 1e-9) / 2` → 15 |
| Grade check | any decimal accepted | `Number.isInteger(grade * 2)` |
| Error message | "exam weight from 1 to 100%" | "exam weight above 0 and up to 100%" |
| Impossible check | `needed > 20` | `neededGrade > 20` (rounded value) |
| Enter key | not supported | runs the calculation |

**What I checked:**
- Floating-point results such as 15.000000000000002 would round up to 15.5. The `- 1e-9` prevents this.
- The grade must round up, not to the nearest value: someone who needs 14.67 and scores 14.5 misses the target.
- Test: current 8, weight 30%, target 10 gives 15, which is correct.

### Part 4: Professional design (`style.css`)
**Prompt (summary):** Make the stylesheet look more professional. Remove the decorative circles, the blurred background and the hover jump on cards. Move every colour into a CSS variable. Make the text larger and the grey text darker. Add styles for the quick links, the × remove button and a second result line. Use plain CSS with comments.

**Changes:**
- All colours are CSS variables (e.g. `--muted: #676176; color: var(--muted);`).
- The grey text changed from `#827d91` / `#9992a4` to `#676176`, which passes WCAG AA (at least 4.5:1).
- The decorative circles and the card hover movement were removed. Results now have a coloured bar on the left.
- Larger text: body 15px, labels 13px, buttons 14px (before: labels 12px, hints 11px, buttons 12px).
- New styles: `.section-nav`, `.button-remove`, `.result-detail`.
- The weighted row grid changed from `1fr 1fr` to `1fr 1fr auto` to make room for the × button.

**What I checked:** the contrast of the grey text; that the cards no longer move (they are not clickable); that the × button lines up with the inputs (`align-items: end`); and the layout on a small screen.

---

## Maria Aghajanyan — Parts 5 and 6

### Part 5: French mention (`mention.js`)
**Prompt (summary):** Write `showMention`. Read the grade, trim whitespace, and reject blank values. Accept only numbers from 0 to 20 in steps of 0.5. Otherwise show "Please enter a grade from 0 to 20 in steps of 0.5 (e.g. 13 or 13.5)." and stop. Also write `showMentionMessage`, which puts the message in the result box and adds an optional detail line in the `result-detail` style.

**Key result:**
``` js
if (gradeText === "" || !Number.isFinite(grade) || grade < 0 || grade > 20 || !Number.isInteger(grade * 2)) {
  showMentionMessage("Please enter a grade from 0 to 20 in steps of 0.5 (e.g. 13 or 13.5).", "error");
  return;
}
```

### Part 6: Pass/fail (`passfail.js`)
**Prompt (summary):** Write `checkPassFail`. Validate the grade (0–20, steps of 0.5). Compare it with `PASS_MARK`. At or above the mark, show "Passed! Your grade is [grade] / 20." with the points above it. Below the mark, show "Not passed. Your grade is [grade] / 20." with the points still missing.

**Key result:** accepting only real grades removes the earlier bug where `9.996` failed but the message said "0.00 point(s) away". Because every grade is a multiple of 0.5, `PASS_MARK - grade` is always exact.

**Review and testing:**
- Mention: 13 gives Assez bien (1 more point to Bien), 13.5 gives Assez bien (0.5 more point), 16 and 18 give Très bien (highest mention), 9 gives Ajourné in red; 13.2 and 21 show an error.
- Pass/fail: 10 passes (0 points above), 12.5 passes (2.5 above), 9.5 fails (0.5 away), 8.5 fails (1.5 away); 9.996 and an empty field show an error.
- Checked that the mention order matters: `findIndex` stops at the first match, so the list must go from highest to lowest.

---

## Narine — Parts 7 and 8

### Part 7: HTML structure and accessibility (`index.html`)
**Prompt (summary), for the "What do I need in the final?" section:**
1. **Structure:** a calculator card with the id `final`, the number 03, a title and a short description, matching the other sections.
2. **Inputs:** current semester grade and desired final grade (0–20, step 0.5); exam weight (0.01–100%, step 0.01); each with an example placeholder.
3. **Button:** "Calculate required exam grade".
4. **Logic:** required exam grade = (target − current × (1 − weight/100)) / (weight/100). Report when the target cannot be reached (above 20) or is already reached (0 or below), and validate every input.
5. **Result:** shown below the button in `#final-result`, easy to read, and updated on each calculation.
6. **Accessibility:** a label for every input, usable on mobile, `aria-live="polite"` so screen readers announce results, and full keyboard access.
7. **General:** keep the existing design and features, with clean and maintainable code.

**Key result:**
```html
<input id="current-grade" type="number" inputmode="decimal" min="0" max="20" step="0.5" placeholder="e.g. 8">
<input id="exam-weight" type="number" inputmode="decimal" min="0.01" max="100" step="0.01" placeholder="e.g. 50">
<input id="target-grade" type="number" inputmode="decimal" min="0" max="20" step="0.5" placeholder="e.g. 10">
<p id="final-result" class="result" aria-live="polite"></p>
```
Each input has a matching `<label for="…">`. `step="0.5"` limits the arrow keys and spinner to real grades, and `inputmode="decimal"` opens a number keyboard on phones. The calculation itself is in `final.js` (Part 3).

### Part 8: Dark mode, print and small phones (`style.css`)
**Prompt (summary):**
1. **Dark mode:** switch automatically when the device uses dark mode, with a dark purple background, light purple text and a purple accent.
2. **Light and dark support:** every element must be readable in both modes.
3. **Print:** hide the buttons, navigation, footer and shadows, and keep the intro and calculator cards from breaking across pages.
4. **Mobile:** below 650px, inputs must use at least 16px text, controls must be easy to use, and there must be no horizontal scrolling.
5. **General:** clean, maintainable code that keeps all existing features.

**Key result:** a `@media (prefers-color-scheme: dark)` block that only redefines the colour variables from Part 4, a `@media print` block, and mobile rules (`font-size: 16px` on inputs below 650px; a stacked weighted row below 380px).

**Review and testing:**
- Each quick link scrolls to the right calculator, and the arrow keys change grade fields by 0.5.
- Switched the operating system to dark mode and reloaded: all text, inputs, buttons and result boxes stay readable.
- Print preview hides the buttons, navigation and footer, and no calculator card is cut between pages.
- In a phone-width window (375px) nothing scrolls sideways, and the weighted rows and × buttons still fit.

---

## Vahagn Zeynalyan — Part 9: Documentation and GitHub templates

**Prompt (summary):** Review the project, make the code better, simpler and more professional, and split the improvements into 10 parts so each team member makes 2 changes. Part 9 covered the documentation and the GitHub setup.

**What the AI produced for Part 9:**
- `README.md`: the 0.5-step rule, an updated feature list and a step-by-step collaboration workflow.
- `TESTING.md`: a test table rewritten for the 0.5-step rule (35 cases) and a list of the bugs found during review.
- `.github/pull_request_template.md` and `.github/ISSUE_TEMPLATE/bug_report.md`.
- `.gitignore` and `.editorconfig`.

**Problem solved: a wrong expected result in `TESTING.md`.**
The original test table contained:

| Input | Expected (old) |
|---|---|
| current 15, exam weight 50%, target 10 | Already enough |

This is incorrect. With 0 in the exam, the final grade is 15 × (1 − 0.5) = 7.5, which is below 10. The student still needs:

```
(10 − 15 × 0.5) / 0.5 = (10 − 7.5) / 0.5 = 5 / 20
```

The row was corrected to "Need 5 / 20". A real "already enough" case was added: current 18, exam weight 20% → 18 × 0.8 = 14.4 ≥ 10.

**What I checked:** I verified the calculation above by hand. I created the new files on GitHub through the web interface, and I reviewed the README workflow against how our team actually uses branches and pull requests.

---

## Team statement
AI was used as an assistant for writing and reviewing code. Every change was submitted through a separate branch and pull request and reviewed by another team member before merging. Each member can explain the code in their parts.
