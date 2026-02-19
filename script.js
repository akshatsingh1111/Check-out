// Play / Pause Music
let track = document.getElementById("track");
function toggleMusic() {
    if (track.paused) {
        track.play();
    } else {
        track.pause();}
}

// Button scroll
function scrollToSection(section) {
    document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
}

// Animated Typing Message
const message = "Gungun... You are my heart, my world & my forever ❤️";
let index = 0;

function type() {
    document.querySelector(".typing").textContent += message.charAt(index);
    index++;
    if (index < message.length) {
        setTimeout(type, 80);
    }
}
window.onload = type;
// LIGHTBOX FUNCTIONS
function openLightbox(img) {
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
