// const input = document.getElementById("phone");
// console.log(input);

// input.addEventListener("keydown", validationNumber);
// function validationNumber(e) {
//   console.log("input.value", input.value);
//   console.log("e.key", e.key);
//   console.log(e);
//   //input.value
//   //e.key
//   if (!isFinite(e.key)) {
//     e.preventDefault();
//   }
// }

// const form = document.getElementsByTagName("form")[0];
// const nameInput = document.getElementById("name"); //input
// const phoneInput = document.getElementById("phone");
// const submit = document.getElementsByClassName("btn"); //btns
// const error = document.querySelector(".errorMsg"); //span
// submit[0].addEventListener("click", validation);

// form.addEventListener("submit", validation);
// function validation(e) {
//   //prevent behaviour right or wrong
//   //   e.preventDefault();
//   console.log(e);
//   if (nameInput.value === "") {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "field required";
//   } else if (isFinite(nameInput.value)) {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "characters required";
//   }
// }

//validate input -> validation "" - string - number
//collect input values -> add
//display table

// submit[0].addEventListener("click", validation);
// function validation(e) {
//   var n = nameValidation(e); //undefined
//   var phone = phoneValidation(e);
//   console.log(n, phone);

//   // case var -> undefined ???
// //   document.write(n);

//   //add
// }
// function nameValidation(e) {
//   console.log("name validation");
//   if (nameInput.value === "") {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "field required";
//   } else if (isFinite(nameInput.value)) {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "characters required";
//   } else {
//     //return value
//     return nameInput.value;
//   }
// } //value

// function phoneValidation(e) {
//   console.log("phone validation");
//   if (phoneInput.value === "") {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "field required";
//   } else if (isFinite(phoneInput.value)) {
//     e.preventDefault();
//     error.style.display = "block";
//     error.innerText = "characters required";
//   } else {
//     //return value
//     return phoneInput.value;
//   }
// }

// function sum(x, y) {
//   var sum = x + y;
//   return sum;
// }

// var total = sum(1, 2);
// console.log(total);

//event bubbling - event capturing -> search self study

//------------------BOM -----------------------
//ONCE
// setTimeout(function () {
//   console.log("Bye G4");
// }, 4000);

// const btn = document.getElementById("stop");

// var x = setInterval(function () {
//   console.log("Bye G4");
// }, 1000);

// btn.addEventListener("click", function () {
//   clearInterval(x);
// });

// var b; //sync
// setTimeout(function () {
//   b = 10;
//   console.log(b);
//   console.log("Bye G4");
// }, 4000); //async
// console.log(b); //undefined
// alert(b);

//sync -> code run normally by order
//async ->  بتشيله على جنب لغايه ما الكود يخلص و ترجع لهم
//event -> user fire the event
//settimeout /setinterval -> time finish

//--------------------------------------------
//1-history
//2-location
//3-navigator
//4-document

//-------------------- history --------------------
console.log(history);

let btns = document.getElementsByTagName("button");
// console.log(btns);

// btns[0].addEventListener("click", function () {
//   history.forward();
// });

// btns[1].addEventListener("click", function () {
//   history.back();
// });

// btns[2].addEventListener("click", function () {
//   history.go(-1);
// });

//-------------------- navigator --------------------
// console.log(navigator);

//-------------------- Location--------------------
// console.log(location);

// btns[0].addEventListener("click", function () {
//   location.reload();
// });

// btns[1].addEventListener("click", function () {
//   location.replace("page2.html");
// });

//----------- open close print ---------------------
// var childWin;
// btns[0].addEventListener("click", function () {
//   childWin = window.open(
//     "page2.html",
//     "window",
//     "left=50 , top = 200 , width = 300 ,height = 300"
//   );
// });

// btns[1].addEventListener("click", function () {
//   childWin.close(); //ويندو بتاعتي اعمل اللى انا عايزاه
//   //   window.close(); //ويندو مش بتاعتي مينفعش اقفلها انا
// });

// btns[2].addEventListener("click", function () {
//   print();
// });

//--------------------- object ---------------------

//anonymous object

// {
//     key:value
// }

let employee = {
  name: "ahmed", //property
  phone: "01111111111",
  age: 23,
  print: function () {
    console.log("hello");
  }, //method
};

//-------------setters getters -------------
// ------------- dot notation

employee.age = 12; //set
console.log(employee.age); //get
employee.print();

// employee.email = "hamada@ggds.com";
// console.log(employee.email);
// console.log(employee);

// ------------- subscribe notation
var x = "name";
employee[x] = "Mai";
console.log(employee);

console.log(employee.x); //undefined
