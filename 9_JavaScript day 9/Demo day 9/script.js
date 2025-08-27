//scope global -local {}
// var function scope
//hoisting var - function statement
//scope chaining
//shadowing
//lexical environment

//-------------------- Types of function ---------------------------------

//1- Function statement
//2- Function expression
//3- self invoked function
//4- callback function

//5-arrow function

//------------------ Function statement ------------------
// function name() {
//   //----
//   return;
// }

// function sum(x, y) {
//   return x + y;
// }

// var total = sum(1, 2);
// console.log(total); //3

//------------------ Function expression ------------------
// var sum = function (x, y) {
//   return x + y;
// };
// //anonymous function -> function without a name
// console.log(sum); //function body
// console.log(sum(1, 2)); //3

// var total = sum(1, 2);
// console.log(total); //3
// console.log(typeof sum);

// var sum = 10;
// console.log(sum); //10

//------------------ selfinvoked function ------------------
// function sum(x, y) {
//   return x + y;
// }

// function sum(x, y, z) {
//   return x + y + z;
// }

// console.log(sum(1, 2, 3));

// (function (x, y, z) {
//   console.log(arguments);
//   var n = 10;

//   // function sum(params) {
//   //   return x + y + z;
//   // }
//   // console.log(sum());
// })();

//(function body)()

// alert("hello G4");
// console.log("hamada");
// (function (x, y) {
//   console.log(x, y);
//   var hamada = 4;
//   console.log("hello");
// })(10, 20);

// alert("bye");

//------------------ CallBack function ------------------
// function sum(x, y) {
//   //(10,20)
//   //x=10
//   //y=20

//   //(num1(), num2()) -> return
//   //x=10
//   //y=20

//   //(num1, num2)
//   //x= num1 = function () {
//   //return 10;
//   //}

//   // y=function () {
//   //   return 20;
//   // }
//   // console.log(x(), y);

//   // x= function body
//   // y= function body
//   return x() + y();
// }

// //function expression
// var num1 = function () {
//   console.log("hello");
//   return 10;
// };

// var num2 = function () {
//   return 20;
// };

// console.log(num1, num2);

// console.log(sum(num1, num2));

// console.log(num1()); //10
// console.log(num1); //function body
// var x = num1;
// console.log(x); //function body
// console.log(x()); //10

// function greet(name, func) {
//   // console.log(name, func);
//   console.log(`hello ${name}`); // execute
//   // execute function whatever
//   func(element, index, arr); //test
//   // sayGoodBye();
//   // omar();
// }

// greet(test);

//foreach
// var sayGoodBye = function () {
//   console.log("Bye");
// };

// var sayX = function (y,x) {
//   console.log(arguments);
//   console.log("X");
// };

// var sayMshFahm = function () {
//   console.log("msh fahm");
// };

// greet("MAI");
// greet("tamer", sayX);
// // greet("omar", sayMshFahm);

// var arr = ["1", "2", "3", "4"];
// var arr2 = [];
// console.log(arr);
// var test = function (element, index) {
//   console.log(index);
//   arr2.push(element);
// };
// arr.forEach(test); //calling ->execute
// console.log(arr2);
// function test() {}

// function myForRach(arr, func) {
//   //logic
//   //loop arr
//   for (var i = 0; i < arr.length; i++) {
//     //logic
//     func(arrr, arr[i], i, arr);
//   }
// }

// function push(newArr, element, index, arr) {
//   // newArr.push(arr[index]);
//   newArr.push(element);
// }

// // function myNumber(arr, element) {
// //   Number(element);
// //   console.log(Number(element));
// // }
// var arrNum = ["1", "2", "3", "4"];
// var arrr = [];
// myForRach(arrNum, push);
// console.log(arrr); //push

// myForRach(arrNum, myNumber);
// console.log(arrNum); //Number

// function sum(x,y) {
//   console.log(arguments);
//   return x + y;
// }

// sum(0,1,2,3);

//-------------- hoisting does not work with function expression
//hoisting -> var x;
// console.log(x()); //undefined()
//function expression
// var x = function () {
//   console.log("hello");
//   return 10;
// };

//------------------ arrow function ------------------

// function test(a,b){
//   //logic
// }

// var x = (a, b) => {
//   return;
// };

// var x = (a) => a + 1;
// console.log(x(1));

//--------------------------- map  ---------------------------
// var arr = ["1", "2", "3", "4"];
// //[1,2,3,4]

// var newArr = arr.map((element, index) => {
//   return +element + "3";
// });
// console.log(arr);
// console.log(newArr);

// console.log("1" + 3); //"1"+"3" -> "13"

//loop arr
//change element
//push element  -> new arr
//return new arr

//Number() -> +

//--------------------------- filter  ---------------------------
var ages = [20, 24, 26, 60];

var filrerdAges = ages.filter((el, i, arr) => {
  return el > 60;
});
console.log(filrerdAges);

//loop
//filter elements -> condition
//push filtered element -> new arr
//return ->new arr
