# Manual testing

Run the app by opening `index.html` in a browser. Record the tester, date, actual outcome and any bugs fixed before submission.

| Feature | Input | Expected result |
|---|---|---|
| Simple average | `12, 15, 9` | `12.00 / 20` |
| Simple average | `12, 15, 9,` (trailing comma) | `12.00 / 20` |
| Simple average | `12.5, 13` | `12.75 / 20` (averages can have any decimals) |
| Simple average | `12.3, 15` | Validation error (not a 0.5 step) |
| Simple average | empty input | Clear validation error |
| Simple average | `12, abc, 9` | Clear validation error |
| Simple average | `25, 10` | Clear validation error |
| Simple average | press Enter in the input | Same as clicking the button |
| Weighted average | grades `12`, `16`; coefficients `3`, `1` | `13.00 / 20` |
| Weighted average | grade `12.25` | Error names that subject (not a 0.5 step) |
| Weighted average | coefficient `0` | Clear validation error |
| Weighted average | click `+ Add subject` | A new grade/coefficient row appears |
| Weighted average | click `×` on a row | That row is removed |
| Weighted average | click `×` when only one row is left | Info message, row stays |
| Weighted average | subject 2 left empty | Error names "Subject 2" |
| Final exam | current `8`, weight `50`, target `10` | Need `12 / 20` |
| Final exam | current `8`, weight `30`, target `10` | Need `15 / 20` (exact 14.67, rounded up to the next 0.5) |
| Final exam | current `11`, weight `40`, target `12` | Need `13.5 / 20` (exact 13.50) |
| Final exam | current `15`, weight `50`, target `10` | Need `5 / 20` (15 × 50% = 7.5, still short of 10) |
| Final exam | current `18`, weight `20`, target `10` | Already enough (18 × 80% = 14.4) |
| Final exam | current `0`, weight `50`, target `10` | Need `20 / 20` (exactly reachable) |
| Final exam | current `8`, weight `20`, target `15` | Unachievable (more than 20 needed) |
| Final exam | current `8.3` | Validation error (not a 0.5 step) |
| Pass/fail | `10` | Passed; `0` point(s) above |
| Pass/fail | `8.5` | Not passed; `1.5` point(s) away |
| Pass/fail | `9.5` | Not passed; `0.5` point(s) away |
| Pass/fail | `9.996` | Validation error (not a 0.5 step) |
| Mention | `13` | Assez bien; `1` more point(s) to reach Bien |
| Mention | `13.5` | Assez bien; `0.5` more point(s) to reach Bien |
| Mention | `16` | Très bien; highest mention |
| Mention | `9` | Ajourné (shown in red) |
| Mention | `13.2` | Validation error (not a 0.5 step) |
| Layout | phone-width window (≤ 650px) | Single column, nothing cut off |
| Layout | device in dark mode | Dark theme, all text readable |
| Layout | browser Print preview | No buttons/footer, cards readable |
| All features | blank, letters, negative values, values above 20, values not in steps of 0.5 | Validation error |

## Bugs found and fixed
These were found during code review (not yet confirmed by a tester — confirm each one and add anything found while testing):
- Grades were accepted with any decimals (e.g. `12.37`), but real grades only go in steps of 0.5. Every grade input now checks this (`Number.isInteger(grade * 2)`) and the number inputs use `step="0.5"`.
- Pass/fail: `9.996` failed but the message said: "You are 0.00 point(s) away from 10/20". Such values are now rejected, so the message is always exact (`passfail.js`).
- Final exam: the required grade was shown with 2 decimals (e.g. `14.67`), which is not a grade anyone can get, and normal rounding could even show less than needed. It is now rounded up to the next 0.5 (`final.js`).
- Final exam: the error message said "1 to 100%" but `0.5%` was accepted. Message corrected (`final.js`).
- TESTING.md itself: the row "current `15`, weight `50`, target `10` → Already enough" was wrong. 15 × 50% = 7.5, so `5 / 20` is still needed. Row corrected and a real "already enough" case added.
- Weighted average: labels in the subject rows were not linked to their inputs (screen readers could not name them). Each input now has an id and a matching `for` (`weighted.js`).
- Design: grey helper text (`#827d91` and `#9992a4`) did not meet the WCAG AA contrast ratio on white. Darkened (`style.css`).

## Test record
- Tester: Vahagn Zeynalyan
- Date: 02.12.26
- Browser/device: laptop, Smartphone  
- Result: The application is working well; no further bugs were found.
