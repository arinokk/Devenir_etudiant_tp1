// WEIGHTED AVERAGE
// Each grade is multiplied by its coefficient.
// The result is the sum of those products divided by the sum of coefficients.
// Grades go from 0 to 20 in steps of 0.5; coefficients can be any number above 0.

const weightedRows = document.getElementById("weighted-rows");
const addSubjectButton = document.getElementById("add-subject");
const weightedButton = document.getElementById("weighted-button");
const weightedResult = document.getElementById("weighted-result");

// Counter used to give every input a unique id, so each <label> can point to its input.
let subjectCounter = 0;

// Creates one subject row (grade + coefficient + remove button) and adds it to the page.
function addSubjectRow(gradeExample, coefficientExample) {
  subjectCounter++;
  const gradeId = "weighted-grade-" + subjectCounter;
  const coefficientId = "weighted-coefficient-" + subjectCounter;

  const row = document.createElement("div");
  row.className = "weighted-row";
  row.innerHTML = `
    <div>
      <label for="${gradeId}">Grade (0–20)</label>
      <input id="${gradeId}" class="weighted-grade" type="number" min="0" max="20" step="0.5" inputmode="decimal" placeholder="e.g. ${gradeExample}">
    </div>
    <div>
      <label for="${coefficientId}">Coefficient</label>
      <input id="${coefficientId}" class="weighted-coefficient" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="e.g. ${coefficientExample}">
    </div>
    <button class="button-remove" type="button" aria-label="Remove this subject" title="Remove this subject">×</button>
  `;

  row.querySelector(".button-remove").addEventListener("click", function () {
    if (weightedRows.children.length > 1) {
      row.remove();
    } else {
      showWeightedMessage("Keep at least one subject.", "info");
    }
  });

  weightedRows.appendChild(row);
  return row;
}

// Build the starting rows with JavaScript so every row has the same features.
weightedRows.innerHTML = "";
addSubjectRow(12, 3);
addSubjectRow(16, 1);

addSubjectButton.addEventListener("click", function () {
  const row = addSubjectRow(14, 2);
  row.querySelector(".weighted-grade").focus();
});

weightedButton.addEventListener("click", calculateWeightedAverage);

// Pressing Enter in any grade or coefficient input runs the calculation.
weightedRows.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && event.target.tagName === "INPUT") {
    calculateWeightedAverage();
  }
});

function calculateWeightedAverage() {
  const rows = weightedRows.querySelectorAll(".weighted-row");

  let weightedTotal = 0;
  let coefficientTotal = 0;

  for (let i = 0; i < rows.length; i++) {
    const gradeText = rows[i].querySelector(".weighted-grade").value.trim();
    const coefficientText = rows[i].querySelector(".weighted-coefficient").value.trim();
    const grade = Number(gradeText);
    const coefficient = Number(coefficientText);

    if (gradeText === "" || coefficientText === "" ||
        !Number.isFinite(grade) || grade < 0 || grade > 20 || !Number.isInteger(grade * 2) ||
        !Number.isFinite(coefficient) || coefficient <= 0) {
      showWeightedMessage("Subject " + (i + 1) + ": enter a grade from 0 to 20 in steps of 0.5 and a coefficient greater than 0.", "error");
      return;
    }

    weightedTotal += grade * coefficient;
    coefficientTotal += coefficient;
  }

  if (rows.length === 0) {
    showWeightedMessage("Add at least one subject.", "error");
    return;
  }

  const result = weightedTotal / coefficientTotal;
  showWeightedMessage(
    "Your weighted average is " + result.toFixed(2) + " / 20.",
    "success",
    rows.length + " subject(s) · total coefficient " + coefficientTotal
  );
}

// Shows the main message and, optionally, a smaller second line of details.
function showWeightedMessage(message, type, detail) {
  weightedResult.textContent = message;

  if (detail) {
    const detailLine = document.createElement("span");
    detailLine.className = "result-detail";
    detailLine.textContent = detail;
    weightedResult.appendChild(detailLine);
  }

  weightedResult.className = "result show " + type;
}
