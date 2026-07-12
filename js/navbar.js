/* ==========================================
   Rupesh Studio v2.0
   Navbar JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       Select Elements
    ========================== */

    const header = document.querySelector(".header");

    const menuToggle = document.querySelector(".menu-toggle");

    const navLinks = document.querySelector(".nav-links");

    const navItems = document.querySelectorAll(".nav-links a");

    const overlay = document.querySelector(".nav-overlay");

    /* ==========================
       Mobile Menu Toggle
    ========================== */

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            menuToggle.classList.toggle("active");

            navLinks.classList.toggle("active");

            document.body.classList.toggle("menu-open");

            overlay?.classList.toggle("active");

        });

    }

    /* ==========================
       Close Menu After Clicking Link
    ========================== */

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            menuToggle?.classList.remove("active");

            navLinks?.classList.remove("active");

            document.body.classList.remove("menu-open");

            overlay?.classList.remove("active");

        });

    });

    /* ==========================
       Navbar Scroll Effect
    ========================== */

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

    /* ==========================
   Active Navigation
========================== */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==========================
   Premium Smooth Scrolling
========================== */

navItems.forEach(link => {

    link.addEventListener("click", function(e){

        const targetId = this.getAttribute("href");

        if(!targetId.startsWith("#")) return;

        const targetSection = document.querySelector(targetId);

        if(!targetSection) return;

        e.preventDefault();

        const headerHeight = header.offsetHeight + 20;

        const targetPosition =
            targetSection.offsetTop - headerHeight;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});

});