var aud = document.querySelector("audio");

var img = document.getElementById('img');
var song = document.getElementById('song');

var volRange = document.getElementById("vol");
var timeRange = document.getElementById("time");


var slides = ['./images/1.jpg','./images/2.jpg','./images/3.jpg'];
var songs = ['./audios/1.mp3','./audios/2.mp3','./audios/3.mp3'];

var Start=0;

window.addEventListener("load",function(){
    timeRange.max = aud.duration;
})

function changeTimeRange(){
     timeRange.value = aud.currentTime; 
}
function changeTime(){
    aud.currentTime = timeRange.value;
}

function playAud(){
    aud.play();
}
function pauseAud(){
    aud.pause();
}
function changeVol(){
    aud.volume = volRange.value
}
function stopAud(){
    aud.load();
    aud.pause();
}
function muteAud(){
    aud.muted = !aud.muted;
}

let next = document.querySelector('#next');
next.addEventListener('click', function(){
    if(Start<slides.length-1){
        img.innerHTML = "<img src="+slides[Start+1]+">";
        song.innerHTML = "<audio ontimeupdate=\"changeTimeRange()\"  loop> <source src="+songs[Start+1]+"></audio>";
        aud = document.querySelector("audio");
        Start=Start+1;
    }
});

let prev = document.querySelector('#prev');
prev.addEventListener('click', function(){
    if(Start>0){
        img.innerHTML = "<img src="+slides[Start-1]+">";
        song.innerHTML = "<audio ontimeupdate=\"changeTimeRange()\"  loop> <source src="+songs[Start-1]+"></audio>";
        aud = document.querySelector("audio");
        Start=Start-1;
    }
});

let song1 = document.querySelector('#song1');
song1.addEventListener('click', function(){
        img.innerHTML = "<img src="+slides[0]+">";
        song.innerHTML = "<audio ontimeupdate=\"changeTimeRange()\"  loop> <source src="+songs[0]+"></audio>";
        aud = document.querySelector("audio");
        Start=0;
});
let song2 = document.querySelector('#song2');
song2.addEventListener('click', function(){
        img.innerHTML = "<img src="+slides[1]+">";
        song.innerHTML = "<audio ontimeupdate=\"changeTimeRange()\"  loop> <source src="+songs[1]+"></audio>";
        aud = document.querySelector("audio");
        Start=1;
});
let song3 = document.querySelector('#song3');
song3.addEventListener('click', function(){
        img.innerHTML = "<img src="+slides[2]+">";
        song.innerHTML = "<audio ontimeupdate=\"changeTimeRange()\"  loop> <source src="+songs[2]+"></audio>";
        aud = document.querySelector("audio");
        Start=2;
});

