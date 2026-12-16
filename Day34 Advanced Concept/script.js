let arr = ["Shanu", "Shakeela", "Sharanya", "Shwetha", "Shanvi"];
console.log(arr);
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);

//! Array Destructuring
// let [user1, user2, user3] = arr;
// console.log(user1);
// console.log(user2);

let [, , , a, b, c] = arr;
console.log(a);
console.log(b);
console.log(c);

//! Object destructuring same key name to destructure the value
let user = {
  username: "Shanu Singh",
  age: 24,
  gender: "female",
  city: "Mumbai",
  state: "Maharashtra",

  address: {
    houseNumber: 38,
    city: "Chennai",
    street: "abc",
    area: "Kothandam Nagar",
    locality: "Saravanan Store",
  },
};

// console.log(user.username);
// console.log(user.age);
// console.log(user.address.city);
// console.log(user.city);

let { city, username, address, dabba } = user;
console.log(city);
console.log(username);
console.log(address);
let { houseNumber, mycity = address.city } = address;
console.log(houseNumber);
console.log(mycity);
console.log(dabba);
