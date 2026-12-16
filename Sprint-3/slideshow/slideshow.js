const images = [
    "./assets/treewinter3.jpg",
    "./assets/treewinter.jpg",
    "./assets/winter 2.jpg",
    "./assets/spring2.jpg",
    "./assets/spring1.jpg",
    "./assets/spring3.jpg",
    "./assets/fall1.jpg",
    "./assets/fall2.jpg",
    "./assets/fall3.jpg",

];


// Write your code here

const carousel = document.getElementById("carousel-img");
carousel.style.width = "385px";
carousel.style.maxWidth = "400px";
carousel.style.height = "300px";
carousel.style.objectFit = "cover";

const autoBackwardButton = document.getElementById("auto-backward");
autoBackwardButton.style.fontSize = "14px";
autoBackwardButton.style.width = "130px";
autoBackwardButton.style.height = "55px";

const backwardButton = document.getElementById("backward-btn");
backwardButton.style.fontSize = "14px";
backwardButton.style.width = "130px";
backwardButton.style.height = "55px";

const stopButton = document.getElementById("stop");
stopButton.style.fontSize = "14px";
stopButton.style.width = "265px";
stopButton.style.height = "55px";

const forwardButton = document.getElementById("forward-btn");
forwardButton.style.fontSize = "14px";
forwardButton.style.width = "130px";
forwardButton.style.height = "55px";

const autoForwardButton = document.getElementById("auto-forward");
autoForwardButton.style.fontSize = "14px";
autoForwardButton.style.width = "130px";
autoForwardButton.style.height = "55px";

const imgContainer = document.querySelector(".img-container");
imgContainer.style.textAlign = "center";
const buttonContainer = document.querySelector(".button-container");
buttonContainer.style.textAlign = "center";

let currentIndex = 0;

function nextImage() {
    currentIndex++

    if (currentIndex === images.length) {
        currentIndex = 0;
    }
    carousel.src = images[currentIndex];
};

function previousImage() {
    currentIndex--;

    if (currentIndex === -1) {
        currentIndex = images.length - 1;
    }
    carousel.src = images[currentIndex];

};

forwardButton.addEventListener("click", nextImage);
backwardButton.addEventListener("click", previousImage);

let autoPlay;
autoForwardButton.addEventListener("click", function(){
    clearInterval(autoPlay);
    autoPlay = setInterval(nextImage, 1500);
});

autoBackwardButton.addEventListener("click", function() {
    clearInterval(autoPlay);
    autoPlay = setInterval(previousImage, 1500);
});

stopButton.addEventListener("click", function(){
    clearInterval(autoPlay);
});