
/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });
}


/* =================================
   AUTOMATIC FOOTER YEAR
================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =================================
   IMAGE PREVIEW
================================= */

document.querySelectorAll(
    ".gallery img, .certificate-card img"
).forEach(image => {

    image.addEventListener("click", () => {

        const preview = document.createElement("div");
        preview.className = "image-preview";

        const enlargedImage = document.createElement("img");

        enlargedImage.src = image.src;
        enlargedImage.alt = image.alt;

        preview.appendChild(enlargedImage);
        document.body.appendChild(preview);

        preview.addEventListener("click", () => {
            preview.remove();
        });

    });

});


/* =================================
   CLOSE IMAGE PREVIEW WITH ESCAPE
================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const preview = document.querySelector(".image-preview");

        if (preview) {
            preview.remove();
        }

    }

});
