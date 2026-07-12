/* ==========================================
   Rupesh Studio v2.0
   Theme Toggle
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const themeButton = document.querySelector(".theme-toggle");

    const themeIcon = themeButton?.querySelector("i");

    const savedTheme = localStorage.getItem("theme");

    // Restore saved theme

    if (savedTheme === "light") {

        document.body.classList.add("light-theme");

        themeIcon?.classList.remove("fa-moon");

        themeIcon?.classList.add("fa-sun");

    }

    // Toggle Theme

    themeButton?.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        if (isLight) {

            themeIcon.classList.replace("fa-moon", "fa-sun");

            localStorage.setItem("theme", "light");

        }

        else {

            themeIcon.classList.replace("fa-sun", "fa-moon");

            localStorage.setItem("theme", "dark");

        }

    });

});