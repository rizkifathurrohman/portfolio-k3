

document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector("header nav");
    const menuToggle = document.querySelector(".menu-toggle");

    if (!nav) return;

    // HAMBURGER MENU
    if (menuToggle) {

        menuToggle.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("is-open");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        });

        // Tutup menu setelah memilih halaman
nav.querySelectorAll(".portfolio-submenu a, a:not(.portfolio-main-link)").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu navigasi");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });
        });

        // Tutup menu ketika klik di luar navigasi
        document.addEventListener("click", function (event) {
            if (
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                nav.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu navigasi");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });

        // Tutup menu dengan tombol Escape
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                nav.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu navigasi");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        });
    }

        // PORTFOLIO SUBMENU
    const portfolioToggle = nav.querySelector(".portfolio-submenu-toggle");
    const portfolioGroup = nav.querySelector(".portfolio-nav-group");

    if (portfolioToggle && portfolioGroup) {
        portfolioToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isExpanded = portfolioGroup.classList.toggle("is-expanded");

            portfolioToggle.setAttribute("aria-expanded", isExpanded);
        });
    }

    // ACTIVE NAVIGATION
    const links = nav.querySelectorAll(":scope > a, .portfolio-main-link");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const previousPage = sessionStorage.getItem("previousNavPage");

    let activeLink = null;
    let previousLink = null;

    links.forEach(function (link) {

        const linkPage = new URL(link.href).pathname.split("/").pop();

        if (linkPage === currentPage) {
    activeLink = link;
    link.classList.add("active");
    link.setAttribute("aria-current", "page");

    if (!link.hash) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
        });
    }
}

        if (linkPage === previousPage) {
            previousLink = link;
        }

        link.addEventListener("click", function () {
            if (linkPage !== currentPage) {
                sessionStorage.setItem("previousNavPage", currentPage);
            }
        });
    });

    if (!activeLink) return;

    // NAVIGATION INDICATOR
    const indicator = document.createElement("span");
    indicator.className = "nav-indicator";
    nav.appendChild(indicator);

    function moveIndicator(link) {

        const linkRect = link.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();

        indicator.style.width = linkRect.width + "px";
        indicator.style.height = linkRect.height + "px";

        indicator.style.transform =
            `translateX(${linkRect.left - navRect.left + nav.scrollLeft}px)`;
    }

    const startLink = previousLink || activeLink;

    indicator.style.transition = "none";
    moveIndicator(startLink);

    indicator.offsetHeight;

    requestAnimationFrame(function () {
        indicator.style.transition = "transform 0.4s ease, width 0.4s ease";
        moveIndicator(activeLink);
    });

    sessionStorage.removeItem("previousNavPage");

    window.addEventListener("resize", function () {
        moveIndicator(activeLink);
    });

});


// PORTFOLIO IMAGE LIGHTBOX

document.addEventListener("DOMContentLoaded", function () {

    const portfolioPage = document.querySelector(".portfolio-page");

    if (!portfolioPage) return;

    const lightbox = document.createElement("div");
    lightbox.className = "portfolio-lightbox";

    lightbox.innerHTML = `
        <button class="portfolio-lightbox-close" aria-label="Tutup">&times;</button>
        <img class="portfolio-lightbox-image" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".portfolio-lightbox-image");

    portfolioPage.addEventListener("click", function (event) {

        const clickedImage = event.target.closest("img");

        if (!clickedImage) return;

        if (clickedImage.classList.contains("portfolio-lightbox-image")) return;

        lightboxImage.src = clickedImage.src;
        lightboxImage.alt = clickedImage.alt;

        lightbox.classList.add("active");
        document.body.classList.add("lightbox-open");

    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.classList.remove("lightbox-open");
        lightboxImage.src = "";
    }

    lightbox.querySelector(".portfolio-lightbox-close")
        .addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeLightbox();
    });

});