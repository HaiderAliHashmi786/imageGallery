const images = [
    "images/1.PNG",
    "images/2.PNG",
    "images/3.PNG",
    "images/4.PNG",
    "images/5.png",
    "images/6.png"
];

let currentIndex = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openImage(src) {
    currentIndex = images.indexOf(src);
    lightbox.style.display = "flex";
    lightboxImg.src = src;
}

function closeImage() {
    lightbox.style.display = "none";
}

function changeImage(step) {
    currentIndex += step;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex];
}

// Close lightbox when clicking outside image
lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
        closeImage();
    }
});

// Keyboard controls
document.addEventListener("keydown", function (e) {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {
            changeImage(1);
        }

        if (e.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (e.key === "Escape") {
            closeImage();
        }
    }
});