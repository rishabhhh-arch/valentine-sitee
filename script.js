const startBtn = document.getElementById("startBtn");

startBtn.onclick = () => {
    startBtn.style.display = "none";
    video.muted = false;
    video.play();
};

const video = document.getElementById("introVideo");
const videoContainer = document.getElementById("videoContainer");
const mainContent = document.getElementById("mainContent");
const yesScreen = document.getElementById("yesScreen");
const noScreen = document.getElementById("noScreen");

// Video end
video.onended = () => {
    videoContainer.classList.add("hidden");
    mainContent.classList.remove("hidden");
};

// Slideshow
const images = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let index = 0;

setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
}, 7000);

// YES
function yesClicked() {
    window.location.href = "letter.html";
}

// NO
function noClicked() {
    mainContent.classList.add("hidden");
    noScreen.classList.remove("hidden");
}

function goBack() {
    noScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
}

// Envelope open
function openLetter() {
    document.querySelector(".envelope").classList.toggle("open");
}

// Confetti
function confetti() {
    const colors = ["#ff4d6d", "#ffbe0b", "#3a86ff", "#8338ec", "#06d6a0", "#ff006e"];

    for (let i = 0; i < 150; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti";

        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        conf.style.transform = `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 5000);
    }
}


