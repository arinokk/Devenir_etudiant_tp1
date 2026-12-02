

const passfailGradeInput = document.getElementById("passfail-grade");
const passfailButton = document.getElementById("passfail-button");
const passfailResult = document.getElementById("passfail-result");

const PASS_MARK = 10;

passfailButton.addEventListener("click", checkPassFail);


passfailGradeInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkPassFail();
  }
});

function checkPassFail() {
  const gradeText = passfailGradeInput.value.trim();
  const grade = Number(gradeText);

  if (gradeText === "" || !Number.isFinite(grade) || grade < 0 || grade > 20 || !Number.isInteger(grade * 2)) {
    showPassfailMessage("Please enter a grade from 0 to 20 in steps of 0.5 (e.g. 9.5 or 10).", "error");
    return;
  }

  if (grade >= PASS_MARK) {
    showPassfailMessage(
      "Passed! Your grade is " + grade + " / 20.",
      "success",
      (grade - PASS_MARK) + " point(s) above the passing mark of " + PASS_MARK + "/20."
    );
  } else {
    showPassfailMessage(
      "Not passed. Your grade is " + grade + " / 20.",
      "error",
      "You are " + (PASS_MARK - grade) + " point(s) away from " + PASS_MARK + "/20."
    );
  }
}


function showPassfailMessage(message, type, detail) {
  passfailResult.textContent = message;

  if (detail) {
    const detailLine = document.createElement("span");
    detailLine.className = "result-detail";
    detailLine.textContent = detail;
    passfailResult.appendChild(detailLine);
  }

  passfailResult.className = "result show " + type;
}
