//-------------------------- problem --------------------------
//user -> no. of persons
//num -> name -age
//display table

//-------------------------- user -> no. of persons --------------------------
// let num, n, age;
// let names = [];
// let ages = [];
// do {
//   num = prompt("Please enter no. of persons"); //number
//   console.log(num);
// } while (!isFinite(num));
// let persons = +num;

// //-------------------------- name - age --------------------------
// for (let i = 0; i < persons; i++) {
//   do {
//     n = prompt("Please enter name of person" + (i + 1)); //string
//     console.log(n);
//   } while (isFinite(n));

//   names.push(n);

//   do {
//     age = Number(prompt("Please enter age " + (i + 1))); //number
//     console.log(age);
//   } while (!isFinite(age));

//   ages.push(age);

//   //   let tr = document.createElement("tr"); //code
//   //   tr.innerHTML = `<td>${names[i]}</td><td>${ages[i]}</td>`;
//   //   tbody.append(tr);
// }

// console.log(names, ages);
// //-------------------------- display table --------------------------
// //  <tr>
// //          <td>Mai</td>
// //          <td>24</td>
// // </tr>

// //create element
// let tbody = document.getElementsByTagName("tbody")[0]; //html collection
// console.log(tbody); //
// for (let i = 0; i < persons; i++) {
//   let tr = document.createElement("tr"); //code
//   tr.innerHTML = `<td>${names[i]}</td><td>${ages[i]}</td>`;
//   tbody.append(tr);
// }

// let table = document.getElementsByTagName("table")[0];
// console.log(table);
// table.style.display = "table";

//------------------------- clone --------------------------------------
//copy div -> take clone from div
// let div = document.createElement("div");
// div.innerText = "hello G4 ";
// div.style.width = "200px";
// div.style.height = "200px";
// div.style.backgroundColor = "red";

// //cloneNode()

// document.body.append(div.cloneNode(true));
// document.body.append(div.cloneNode(true));
// document.body.append(div.cloneNode());
// document.body.append(div.cloneNode(true));
// document.body.append(div);

//-------------------------- this , target , e ------------------------
// const div = document.getElementById("parent");
// div.style.width = "200px";
// div.style.height = "200px";
// div.style.backgroundColor = "red";
// console.log(div);

// div.addEventListener("click", changeBg);

// function changeBg(event) {
//   console.log(event);
//   //   console.log(this); //div
//   this.style.backgroundColor = "aqua";
//   console.log(event.target); //element I clicked on
//   if (this === event.target) {

//   } else {
//     alert(event.target.innerText);
//   }
//   //   console.log("click");
// }

// div.addEventListener("click", test);

// function test() {
//   console.log(this); //window
//   console.log("click");
// }

// window.test();

//this -> caller function
//event -> element -> call addeventlistener
//global -> window

//Note -> arrow function -> special case

//-------------------------- recap event --------------------------
// var btn = document.getElementById("btn");
// console.log(btn);

// btn.addEventListener("click", sayHi);

// function sayHi(e) {
//   console.log(e);
//   console.log("click");
//   alert("Say HI g4");
// }

//-------------------------- prevent event --------------------------
// window.addEventListener("contextmenu", function (x) {
//   //   x.preventDefault(); //prevent event from firing
//   console.log("click");
// });

//-------------------------- press key --------------------------
// window.addEventListener("keydown", function (e) {
//   console.log(e.key);
//   alert(e.key);
//   console.log("click");
// });

//-------------------------- recap target --------------------------
// const div = document.getElementById("parent");
// div.addEventListener("click", function (e) {
//   console.log(e.target); //element -> click
//   alert(e.target.innerText);
// });

//-------------------------- validation form --------------------------

const btn = document.getElementsByClassName("btn")[0];
console.log(btn);
const input = document.querySelector("input"); //input
const errorMsg = document.querySelector(".error");

btn.addEventListener("click", validation);
function validation() {
  console.log(errorMsg);
  if (input.value === "") {
    //display error msg
    errorMsg.style.display = "block";
    //msg -> dynamic
    errorMsg.innerHTML = "<span>This field is required</span>";
    input.value = "";
  } else if (isFinite(input.value)) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "<span>This field require characters only</span>";
    input.value = "";
  }
  console.log(input.value);
}
