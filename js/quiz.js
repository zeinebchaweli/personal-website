// Script of the quiz page

// Index of the correct radio button for questions 1 to 11 (the first button has index 0)
var answers = [0, 1, 0, 2, 1, 2, 0, 1, 2, 1, 0];

// Text of the correct answers, displayed after the quiz
var corrections = [
  "HyperText Mark-up Language",
  "<nav>",
  "<br/>",
  "href",
  "<tr>",
  "In an external .css file",
  ".style1",
  "color",
  "padding",
  "prompt()",
  "0",
  "<header>, <article> and <footer>"
];

// Returns true if at least one button of the question is checked
function isAnswered(number) {
  var buttons = document.quiz["q" + number];
  for (var j = 0; j < buttons.length; j++) {
    if (buttons[j].checked) {
      return true;
    }
  }
  return false;
}

// Returns true if the answer to the question is correct
function isCorrect(number) {
  var buttons = document.quiz["q" + number];
  if (number == 12) {
    // Checkboxes: 0, 1 and 3 must be checked, and 2 must not be checked
    return buttons[0].checked && buttons[1].checked && buttons[2].checked === false && buttons[3].checked;
  }
  // Radio buttons: arrays start at 0, so question 1 is in slot 0
  return buttons[answers[number - 1]].checked;
}

// Called by the Submit button
function correctQuiz() {
  var missing = 0;
  var score = 0;
  var list = "";
  var message = "";
  var i;

  // 1. Count the questions without an answer
  for (i = 1; i <= 12; i++) {
    if (isAnswered(i) == false) {
      missing++;
    }
  }

  // 2. Warn the visitor. If the visitor clicks Cancel, we stop here
  if (missing > 0) {
    if (confirm("Questions without an answer: " + missing + "\nDo you want to submit anyway?") == false) {
      return;
    }
  }

  // 3. Correct each question: green = correct, red = wrong
  for (i = 1; i <= 12; i++) {
    var block = document.getElementById("question" + i);
    if (isCorrect(i)) {
      score++;
      block.style.backgroundColor = "#D8F3DC";
      list = list + i + ". " + corrections[i - 1] + " (you were right)\n";
    } else {
      block.style.backgroundColor = "#FFD9D6";
      list = list + i + ". " + corrections[i - 1] + " (you were wrong)\n";
    }
  }

  // 4. Choose a message according to the score
  if (score == 12) {
    message = "Perfect!";
  } else if (score >= 8) {
    message = "Well done!";
  } else if (score >= 6) {
    message = "Not bad, keep going!";
  } else {
    message = "Read the lessons again!";
  }

  // 5. Display the score, the message and the correct answers
  document.getElementById("score").value = score + " / 12";
  document.getElementById("message").value = message;
  document.getElementById("corrections").value = list;
  alert("Your score is " + score + " / 12. " + message);
}

// Called when the form is reset: the questions become white again
function clearColours() {
  for (var i = 1; i <= 12; i++) {
    document.getElementById("question" + i).style.backgroundColor = "white";
  }
}
