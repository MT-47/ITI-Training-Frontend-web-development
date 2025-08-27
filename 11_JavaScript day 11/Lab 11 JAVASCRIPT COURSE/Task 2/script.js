let div = document.getElementById("originaldiv");


div.addEventListener("click", clone);
function clone() {
  let cloned = div.cloneNode(true);
  var randomColor = Math.floor(Math.random()*16777215).toString(16);
  cloned.style.backgroundColor = "#" + randomColor;
  cloned.innerHTML ="<span>I am cloned div</span>";
  document.body.append(cloned);
}
