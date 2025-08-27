var n ;
do {
    n = prompt("Please enter the raduis : ");
} while (isNaN(n) || n < 0);
n = Number(n);
window.alert("area of the circle is " + (3.14*n*n) );