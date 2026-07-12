/* ==========================================
   Rupesh Studio v2.0
   Scroll Reveal
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
    );

    function revealOnScroll() {

        const windowHeight = window.innerHeight;

        revealElements.forEach((element, index) => {

            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {

                setTimeout(() => {

                    element.classList.add("active");

                }, index * 100);

            }

        });

    }

    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);

});