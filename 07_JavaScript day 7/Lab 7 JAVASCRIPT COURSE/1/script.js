var n ;

do {
    n = prompt("Please enter the String : ");
} while (isFinite(n));

document.write("The number of e of "+ n + " is : " + n.match(/e/g).length + " characters");

