// PASS OR FAIL
// A final grade of 10/20 or higher is a pass.

const passfailGradeInput = document.getElementById("passfail-grade");
const passfailButton = document.getElementById("passfail-button");
const passfailResult = document.getElementById("passfail-result");

passfailButton.addEventListener("click", function () {
  const gradeText = passfailGradeInput.value.trim();
  const grade = Number(gradeText);

  if (gradeText === "" || !Number.isFinite(grade) || grade < 0 || grade > 20) {
    showPassfailMessage("Please enter a valid grade from 0 to 20.", "error");
    return;
  }

  if (grade >= 10) {
    showPassfailMessage("Passed! Your grade is " + grade.toFixed(2) + " / 20.", "success");
  } else {
    const missing = 10 - grade;
    showPassfailMessage("Not passed. You are " + missing.toFixed(2) + " point(s) away from 10/20.", "error");
  }
});

function showPassfailMessage(message, type) {
  passfailResult.textContent = message;
  passfailResult.className = "result show " + type;
}
