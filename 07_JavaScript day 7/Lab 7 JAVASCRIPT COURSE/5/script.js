var DayDate ;
var regexpDate = /(19|20)\d{2}(\/|-)(0[1-9]|1[1,2])(\/|-)(0[1-9]|[12][0-9]|3[01])/;
var regexp = new RegExp(regexpDate);
do {
    DayDate = prompt("Please enter the Date in format YY/MM/DD : ");
} while (!regexp.test(DayDate));

function getDayName(date = new Date(), locale = 'en-US') {
    return date.toLocaleDateString(locale, {weekday: 'long'});
  }
  document.write("The Day name is : " + getDayName(new Date(DayDate)));


// var dateobj = new Date(DayDate);
// var day = dateobj.getDay();

// var arr = [];

// document.write("The Day name is : " +  );
