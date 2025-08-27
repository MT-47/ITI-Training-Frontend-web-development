
let input = prompt("Enter a list of 3 numbers separated by commas:");
let arr = input.split(",");
console.log(arr);
for (var i = 0; i < arr.length; i++) {
  arr[i] = Number(arr[i]);
 }
 console.log(arr);

 document.write("The value of the sum is " + (arr[0] + arr[1] + arr[2]));
 document.write("\nThe value of the multiplaction is " + (arr[0] * arr[1] * arr[2]));
 document.write("\nThe value of the division is " + (arr[0] / arr[1] / arr[2]));
 