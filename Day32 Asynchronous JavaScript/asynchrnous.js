// console.log("Hii Shanu");
// for (let i = 0; i < 10000; i++) {
//   console.log("I am Shanu");
// }

// setTimeout(function () {
//   for (let i = 0; i < 10000; i++) {
//     console.log("hello This is Sundari");
//   }
// }, 5000);
// console.log("hello Shanu");

let timer = document.querySelector(".timer");
console.log(timer);
let startBtn = document.getElementById("startBtn");
console.log(startBtn);
let stopBtn = document.getElementById("stopBtn");
console.log(stopBtn);

let startTimer = function () {
  timer.innerText = Number(timer.innerText) + 1;
};

let interval;
startBtn.addEventListener("click", function () {
  interval = setInterval(function () {
    startTimer();
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
});

let resetBtn = document.getElementById("reset");
console.log(resetBtn);
resetBtn.addEventListener("click", function () {
  timer.innerText = 0;
});
