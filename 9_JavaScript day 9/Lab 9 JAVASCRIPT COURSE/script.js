var fruits = ["apple", "strawberry", "banana", "orange", "mango"];
//  test that every element in the given array is a string  -> search for every method
fruits.every(checkstring);

function checkstring(fruit) {
  return console.log(typeof fruit === "string");
}

//  test that some of array elements starts with "a" -> search for some method
fruits.some(checkstart1);

function checkstart1(fruit) {
  return console.log(fruit.startsWith("a"));
}
//  generate new array filtered from the given array with only elements that
// starts with "b" or "s"
var filteredarr = fruits.filter(checkstart2);

function checkstart2(fruit) {
  return fruit.startsWith("b") || fruit.startsWith("s");
}
console.log(filteredarr);
