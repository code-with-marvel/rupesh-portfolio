/* ==========================================
   Rupesh Studio v2.0
   Counter Animation
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const speed = 80;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let count = 0;

            const increment = Math.ceil(target / speed);

            function updateCounter() {

                count += increment;

                if (count >= target) {

                    counter.textContent = target;

                    return;

                }

                counter.textContent = count;

                requestAnimationFrame(updateCounter);

            }

            updateCounter();

            observer.unobserve(counter);

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => {

        observer.observe(counter);

    });

});