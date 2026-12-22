
// ======================================
// SACRED HEART SECONDARY SCHOOL
// WEBSITE JAVASCRIPT
// ======================================


// 1. MOBILE NAVIGATION MENU

const navbar = document.querySelector(".navbar");
const header = document.querySelector(".header");

let menuButton = document.querySelector(".menu-toggle");

// Create menu button only if it does not exist
if (header && navbar && !menuButton) {

    menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";

    menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

    header.insertBefore(menuButton, navbar);

}


// 2. OPEN AND CLOSE MOBILE MENU

if (menuButton && navbar) {

    menuButton.addEventListener("click", function () {

        navbar.classList.toggle("show-menu");

        const isOpen = navbar.classList.contains("show-menu");

        menuButton.innerHTML = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after selecting a link

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show-menu");

            menuButton.innerHTML = "☰";

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// 3. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// 4. SCHOOL LOGO ERROR CHECK

const schoolLogo = document.querySelector(
    ".school-brand img"
);

if (schoolLogo) {

    schoolLogo.addEventListener("error", function () {

        console.log(
            "School logo could not load. Check images/logo.png"
        );

    });

}


// 5. WEBSITE LOADING MESSAGE

console.log(
    "Sacred Heart Secondary School Website Loaded Successfully!"
);
