// SIMPLE AVERAGE
// Read grades separated by commas, validate them, and calculate their mean.
// Grades go from 0 to 20 in steps of 0.5 (0, 0.5, 1, ... 19.5, 20).

const averageInput = document.getElementById("average-input");
const averageButton = document.getElementById("average-button");
const averageResult = document.getElementById("average-result");

averageButton.addEventListener("click", calculateAverage);

// Pressing Enter inside the input runs the calculation too.
averageInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculateAverage();
  }
});

function calculateAverage() {
  // A trailing comma ("12, 15, 9,") is a common typo, so we remove it first.
  const text = averageInput.value.trim().replace(/,\s*$/, "");

  if (text === "") {
    showAverageMessage("Please enter at least one grade.", "error");
    return;
  }

  const parts = text.split(",").map(function (part) {
    return part.trim();
  });
  const grades = parts.map(Number);

  const hasInvalidGrade = grades.some(function (grade, index) {
    // grade * 2 is a whole number only for multiples of 0.5 (12 → 24, 12.5 → 25, 12.3 → 24.6)
    return parts[index] === "" || !Number.isFinite(grade) || grade < 0 || grade > 20 ||
      !Number.isInteger(grade * 2);
  });

  if (hasInvalidGrade) {
    showAverageMessage("Enter grades from 0 to 20 in steps of 0.5 (e.g. 12, 12.5), separated by commas.", "error");
    return;
  }

  const total = grades.reduce(function (sum, grade) {
    return sum + grade;
  }, 0);

  const average = total / grades.length;
  const highest = Math.max(...grades);
  const lowest = Math.min(...grades);

  showAverageMessage(
    "Your average is " + average.toFixed(2) + " / 20.",
    "success",
    grades.length + " grade(s) · highest " + highest + " · lowest " + lowest
  );
}

// Shows the main message and, optionally, a smaller second line of details.
function showAverageMessage(message, type, detail) {
  averageResult.textContent = message;

  if (detail) {
    const detailLine = document.createElement("span");
    detailLine.className = "result-detail";
    detailLine.textContent = detail;
    averageResult.appendChild(detailLine);
  }

  averageResult.className = "result show " + type;
}
