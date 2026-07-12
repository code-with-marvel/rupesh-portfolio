/* ==========================================
   Rupesh Studio v2.0
   Magnetic Buttons
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(
        ".primary-btn, .secondary-btn, .login-btn"
    );

    buttons.forEach(button => {

        button.addEventListener("mousemove", (e) => {

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.15}px, ${y * 0.15}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translate(0,0)";

        });

    });

});