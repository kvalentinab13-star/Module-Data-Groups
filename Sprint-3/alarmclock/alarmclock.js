const timeRemaining = document.getElementById("timeRemaining");
const alarmSet = document.getElementById("alarmSet");
let timer;

function setAlarm() {
  clearInterval(timer);
  document.body.style.animation = "none";
  document.body.style.color = "black";

  const seconds = Number(alarmSet.value);
  let count = seconds;
  timeRemaining.textContent = count;
  timer = setInterval(function() {
    count--;
    timeRemaining.textContent = count;
     if (count <= 0) {
        clearInterval(timer);
        playAlarm();

        document.body.style.animation = "flash 0.5s infinite";
     } 

  }, 1000);
  }

  pauseAlarm = function() {
    clearInterval(timer);
    audio.pause();
  };

  




// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
