console.log("Contact JS Loaded");

document.addEventListener("DOMContentLoaded", () => {

    console.log("DOM loaded");

    const contactForm = document.getElementById("contact-form");

    emailjs.init({
        publicKey: "m52wOvbHxGV7OUpnR"
    });

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        console.log("Sending...");

        const submitBtn = contactForm.querySelector("button[type='submit']");

        submitBtn.disabled = true;

        submitBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Sending...
`;

        emailjs.sendForm(
            "service_kin61hm",
            "template_tt6ytqa",
            this
        )
        .then(function () {

            Toastify({

    text: "✅ Message sent successfully!",

    duration: 3500,

    gravity: "top",

    position: "right",

    stopOnFocus: true,

    style: {

        background: "linear-gradient(135deg, #22c55e, #16a34a)",

        borderRadius: "12px"

    }

}).showToast();

            contactForm.reset();

            submitBtn.disabled = false;

            submitBtn.innerHTML = `
            <i class="fa-solid fa-paper-plane"></i>
            Send Message
`;

        })
        .catch(function (error) {

            console.error("EmailJS Error:", error);

            Toastify({

    text: "❌ Failed to send message. Please try again.",

    duration: 4000,

    gravity: "top",

    position: "right",

    stopOnFocus: true,

    style: {

        background: "linear-gradient(135deg, #ef4444, #dc2626)",

        borderRadius: "12px"

    }


}).showToast();

 submitBtn.disabled = false;

    submitBtn.innerHTML = `
        <i class="fa-solid fa-paper-plane"></i>
        Send Message
    `;

        });

    });

});