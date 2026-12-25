// Script of the home page

// Changes the background colour of the page
function setLight() {
  document.body.style.backgroundColor = "#EAF1F4";
}

function setBlue() {
  document.body.style.backgroundColor = "#A9CFE0";
}

function setDark() {
  document.body.style.backgroundColor = "#33474F";
}

// Asks for the visitor's name, then greets the visitor
function sayHello() {
  var visitorName = prompt("What is your name?");
  if (visitorName) {
    alert("Hello " + visitorName + ", welcome to my website!");
  } else {
    alert("Hello, welcome to my website!");
  }
}

// Second way to handle events (seen in class): addEventListener
var btnLight = document.getElementById("btnLight");
var btnBlue = document.getElementById("btnBlue");
var btnDark = document.getElementById("btnDark");
btnLight.addEventListener("click", setLight);
btnBlue.addEventListener("click", setBlue);
btnDark.addEventListener("click", setDark);
