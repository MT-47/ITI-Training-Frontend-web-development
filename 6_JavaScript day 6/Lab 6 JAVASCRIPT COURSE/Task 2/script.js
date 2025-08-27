alert("Welcome to my site. ");
var FName = prompt("Enter your name : ");
var Choose = prompt("Choose your color {red , green , blue} ");


switch (Choose) {
  case "red":
    document.body.style.color = 'red';
    document.write("<h1> welcome " + FName + "</h1>");
  break;
  case "green":
    document.body.style.color = 'green';
    document.write("<h1> welcome " + FName + "</h1>");
  break;
  case "blue":
    document.body.style.color = 'blue';
    document.write("<h1> welcome " + FName + "</h1>");
  break;
  default:
    document.write("not valid color");
  break;
}
