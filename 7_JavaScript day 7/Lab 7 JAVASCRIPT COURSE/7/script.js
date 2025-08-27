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
  console.log(sum(1, 2 , 3));
  console.log(sum(1));
  