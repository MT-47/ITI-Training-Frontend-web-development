//---------------------- lab ----------------------
// //1- show alert for the user that say “Welcome to my site” ->alert
// //2- show him prompt ask him to enter his name -> propmpt -> name -> var
// //3- user has to choose either (red, green or blue color), take his choice via prompt ->propmpt -> color ->var
// //4- write to the page “welcome + his name” -> display -> document.write

// alert("Welcome to my site");

// do {
//   var n = prompt("Please enter your name"); // return string
//   //15 -> "15" ->"mai"
// } while (isFinite(n)); // true ->

// //isfinite
// // var x="15"
// // console.log(isFinite(x));
// // console.log(n);

// var color = prompt("Please choose color (red , green , blue)");
// console.log(color);

// switch (color) {
//   case "red":
//   case "RED":
//   case "Red":
//     document.write(
//       `<p>welcome <span style = 'color : ${color}'>${n}</span> </p>`
//     );
//     break;

//   default:
//     alert("invalid color");
//     break;
// }

// document.write("<p style='color:" + color + "'>welcome " + n + "</p>");
// document.write(`<p>welcome <span style = 'color : ${color}'>${n}</span> </p>`);

//---------------------- Global functions ----------------------
//alert - isFinite -isNaN -Number -pareseInt - ParseFloat -string()

// window.alert("Hello");
// alert("hello");
// console.log(eval("2+4+3")); //9

// string();

//---------------------- Object categories ->Built in objects ----------------------
// ----------------- string object -----------------

// var str = new String("Tamer");
// console.log(str);
// //property -> str.length
// //method -> function -> calling ()
// console.log(str.toLowerCase());

//----------------- boolean object -----------------
// var bool = new Boolean(true);
// console.log(bool.valueOf());
// console.log(typeof bool); //object

// ----------------- RegExp  object -----------------

//email -> example@gmail.com ->pattern
// ---@---.--
// var regexpEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/; //dsfds
// var regexp = new RegExp(regexpEmail); //instance
// console.log(regexp);
// // var email = prompt("please enter your e mail");
// // console.log(email);

// // if (regexp.test(email)) {
// //   console.log(email);
// // } else {
// //   alert("invalid email");
// // }

// do {
//   var email = prompt("please enter your e mail");
//   console.log(email);
// } while (!regexp.test(email)); //true
// //regexp.test(email) -> false

//----------------- Math -----------------
//var num = new Math("1");// no constructor

// console.log(Math.random()); //0-1
// console.log(Math.random() * 10);

//----------------- Date -----------------
// var d = new Date("12-10-1998");
// //MM-DD-YYYY ->format date
// // var d = new Date(2022, 4, 3);
// console.log(d);

// //--------get --------
// var year = d.getFullYear(); //2022
// console.log(year);
// var month = d.getMonth(); //4
// console.log(month);

// //----------- set --------
// d.setMonth(11);
// console.log(d);
// console.log(d.toTimeString());

//----------------- Array -----------------
// [1 , 2,3 ,"fdfd" , true , ....]

// var arr = new Array(5);
// console.log(arr);

// var arr1 = [];
//---------------- set value ----------
// arr[index]  = value
// arr[0] = 10;
// arr[4] = "mai";
// arr[6] = true;

// arr[arr.length] = "Ahmed";
// console.log(arr.length); //7
// console.log(arr);
//---------------- get value ----------------
// console.log(arr[4]);

// //------------- add value to the end of array
// arr.push("a");

// //------------- add value to the start of array
// arr.unshift("G4");

// //------------- delete value to the end of array
// arr.pop();

// //------------- delete value to the start of array
// arr.shift();
// console.log(arr);
// console.log(arr[arr.length]);
// //------------- reverse -----------

// console.log(arr.reverse());

//------------- add 2 arrays -----------
// var arr1 = ["a", "b", "c"]; // ->3
// var arr2 = [1, "ee", 3, function () {}];
// var totalarr = arr1.concat(arr2); -> method 1
// console.log(totalarr);

//ecmascript -> spread operator
// var totalarr = [...arr1, "1", "maiouy", ...arr2]; //->method 2
// console.log(totalarr);

// var arr3 = arr1; //shallow copy
// arr1.push("d");
// arr3.push("e");
// console.log("arr1", arr1, "arr3", arr3);

// var arr3 = [...arr1];
// arr3.push(1);
// console.log("arr1", arr1, "arr3", arr3);

//deep copy

// method 1
//[arr1[0], arr1[1], arr1[2]]

//method 2
// for (var i = 0; i < arr1.length; i++) {
//   arr3.push(arr1[i]); //arr1[0]
//   //   console.log(i);
// }

//arr3 [ arr1[0] ,arr1[1] ,arr1[2] ]

//method 3
//var arr3 = [...arr1];
//console.log(arr3);

//----------------- Function -----------------

//function statement
// function name (para1 ,para2 , ...){
//     // piece of code
//     //return
// }

//sum
// function sum(num1, num2) {
// //   console.log(arguments); //1 2
//   var sum = num1 + num2; //3
//   return sum;
// }

// sum(); //calling
// console.log(sum(1, "mai")); //no return -> undefined

//1- control number of parameters -> condition ->> throw error

function sum(num1, num2) {

  if (arguments.length > 2) {
    throw "parameters shouldn't be more than 2";
  }
  else if (arguments.length < 2) {
    throw "parameters shouldn't be less than 2";
  }
  var sum = num1 + num2;
  return sum;
}

console.log(sum(1, 2));
//condition typeof
