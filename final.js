// WHAT DO I NEED IN THE FINAL?
// Formula: (target - current * (1 - exam weight)) / exam weight.

const currentGradeInput = document.getElementById("current-grade");
const examWeightInput = document.getElementById("exam-weight");
const targetGradeInput = document.getElementById("target-grade");
const finalButton = document.getElementById("final-button");
const finalResult = document.getElementById("final-result");

finalButton.addEventListener("click", function () {
  const currentText = currentGradeInput.value.trim();
  const weightText = examWeightInput.value.trim();
  const targetText = targetGradeInput.value.trim();

  const current = Number(currentText);
  const weightPercent = Number(weightText);
  const target = Number(targetText);

  if (currentText === "" || weightText === "" || targetText === "" ||
      !Number.isFinite(current) || !Number.isFinite(weightPercent) || !Number.isFinite(target) ||
      current < 0 || current > 20 || target < 0 || target > 20 ||
      weightPercent <= 0 || weightPercent > 100) {
    showFinalMessage("Enter a current grade and target from 0 to 20, and an exam weight from 1 to 100%.", "error");
    return;
  }

  const examWeight = weightPercent / 100;
  const needed = (target - current * (1 - examWeight)) / examWeight;

  if (needed > 20) {
    showFinalMessage("This target is not achievable: you would need more than 20/20 in the exam.", "error");
  } else if (needed < 0) {
    showFinalMessage("You have already earned enough to reach your target.", "success");
  } else {
    showFinalMessage("You need " + needed.toFixed(2) + " / 20 in the final exam.", "success");
  }
});

function showFinalMessage(message, type) {
  finalResult.textContent = message;
  finalResult.className = "result show " + type;
}
