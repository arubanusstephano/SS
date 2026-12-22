
/* ======================================
   SACRED HEART SECONDARY SCHOOL
   GALLERY JAVASCRIPT
====================================== */


// 1. GALLERY ELEMENTS

const filterButtons = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("galleryLightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeButton = document.querySelector(".lightbox-close");

const previousButton = document.querySelector(".lightbox-prev");

const nextButton = document.querySelector(".lightbox-next");

let currentImageIndex = 0;


// 2. GALLERY FILTERS

if (filterButtons.length > 0 && galleryItems.length > 0) {

    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            // Remove active class from all buttons

            filterButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });

            // Activate selected button

            button.classList.add("active");

            const filter = button.dataset.filter;

            // Show or hide gallery items

            galleryItems.forEach(function(item) {

                const category = item.dataset.category;

                if (filter === "all" || category === filter) {

                    item.classList.remove("hide");

                } else {

                    item.classList.add("hide");

                }

            });

        });

    });

}


// 3. GET VISIBLE GALLERY IMAGES

function getVisibleImages() {

    return Array.from(galleryItems).filter(function(item) {

        return !item.classList.contains("hide");

    });

}


// 4. DISPLAY SELECTED IMAGE

function showImage(index) {

    // Check that all required lightbox elements exist

    if (!lightbox || !lightboxImage || !lightboxCaption) {
        return;
    }

    const visibleImages = getVisibleImages();

    if (visibleImages.length === 0) {
        return;
    }

    // Move to the selected image

    currentImageIndex =
        (index + visibleImages.length) % visibleImages.length;

    const selectedItem = visibleImages[currentImageIndex];

    const image = selectedItem.querySelector("img");

    const heading = selectedItem.querySelector("h3");

    // Check whether the selected item contains an image

    if (!image) {
        return;
    }

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxCaption.textContent =
        heading ? heading.textContent : image.alt;

}


// 5. OPEN IMAGE VIEWER

if (
    galleryItems.length > 0 &&
    lightbox &&
    lightboxImage &&
    lightboxCaption
) {

    galleryItems.forEach(function(item) {

        item.addEventListener("click", function() {

            const visibleImages = getVisibleImages();

            currentImageIndex = visibleImages.indexOf(item);

            if (currentImageIndex === -1) {
                return;
            }

            showImage(currentImageIndex);

            lightbox.classList.add("show");

            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

            if (closeButton) {
                closeButton.focus();
            }

        });

    });

}


// 6. CLOSE IMAGE VIEWER

function closeLightbox() {

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("show");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Close button

if (closeButton) {

    closeButton.addEventListener("click", closeLightbox);

}


// Close when clicking the dark background

if (lightbox) {

    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

}


// 7. NEXT IMAGE

if (nextButton) {

    nextButton.addEventListener("click", function(event) {

        event.stopPropagation();

        showImage(currentImageIndex + 1);

    });

}


// 8. PREVIOUS IMAGE

if (previousButton) {

    previousButton.addEventListener("click", function(event) {

        event.stopPropagation();

        showImage(currentImageIndex - 1);

    });

}


// 9. KEYBOARD CONTROLS

document.addEventListener("keydown", function(event) {

    // Check whether the image viewer is open

    if (!lightbox || !lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        showImage(currentImageIndex + 1);

    }

    if (event.key === "ArrowLeft") {

        showImage(currentImageIndex - 1);

    }

});


// 10. WEBSITE MESSAGE

console.log("Sacred Heart Gallery Loaded Successfully!");
