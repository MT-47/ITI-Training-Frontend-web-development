// Ask user to enters the date in prompt -> propmpt
// make sure that it is in correct format, -> regExp -> 02-30-2020   02/30/2020  20-03-2020  2020-03-03
// alert the Day name (Saturday, Sunday,…) of the given date. -> 0-> Sunday

// console.log(date);

//regExp -> validate format date
// Do while

// var regExpDate = /^((0|1)\d{1})-((0|1|2)\d{1})-((19|20)\d{2})/; //12-28-1991 MM-DD-YYY
// var regExpObj = new RegExp(regExpDate);

// do {
//   var date = prompt("Please enter you birthday date"); //"02-20-2020" -> return string
//   //   console.log(regExpDate.test(date)); //false
// } while (!regExpDate.test(date));

// //date str -> date obj -> methods -properties date
// var dateObj = new Date(date);
// // console.log(typeof dateObj, typeof date);

// console.log(dateObj.getDay()); //4  -> name
// var day = dateObj.getDay(); // 0-6
// // switch (day) {
// //   case 0:
// //     alert("Sunday");
// //     break;
// //   case 1:
// //     alert("Sunday");
// //     break;
// //   case 2:
// //     alert("Sunday");
// //     break;
// //   case 3:
// //     alert("Sunday");
// //     break;
// //   case 4:
// //     alert("Sunday");
// //     break;
// //   case 5:
// //     alert("Sunday");
// //     break;
// //   case 6:
// //     alert("Sunday");
// //     break;
// //     default:
// //         alert("")
// // }

// // var date = "10-12-2020";
// // var dateObj = new Date("10-12-2020");

// // console.log(typeof date, typeof dateObj);

// var weekDays = [
//   "Sunday",
//   "Monday",
//   "Tuesday",
//   "Wednsday",
//   "Thursday",
//   "Friday",
//   "saturday",
// ];

// console.log(weekDays[day]); //dayname

// var arr = [];
// console.log(typeof arr); //object

// //primitve types str - boolean -number

// var str = "mai"; //string
// var strObj = new String("menna"); //object

// console.log(typeof str, typeof strObj);

// console.log(str.length);
// //------------- wrapper -------------
// //primitive types -> str -> object "when I use method" ->str
// str.length;
// console.log(typeof str);

// var date ="20-03-2002" // -> string
// var date2= new Date() //-> object

// ----------------- Error Handle  -----------------
// var num = 10;
// // num.toUpperCase(); //error

// try {
//   //piece of code
//   num.toUpperCase(); //error
// } catch (error) {
//   console.log(error);
//   alert("Something went wrong , Please refresh");
// }
// alert("hello");

//-------------- scope ---------------
//global
//local {}

// var x = 10;
// // console.log(x);
// // var a; //decleration var -> undefined
// //------------- var function scope

// function test() {
//   //local scope -> function test
//   var x = 20; //shadowing
//   var a = 15;
//   console.log("inside", x); //20
//   console.log("a", a);
//   var c = 5;
//   //   test2();
//   //   return a;
// }

// function test2() {
//   //local scope -> x?????
//   var x = 15; //shadowing
//   //   var c = 20;
//   console.log(x); //undefined //20
// }
// test2();

// console.log(test()); //undefined
// console.log("outside", x); //10
// console.log("a", a); // is not defined

// function sum(num1, num2) {
//   console.log("hello");
//   console.log("hellloooooo");
//   var sum1 = num1 + num2;
//   return sum1;
// }

// console.log(sum(1, 2));
// console.log(sum1);
//hello
//hellloooooo
//return -> 3

// function test() {
//   var x = 5;
//   var y = 10;
//   var z = 15;
//   function sum() {
//     return x + y;
//   }
//   console.log(sum()); //15
// }
// test();

//global

// var x = 10;
// console.log(x);

// // {} ->scope

// if (true) {
//   var x = 15;
//   console.log("hello");
// } else {
//   var x = 16;
//   console.log("bye");
// }
// // var x = 20;
// console.log(x);

// var hamada = 20; //global
// var a = 10;
// // a = 10;
// function test() {
//   var hamada = 10; //shadowing
//   console.log("inside -> window", window.hamada);
//   console.log("inside ", hamada);
//   //   console.log(c); //not defined
//   a = 15;
//   console.log("a", a); //10
//   function test2() {
//     console.log(hamada); //10
//     a = 20;
//     var c = 20;
//     console.log(c); //20
//   }
//   test2();
// }
// test();

// console.log("outside", hamada); //not defined
// console.log("outside a", a); //20

//------------------- Hoisting -------------
// var x = 10;
// console.log(x); //10

// console.log(x); //undefined
// var x;
// console.log(x); //undefined
//---------------------------------
// var x;
// var y;
// var z;
// function sum() {}

// console.log(x, y, z); //undefied undefied undefied
// var x = 10;
// var y = 20;
// var z = "mai";

// b = 7; //no hoisting

// console.log(x, y, z, b); //10 20 "mai" 7

// console.log(sum());

// function sum() {
//   console.log("hello hoisting");
//   return 10;
// }
// console.log(sum());

// console.log(x); //undefined

// var x = 20;
// // hamda();
// function hamda() {
//   //function test body
//   // var x

//   test(); //->error -> not defined
//   console.log(x); //undefined
//   var x = 5;
//   console.log(x); //5
//   //-----function test
//   function test() {
//     console.log(a);
//   }
// }

// console.log(x); //20
// // x=5

// sum(); //error //1 //throw
// alert("hello");

// function sum() {
//   console.log("1");
//   throw "  hamada";
//   console.log("2");
// }

// sum();
//1 //2 //throw error
