console.log("JS Connected");

//! Create elements
let form = document.createElement("form");
let firstNameLabel = document.createElement("label");
console.log(firstNameLabel);
let firstNameInput = document.createElement("input");
console.log(firstNameInput);
let lastNamelabel = document.createElement("label");
console.log(lastNamelabel);
let lastNameInput = document.createElement("input");
console.log(lastNameInput);
let passwordLabel = document.createElement("label");
console.log(passwordLabel);
let passwordInput = document.createElement("input");
console.log(passwordInput);
let submitButton = document.createElement("button");
console.log(submitButton);

//! adding the text inside label
firstNameLabel.innerText = "First Name";
lastNamelabel.innerText = "Last Name";
passwordLabel.innerText = "Password";
submitButton.innerText = "Submit form";

//! Appending form inside body
document.body.appendChild(form);
form.appendChild(firstNameLabel);
form.appendChild(firstNameInput);
form.appendChild(lastNamelabel);
form.appendChild(lastNameInput);
form.appendChild(passwordLabel);
form.appendChild(passwordInput);
form.appendChild(submitButton);

//! Adding expected attributes for the inputs
firstNameLabel.htmlFor = "fName";
firstNameInput.type = "text";
firstNameInput.placeholder = "Enter First name";
firstNameInput.name = "First Name";
firstNameInput.id = "fName";
firstNameInput.required = true;

lastNamelabel.htmlFor = "lName";
lastNameInput.type = "text";
lastNameInput.placeholder = "Enter Last name";
lastNameInput.name = "Last Name";
lastNameInput.id = "lName";
lastNameInput.required = true;

passwordLabel.setAttribute("for", "pwd");
passwordInput.setAttribute("type", "password");
passwordInput.setAttribute("placeholder", "Enter Password");
passwordInput.setAttribute("name", "pwd");
passwordInput.setAttribute("id", "pwd");
passwordInput.setAttribute("required", true);
