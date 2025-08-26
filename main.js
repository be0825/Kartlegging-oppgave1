// Vi henter ut HTML elementet via document.getElementById
const myButton = document.getElementById("my-btn");
const myRemoveButton = document.getElementById("my-removebtn");
let myText = document.getElementById("myText");

// En funksjon vi kan "kalle" på
function writeSomething() {
  myText.innerText += "BlaBlaBla";
}

function removeText() {
  myText.innerText = "";
}

// Vi bruker addEventListener til å "lytte" etter hendelser i HTML dokumentet
myButton.addEventListener("click", writeSomething);

myRemoveButton.addEventListener("click", removeText);
