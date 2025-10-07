// // Store a reference to the <h1> in a variable
// const myHeading1 = document.querySelector("h1");
// // Update the text content of the <h1>
// myHeading1.textContent = "Hello world!";

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/pubg3.webp") {
    myImage.setAttribute("src", "images/pubg2.webp");
  } else {
    myImage.setAttribute("src", "images/pubg3.webp");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Welcome, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Welcome, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
