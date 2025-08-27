///////////////1/////////////////

// function b() {
//   var myvar = 1;
//   console.log(myvar);
// }
// console.log(x); //-> undefined
// a(); //2
// b(); //1
// function a() {
//   var myvar = 2;
//   console.log(myvar);
// }
// var x = 5;

// function b() {
//   var myvar;
//   console.log(myvar); //undefined //2
// }
// function a() {
//   var myvar = 2;
//   console.log(myvar); //2
//   b();
// }
// var myvar = 1;
// console.log(myvar); //1
// a(); //2 //undefined
// console.log(myvar);//1

//1 2 undefined 1
//global
// function b() {
//   //var myvar;
//   console.log(myvar); //1
// }
// function a() {
//   b();
//   console.log(myvar); //undefined
//   var myvar = 2;
// }
// var myvar = 1;
// console.log(myvar); //1
// a(); //1
// console.log(myvar);

// function b() {
//   console.log(myvar); //not defined
// }
// function a() {
//   var myvar = 2;
//   console.log(myvar); //2
//   b(); //not defined
// }
// a();
// console.log(myvar);

// function a() {
//     //myvar
//   function b() {

//     console.log(myvar); //undefeined
//   }
//   console.log(myvar); //undefined
//   var myvar = 2;

//   b(); //console.log(myvar);

// }
// a();
// console.log(myvar); //not defined

///////////////2/////////////////

function f1(x, y) {
  //var z
  //var zz
  //var zzz
  if (x > 3) {
    var z = 3;
    // var zzz = 300;
  } else {
    var zz = 3;
  }
  console.log(z, zz); //undefined //3
}
f1(1, 3);

alert(zzz); //300
zzz =300;
// function f1(x, y) {
//   if (x > 3) {
//     var z = 3;
//   } else {
//     var zz = 3;
//   }
//   console.log(z, zz);
//   zzz = 300;
// }
// //f1(1,3);
// alert(zzz);

// function square(num) {
//   total = num * num;
//   return total;
// }
// var total = 50;
// var number = square(20);
// alert(total);
