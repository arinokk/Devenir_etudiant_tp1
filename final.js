// WHAT DO I NEED IN THE FINAL?
// Formula: (target - current * (1 - exam weight)) / exam weight.
// Grades go from 0 to 20 in steps of 0.5, so the required exam grade is
// rounded UP to the next 0.5 (an exact need of 14.67 means you must get 15).

const currentGradeInput = document.getElementById("current-grade");
const examWeightInput = document.getElementById("exam-weight");
const targetGradeInput = document.getElementById("target-grade");
const finalButton = document.getElementById("final-button");
const finalResult = document.getElementById("final-result");

finalButton.addEventListener("click", calculateRequiredGrade);

// Pressing Enter in any of the three inputs runs the calculation.
[currentGradeInput, examWeightInput, targetGradeInput].forEach(function (input) {
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      calculateRequiredGrade();
    }
  });
});

// Rounds UP to the next multiple of 0.5 (14.1 → 14.5, 14.67 → 15, 15 stays 15).
// The tiny 1e-9 stops floating-point noise (15.000000000000002) from adding an extra 0.5.
function roundUpToHalf(value) {
  return Math.ceil(value * 2 - 1e-9) / 2;
}

// A grade is valid if it is between 0 and 20 and a multiple of 0.5.
function isValidGrade(grade) {
  return Number.isFinite(grade) && grade >= 0 && grade <= 20 && Number.isInteger(grade * 2);
}

function calculateRequiredGrade() {
  const currentText = currentGradeInput.value.trim();
  const weightText = examWeightInput.value.trim();
  const targetText = targetGradeInput.value.trim();

  const current = Number(currentText);
  const weightPercent = Number(weightText);
  const target = Number(targetText);

  if (currentText === "" || weightText === "" || targetText === "" ||
      !isValidGrade(current) || !isValidGrade(target) ||
      !Number.isFinite(weightPercent) || weightPercent <= 0 || weightPercent > 100) {
    showFinalMessage("Enter a current grade and target from 0 to 20 in steps of 0.5, and an exam weight above 0 and up to 100%.", "error");
    return;
  }

  const examWeight = weightPercent / 100;
  const needed = (target - current * (1 - examWeight)) / examWeight;
  const neededGrade = roundUpToHalf(needed);

  if (neededGrade > 20) {
    showFinalMessage(
      "This target is not achievable: you would need more than 20/20 in the exam.",
      "error",
      "Required: " + needed.toFixed(2) + " / 20. Try a lower target."
    );
  } else if (needed <= 0) {
    showFinalMessage(
      "You have already earned enough to reach your target.",
      "success",
      "Even with 0/20 in the exam, your final grade would be " + (current * (1 - examWeight)).toFixed(2) + " / 20."
    );
  } else {
    showFinalMessage(
      "You need at least " + neededGrade + " / 20 in the final exam.",
      "success",
      "Exact value " + needed.toFixed(2) + ", rounded up to the next 0.5 · exam weight " + weightPercent + "%"
    );
  }
}

// Shows the main message and, optionally, a smaller second line of details.
function showFinalMessage(message, type, detail) {
  finalResult.textContent = message;

  if (detail) {
    const detailLine = document.createElement("span");
    detailLine.className = "result-detail";
    detailLine.textContent = detail;
    finalResult.appendChild(detailLine);
  }

  finalResult.className = "result show " + type;
}

