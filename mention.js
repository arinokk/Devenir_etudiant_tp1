

const mentionGradeInput = document.getElementById("mention-grade");
const mentionButton = document.getElementById("mention-button");
const mentionResult = document.getElementById("mention-result");

const MENTIONS = [
  { min: 16, name: "TrÃ¨s bien", meaning: "very good" },
  { min: 14, name: "Bien", meaning: "good" },
  { min: 12, name: "Assez bien", meaning: "fairly good" },
  { min: 10, name: "Passable", meaning: "pass" },
  { min: 0, name: "AjournÃ©", meaning: "not passed" }
];

mentionButton.addEventListener("click", showMention);

mentionGradeInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    showMention();
  }
});

function showMention() {
  const gradeText = mentionGradeInput.value.trim();
  const grade = Number(gradeText);

  if (gradeText === "" || !Number.isFinite(grade) || grade < 0 || grade > 20 || !Number.isInteger(grade * 2)) {
    showMentionMessage("Please enter a grade from 0 to 20 in steps of 0.5 (e.g. 13 or 13.5).", "error");
    return;
  }

  const index = MENTIONS.findIndex(function (mention) {
    return grade >= mention.min;
  });
  const mention = MENTIONS[index];
  const nextMention = MENTIONS[index - 1]; 

  let detail;
  if (nextMention) {

    detail = (nextMention.min - grade) + " more point(s) to reach " + nextMention.name + ".";
  } else {
    detail = "This is the highest mention.";
  }

  const type = mention.min < 10 ? "error" : "success";
  showMentionMessage("Your French mention is: " + mention.name + " (" + mention.meaning + ").", type, detail);
}


function showMentionMessage(message, type, detail) {
  mentionResult.textContent = message;

  if (detail) {
    const detailLine = document.createElement("span");
    detailLine.className = "result-detail";
    detailLine.textContent = detail;
    mentionResult.appendChild(detailLine);
  }

  mentionResult.className = "result show " + type;
}
