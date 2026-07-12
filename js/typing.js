/* ==========================================
   Rupesh Studio v2.0
   Typing Animation
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.querySelector(".typing-text");

    if (!typingElement) return;

    const words = [
        "Software Developer",
        "AI Software Engineer",
        "Frontend Developer",
        "CSC Software Creator",
        "Future Entrepreneur"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1800);

                return;
            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect, deleting ? 45 : 90);

    }

    typeEffect();

});