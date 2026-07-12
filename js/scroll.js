/* ==========================================
   Rupesh Studio v2.0
   Scroll Progress
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("progress-bar");

    if (!progressBar) return;

    function updateProgress() {

        const scrollTop =
            window.pageYOffset ||
            document.documentElement.scrollTop;

        const documentHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (scrollTop / documentHeight) * 100;

        progressBar.style.width = progress + "%";

    }

    window.addEventListener("scroll", updateProgress);

    updateProgress();

});