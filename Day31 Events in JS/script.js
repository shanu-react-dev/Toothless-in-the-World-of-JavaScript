let heading = document.getElementById("myName");
console.log(heading);

//! HTML Attribute way to add the events
function printMyName() {
  console.log("I am Shanu");
  heading.innerText = "I am Shanu";
}

function dark() {
  console.log("This is dark");
  document.body.style.backgroundColor = "black";
}

// function inputEvent() {
//   console.log("Something got changed");
//   console.log(event);
// }

//! DOM way to add the events
// let username = document.getElementById("username");
// console.log(username);

// username.oninput = function (event) {
//   console.log("Hello");
//   console.log(event);
//   console.log(event.target);
//   console.log(event.target.value);
// };

let countVal = document.getElementById("count");
console.log(countVal.innerText);

let increBtn = document.getElementById("increment");
console.log(increBtn);
//! addEventListener()
increBtn.addEventListener("click", function () {
  countVal.innerText = Number(countVal.innerText) + 1;
});

window.onresize = function () {
  console.log("Someone resized the viewport");
};

window.onload = () => console.log("Someone reloaded the webpage");
