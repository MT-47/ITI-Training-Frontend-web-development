// // variables
// // How to declare variable
// // 1- keyword "var" "optional"
// // 2- name variable
// // 3-value of the variable

// var x = 5; //number
// var y = "mai"; //string
// var isbool = true; //boolean /true !== "true"
// var z = null; //typeof object
// var a = undefined; //undefined
// // Note :Js loosly type language

// x = "menna"; //string

// // primitive types
// // 1- number
// // 2-string
// // 3-Boolean
// // 4-null
// // 5-undefined

// var x; // undefined
// // hoiesting

// // console
// console.log("Hello");
// console.log(x);

// var num = "5";
// console.log(typeof num);
// // typeof return string

// //----------- false value
// // 1-false
// // 2-null
// // 3-undefined
// // 4- 0
// // 5-"" , '' , `` empty string
// // 6-NaN

// // Arithmetic equation  +-/*
// var x = 5;
// var y = 10;
// console.log(x + y); //15

// var res = x + y;
// console.log(res); //15

// var a = 3;
// var b = (x + y) * a;
// console.log("b", b);

// // increment
// // a = a + 1;
// a++; //+1
// a--; //-1
// console.log("a", a);

// // assigment operator
// x = 5;
// var num1 = 10;
// var num2 = 20;

// // LHS = RHS value right side assugn to left side
// num1 = num2;

// console.log("num1", num1);

// // x = x + 5;
// x += 5;

// console.log("x", x);

// // comparison operator

// console.log("x", x, "y", y, x > y);
// console.log("x", x, "y", y, x >= y);

// // equal
// x = y; //assign
// x == y; // compare
// console.log("x", x, "y", y, x == y);

// var num = 10;
// //== compare value only
// console.log(num == "10"); // "10" -> 10 //coersion

// // === compare value - type
// num === "10"; //srtict -> compare value - type
// console.log(num === "10"); //false

// //x != y "not equal"
// //x !== y

// // logical operator

// var a = 5;
// var b = 2;
// // && operator conditions -> true "all conditions true "
// // "false -> only 1 condition false "
// console.log(a > 0 && b > 1); //true

// // || or operator
// console.log(a == 0 || b > 5); //true

// // Values
// var num = 4;
// var res = "mai" && num; // 4 last true value
// res = "mai" && 0 && null && 4; // 0 first false value
// console.log(res);

// var res2 = null || "mai"; //"mai"
// res2 = null || 0; //0
// res2 = "mai" || 0; //mai
// console.log("res2", res2);

// var res3 = ("mai" && 1) || 0; // 1 || 0
// console.log(res3); //1

// // ! not

// var x = 10; //true
// console.log(!x); //false

// //coersion
// // "10" -> 10  string ->number
// // 0 -> false number -> boolean

// console.log(3 > 2 > 1);
// //3>2 -> true
// //true > 1
// // 1 > 1

// console.log(3 < 2 < 1);
// // 3<2 false
// // false < 1
// // 0< 1 ->true

// var x = "mai";
// var y = 5; //-> "5"

// var z = x + y;
// console.log(z); //"mai5"

// var mai; //undefined
// var number = 1; //number

// var z = mai + number;
// console.log(z); //NAN

// if else - switch -ternary operator

//syntax if condition
// if(condition){
//     // true -> piece of code
// }else{
//     //false -> piece of code
// }

var x = 5;

// if (x != 5) {
//   console.log(true);
// } else {
//   console.log(false);
// }

// if (x != 5) {
//   console.log(true);
// } else if (x != 5) {
//   console.log("hello");
// } else {
//   console.log(false);
// }

// switch
// switch (x) {
//   case "mai":
//   case "Mai":
//     console.log(5);
//     break;
//   case 10:
//     console.log(10);
//     break;
//   default:
//     console.log("no cases");
// }

// ternary operator

// syntax
// condition ? piece of code if true : false
// x === 5 ? console.log("hamada") : console.log("mai");
// var x = x === 5 ? 5 : 10;
// console.log(x);

// loops

var x = 5;
// x++ ->10times

// for loop -> how many times I will loop

for (var i = 0; i < 5; i += 2) {
  //i=0 -> i=2 => i=4 => i=6
  console.log(i);
}
// 0 2 4
// nested for loop

//do while
//run 1 time -> condition
//syntax
// do{
//  //piece of code
// }while(condition)

// do {
//   console.log(x);
// } while (false);

//while
//syntax
// while(condition){
// //piece of code
// }

// communicate user  alert - prompt - confirm
// alert("Hello G4"); //ok
// console.log("hello");

//ok -cancel -> true / false
// var res = confirm("Do you want to continue the training");
// console.log("res", res);

//prompt ok -> value cancel -> null
// var res = prompt("please write your age");
// console.log("res", res); //value of the input

// var y = "15.343ds"; //"15" -> 15
// console.log(typeof y);
//check
//isNaN
// console.log(isNaN(y)); //true

//isfinite
// console.log(isFinite(y)); //"15" -> 15 //true

//transform number
// console.log(Number(y)); //string -> number ??? NaN

// console.log(parseInt(y)); //"15c" -> 15
//console.log(parseFloat(y));// "15.123"

// age -> user , dispaly html
//validate age -> number ??

var res = prompt("please write your age"); //string - null
res = Number(res); //number "15"  "menna"
console.log(res);

// res = 5 //true
// res = NaN //False

if (res) {
  //   console.log(res);
  document.write("<p> your age is" + res + "</p>");
} else {
  alert("please enter valid value");
}
// document.write("<h1>res</h1>");
