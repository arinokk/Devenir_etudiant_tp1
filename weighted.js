// WEIGHTED AVERAGE
// Each grade is multiplied by its coefficient.
// The result is the sum of those products divided by the sum of coefficients.

const weightedRows = document.getElementById("weighted-rows");
const addSubjectButton = document.getElementById("add-subject");
const weightedButton = document.getElementById("weighted-button");
const weightedResult = document.getElementById("weighted-result");

addSubjectButton.addEventListener("click", function () {
  const row = document.createElement("div");
  row.className = "weighted-row";
  row.innerHTML = `
    <div>
      <label>Grade (0–20)</label>
      <input class="weighted-grade" type="number" min="0" max="20" step="0.01" placeholder="e.g. 14">
    </div>
    <div>
      <label>Coefficient</label>
      <input class="weighted-coefficient" type="number" min="0.01" step="0.01" placeholder="e.g. 2">
    </div>
  `;
  weightedRows.appendChild(row);
});

weightedButton.addEventListener("click", function () {
  const gradeInputs = weightedRows.querySelectorAll(".weighted-grade");
  const coefficientInputs = weightedRows.querySelectorAll(".weighted-coefficient");

  let weightedTotal = 0;
  let coefficientTotal = 0;

  for (let i = 0; i < gradeInputs.length; i++) {
    const gradeText = gradeInputs[i].value.trim();
    const coefficientText = coefficientInputs[i].value.trim();
    const grade = Number(gradeText);
    const coefficient = Number(coefficientText);

    if (gradeText === "" || coefficientText === "" ||
        !Number.isFinite(grade) || grade < 0 || grade > 20 ||
        !Number.isFinite(coefficient) || coefficient <= 0) {
      showWeightedMessage("For every subject, enter a grade from 0 to 20 and a coefficient greater than 0.", "error");
      return;
    }

    weightedTotal += grade * coefficient;
    coefficientTotal += coefficient;
  }

  if (coefficientTotal === 0) {
    showWeightedMessage("Add at least one subject.", "error");
    return;
  }

  const result = weightedTotal / coefficientTotal;
  showWeightedMessage("Your weighted average is " + result.toFixed(2) + " / 20.", "success");
});

function showWeightedMessage(message, type) {
  weightedResult.textContent = message;
  weightedResult.className = "result show " + type;
}
