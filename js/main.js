/* ==========================================
   Rupesh Studio v2.1
   Main JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("section");

    sections.forEach(section => {

        section.classList.add("reveal");

    });

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add("active");

                obs.unobserve(entry.target);

            }

        });

    },{

        threshold:0.15

    });

    sections.forEach(section => {

        observer.observe(section);

    });

});

/* ==========================================
   EMAILJS INITIALIZE
========================================== */

emailjs.init({

    publicKey:"m52wOvbHxGV7OUpnR"

});