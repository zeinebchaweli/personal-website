// Script of the testimonial page

// Displays the testimonial written by the visitor
function showTestimonial() {
  var visitor = document.opinion.visitor.value;
  var rating = parseInt(document.opinion.rating.value);
  var comment = document.opinion.comment.value;

  if (visitor == "" || comment == "") {
    alert("Please enter your name and your opinion.");
  } else if (isNaN(rating) || rating < 1 || rating > 5) {
    alert("The rating must be between 1 and 5.");
  } else {
    // One star for each point
    var stars = "";
    for (var i = 1; i <= rating; i++) {
      stars = stars + "*";
    }
    document.getElementById("preview").value = visitor + " (" + stars + " " + rating + "/5)\n" + comment;
  }
}
