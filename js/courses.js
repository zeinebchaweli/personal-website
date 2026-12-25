// Script of the courses page

// Calculates the average: project 30% + exam 70%
function calculateGrade() {
  // The value of a text field is a string: parseFloat converts it into a number
  var project = parseFloat(document.grades.project.value);
  var exam = parseFloat(document.grades.exam.value);

  if (isNaN(project) || isNaN(exam)) {
    alert("Please enter two numbers.");
  } else if (project < 0 || project > 20 || exam < 0 || exam > 20) {
    alert("The grades must be between 0 and 20.");
  } else {
    var average = project * 0.3 + exam * 0.7;
    // Rounds to 2 decimals: 13.456 -> 1345.6 + 0.5 -> 1346 -> 13.46
    average = parseInt(average * 100 + 0.5) / 100;
    document.getElementById("average").value = average;
  }
}
