const cards = document.querySelectorAll(".photo-card");

const categoryButtons = document.querySelectorAll(".category");
const toneButtons = document.querySelectorAll(".tone");

const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("large-image");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const thumbnails = document.getElementById("thumbnails");

let selectedCategory = "all";
let selectedTone = "original";

let visibleCards = [];
let currentIndex = 0;
let slideshowTimer = null;


function filterGallery() {

    cards.forEach(card => {

        const matches =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        card.classList.toggle("hide", !matches);

    });

    updateGallery();
}


function updateGallery() {

    visibleCards = Array.from(cards).filter(card =>
        !card.classList.contains("hide")
    );

    document.getElementById("result-count").textContent =
        String(visibleCards.length).padStart(2, "0") +
        " PHOTOGRAPHS";

    document.getElementById("empty-message").style.display =
        visibleCards.length === 0 ? "block" : "none";
}


categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterGallery();

    });

});


toneButtons.forEach(button => {

    button.addEventListener("click", () => {

        toneButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedTone = button.dataset.tone;

        cards.forEach(card => {

            card.classList.remove(
                "noir", "warm", "vivid", "cool"
            );

            if (selectedTone !== "original") {
                card.classList.add(selectedTone);
            }

        });

        if (lightbox.classList.contains("show")) {
            showImage(currentIndex);
        }

    });

});


function createThumbnails() {

    thumbnails.innerHTML = "";

    visibleCards.forEach((card, index) => {

        const thumb = document.createElement("img");

        thumb.src = card.querySelector("img").src;
        thumb.alt = card.dataset.title;
        thumb.className = "thumbnail";

        thumb.addEventListener("click", () => {
            showImage(index);
        });

        thumbnails.appendChild(thumb);

    });

}


function showImage(index) {

    if (visibleCards.length === 0) return;

    currentIndex =
        (index + visibleCards.length) % visibleCards.length;

    const card = visibleCards[currentIndex];

    const image = card.querySelector("img");

    largeImage.src = image.src;
    largeImage.alt = image.alt;

    largeImage.className =
        selectedTone === "original" ? "" : selectedTone;

    document.getElementById("photo-title").textContent =
        card.dataset.title;

    document.getElementById("photo-category").textContent =
        card.dataset.category.toUpperCase();

    document.getElementById("photo-description").textContent =
        card.dataset.description;

    document.getElementById("photo-location").textContent =
        "⌖ " + card.dataset.location;

    document.getElementById("camera").textContent =
        card.dataset.camera;

    document.getElementById("lens").textContent =
        card.dataset.lens;

    document.getElementById("settings").textContent =
        card.dataset.settings;

    document.getElementById("slide-count").textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(visibleCards.length).padStart(2, "0");

    document.querySelectorAll(".thumbnail").forEach(
        (thumb, i) => {
            thumb.classList.toggle("active", i === currentIndex);
        }
    );

}


cards.forEach(card => {

    card.addEventListener("click", () => {

        updateGallery();
        createThumbnails();

        const index = visibleCards.indexOf(card);

        lightbox.classList.add("show");
        document.body.style.overflow = "hidden";

        showImage(index);

    });

});


function nextImage() {
    showImage(currentIndex + 1);
}


function previousImage() {
    showImage(currentIndex - 1);
}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);


function stopSlideshow() {

    clearInterval(slideshowTimer);

    slideshowTimer = null;

    document.getElementById("slideshow").textContent =
        "▶ START SLIDESHOW";

}


function closeLightbox() {

    stopSlideshow();

    lightbox.classList.remove("show");

    document.body.style.overflow = "auto";

}

closeBtn.addEventListener("click", closeLightbox);


document.getElementById("slideshow").addEventListener(
    "click", () => {

        const button = document.getElementById("slideshow");

        if (slideshowTimer) {

            stopSlideshow();

        } else {

            button.textContent = "Ⅱ PAUSE SLIDESHOW";

            slideshowTimer = setInterval(() => {
                nextImage();
            }, 3000);

        }

    }
);


document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


filterGallery();