// map()

// map() creates a new array from calling a function for every array element.

// map() does not execute the function for empty elements.

// map() does not change the original array.

// before using map()
const numbers = [65, 44, 12, 4];

const newArr = numbers.map(myFunction)

function myFunction(num) {
  return num * 10;
}

// after using map()
// numbers = [65, 44, 12, 4];
// newArr = [650, 440, 120, 40];

// ______________________________________________________________________________

//filter()

// The filter() method creates a new array filled with elements that pass a test provided by a function.

// The filter() method does not execute the function for empty elements.

// The filter() method does not change the original array.

// before using filter()

const numbers2 = [65, 44, 12, 4];

const newArr2 = numbers2.filter(myFunction)

function myFunction(num) {
  return num % 2 === 0;
}

// after using filter()
// numbers = [65, 44, 12, 4];
// newArr = [44, 12, 4];