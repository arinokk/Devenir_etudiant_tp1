// FRENCH MENTION
// Match the grade to the French distinction ranges in the project plan.

const mentionGradeInput = document.getElementById("mention-grade");
const mentionButton = document.getElementById("mention-button");
const mentionResult = document.getElementById("mention-result");

mentionButton.addEventListener("click", function () {
  const gradeText = mentionGradeInput.value.trim();
  const grade = Number(gradeText);

  if (gradeText === "" || !Number.isFinite(grade) || grade < 0 || grade > 20) {
    showMentionMessage("Please enter a valid grade from 0 to 20.", "error");
    return;
  }

  let mention;

  if (grade < 10) {
    mention = "Ajourné";
  } else if (grade < 12) {
    mention = "Passable";
  } else if (grade < 14) {
    mention = "Assez bien";
  } else if (grade < 16) {
    mention = "Bien";
  } else {
    mention = "Très bien";
  }

  showMentionMessage("Your French mention is: " + mention + ".", "success");
});

function showMentionMessage(message, type) {
  mentionResult.textContent = message;
  mentionResult.className = "result show " + type;
}
