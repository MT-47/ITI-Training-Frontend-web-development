var inputname = document.querySelector(".username");
var inputemail = document.querySelector(".email");

let btn = document.getElementById("login");
btn.addEventListener("click", function () {
  localStorage.setItem("Username", inputname.value);
  localStorage.setItem("Email", inputemail.value);
  location.replace("home.html");
});
