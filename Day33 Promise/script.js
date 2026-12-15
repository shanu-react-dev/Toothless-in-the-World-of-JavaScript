// let data = window.fetch("https://api.github.com/users");
// console.log(data);

// let fData = data.then(function (res) {
//   console.log(res);
//   return res.json();
// });

// console.log(fData);

// fData.then(function (res) {
//   console.log(res);
// });

//! Promise Chaining
// data
//   .then(function (res) {
//     console.log(res);
//     return res.json();
//   })
//   .then(function (res) {
//     console.log(res);
//   })
//   .catch(function (err) {
//     console.log(err);
//   });

async function fetchData() {
  try {
    let data = await fetch("https://api.gith.com/users");
    console.log(data);
    let fData = await data.json();
    console.log(fData);
  } catch (err) {
    console.log(err);
  }
}

fetchData();
