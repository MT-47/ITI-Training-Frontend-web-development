var n ;
do {
    n = prompt("Please enter the value : ");
} while (isNaN(n) || n < 0);
n = Number(n);
document.write("the square root of " + n + " is : " ,Math.sqrt(n));