# Manual testing

Run the app by opening `index.html` in a browser. Record the tester, date, actual outcome and any bugs fixed before submission.

| Feature | Input | Expected result |
|---|---|---|
| Simple average | `12, 15, 9` | `12.00 / 20` |
| Simple average | empty input | Clear validation error |
| Simple average | `12, abc, 9` | Clear validation error |
| Simple average | `25, 10` | Clear validation error |
| Weighted average | grades `12`, `16`; coefficients `3`, `1` | `13.00 / 20` |
| Weighted average | coefficient `0` | Clear validation error |
| Weighted average | click `+ Add subject` | A new grade/coefficient row appears |
| Final exam | current `8`, weight `50`, target `10` | Need `12.00 / 20` |
| Final exam | current `15`, weight `50`, target `10` | Already enough |
| Final exam | current `8`, weight `20`, target `15` | Unachievable (more than 20 needed) |
| Pass/fail | `10` | Passed |
| Pass/fail | `8.5` | Not passed; short by `1.50` |
| Mention | `13` | Assez bien |
| Mention | `16` | Très bien |
| Mention | `9` | Ajourné |
| All features | blank, letters, negative values, values above 20 | Validation error |

## Bugs found and fixed
- [Add the real bugs found during testing and explain the fix. Do not claim bugs were found if none were found.]

## Test record
- Tester:
- Date:
- Browser/device:
- Result:
