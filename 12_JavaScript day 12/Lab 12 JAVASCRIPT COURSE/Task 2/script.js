var img = document.getElementById('img');

var slides = ['./images/1.jpg','./images/2.jpg','./images/3.jpg','./images/4.jpg'];

var Start=0;
var myTimer;

let slideshow = document.querySelector('#slideshow');
slideshow.addEventListener('click', function(){
    function slider(){
        if(Start<slides.length){
            Start=Start+1;
        }
        else{
            Start=1;
        }
        console.log(img);
        img.innerHTML = "<img src="+slides[Start-1]+">";
       
    }
    myTimer = setInterval(slider,2000);
});

let stop = document.querySelector('#stop');
stop.addEventListener('click', function(){
    clearInterval(myTimer);
});

let next = document.querySelector('#next');
next.addEventListener('click', function(){
    if(Start<slides.length-1){
        img.innerHTML = "<img src="+slides[Start+1]+">";
        Start=Start+1;
    }
});

let prev = document.querySelector('#prev');
prev.addEventListener('click', function(){
    if(Start>0){
        img.innerHTML = "<img src="+slides[Start-1]+">";
        Start=Start-1;
    }
});