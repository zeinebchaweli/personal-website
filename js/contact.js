// Script of the contact page

// Called when the form is submitted (all the required fields are already filled in):
// writes the subject of the email with the name of the visitor
function prepareEmail() {
  var firstName = document.getElementById("firstName").value;
  var lastName = document.getElementById("lastName").value;
  var phone = document.getElementById("phone").value;
  var reason = document.getElementById("reason").value;

  var subject = reason + " from " + firstName + " " + lastName;
  if (phone != "") {
    subject = subject + " (phone: " + phone + ")";
  }
  document.getElementById("subject").value = subject;
}
