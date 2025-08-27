var search = location.search.split("="); // ['?name', 'adsad']
console.log(search);

var name = search[1];
console.log(name);

document.write(name);
