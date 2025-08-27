var n1 ;
do {
    n1 = prompt("Please enter your Name : ");
} while (isFinite(n1));

var n2 ;
do {
    n2 = prompt("Please enter your Phone Number : ");
    Number(n2);
} while (isNaN(n2) || n2.toString().length != 8) ;

var n3 ;
do {
    n3 = prompt("Please enter your Mobile Number : ");
    var check = (/^010/.test(n3) ||/^011/.test(n3) || /^012/.test(n3) );
    Number(n3);
} while (isNaN(n3) || n3.toString().length != 11 || !check) ;

var n4 ;
do {
    n4 = prompt("Please enter your E-mail : ");
    var regexpEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    var regexp = new RegExp(regexpEmail);
} while (!regexp.test(n4)) ;

document.write("your name is " + n1 );
document.write("<br>");
document.write("your phone number is " + n2 );
document.write("<br>");
document.write("your mobile number is " + n3 );
document.write("<br>");
document.write("your e-mail is " + n4 );
document.write("<br>");
