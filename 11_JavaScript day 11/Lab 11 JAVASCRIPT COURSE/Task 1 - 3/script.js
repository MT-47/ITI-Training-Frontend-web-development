const btn1 = document.getElementsByClassName("btn")[0];
const btn2 = document.getElementsByClassName("btn")[1];

const inputname = document.querySelector(".name");
const errorMsg1 = document.querySelector(".error1");
const inputage = document.querySelector(".age");
const errorMsg2 = document.querySelector(".error2");
const inputemail = document.querySelector(".email");
const errorMsg3 = document.querySelector(".error3");

var namechecked ;
var agechecked ;
var emailchecked ;

btn1.addEventListener("click", validationname);
function validationname() {
  if (inputname.value === "") {
    errorMsg1.style.display = "block";
    errorMsg1.innerHTML = "<span>This field is required</span>";
    inputname.value = "";
  } else if (isFinite(inputname.value)) {
    errorMsg1.style.display = "block";
    errorMsg1.innerHTML = "<span>This field require characters only</span>";
    inputname.value = "";
  }else{
    namechecked = true;
  }
}
btn1.addEventListener("click", validationage);
function validationage() {
  if (inputage.value === "") {
    errorMsg2.style.display = "block";
    errorMsg2.innerHTML = "<span>This field is required</span>";
    inputage.value = "";
  } else if (!isFinite(inputage.value)) {
    errorMsg2.style.display = "block";
    errorMsg2.innerHTML = "<span>This field require numbers only</span>";
    inputage.value = "";
  }else{
    agechecked = true;
  }
}
    var regexpEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    var regexp = new RegExp(regexpEmail);
btn1.addEventListener("click", validationemail);
function validationemail() {
  if (inputemail.value === "") {
    errorMsg3.style.display = "block";
    errorMsg3.innerHTML = "<span>This field is required</span>";
    inputemail.value = "";
  } else if (!regexp.test(inputemail.value)) {
    errorMsg3.style.display = "block";
    errorMsg3.innerHTML = "<span>This field should be exampile@exampile.com</span>";
    inputemail.value = "";
  }else{
    
    emailchecked = true;
  }
}
btn1.addEventListener("click", addinfo);
function addinfo() {
    if(namechecked && agechecked && emailchecked){
    var name = inputname.value;
    var age = inputage.value;
    var email = inputemail.value;
    const box1 = document.createElement("div");
    box1.innerHTML = "name : " + name ; 
    document.body.appendChild(box1);
    const box2 = document.createElement("div");
    box2.innerHTML = "age : " + age ; 
    document.body.appendChild(box2);
    const box3 = document.createElement("div");
    box3.innerHTML = "email : " + email ; 
    document.body.appendChild(box3);
    }
    reset();
}

btn2.addEventListener("click", reset);
function reset() {
    inputname.value = "";
    inputage.value = "";
    inputemail.value = "";
}
