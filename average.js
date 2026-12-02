// SIMPLE AVERAGE
// Read grades separated by commas, validate them, and calculate their mean.

const averageInput = document.getElementById("average-input");
const averageButton = document.getElementById("average-button");
const averageResult = document.getElementById("average-result");

averageButton.addEventListener("click", function () {
  const text = averageInput.value.trim();

  if (text === "") {
    showAverageMessage("Please enter at least one grade.", "error");
    return;
  }

  const parts = text.split(",");
  const grades = parts.map(function (part) {
    return Number(part.trim());
  });

  const hasInvalidGrade = grades.some(function (grade, index) {
    return parts[index].trim() === "" || !Number.isFinite(grade) || grade < 0 || grade > 20;
  });

  if (hasInvalidGrade) {
    showAverageMessage("Enter valid grades from 0 to 20, separated by commas.", "error");
    return;
  }

  const total = grades.reduce(function (sum, grade) {
    return sum + grade;
  }, 0);

  const average = total / grades.length;
  showAverageMessage("Your average is " + average.toFixed(2) + " / 20.", "success");
});

function showAverageMessage(message, type) {
  averageResult.textContent = message;
  averageResult.className = "result show " + type;
}
