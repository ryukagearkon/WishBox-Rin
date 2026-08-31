// 🌸 WishBox Rin - Final JavaScript


/* =========================================
   💌 Letter
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const openBtn = document.getElementById("openBtn");
    const letter = document.getElementById("letter");

    if (openBtn && letter) {

        openBtn.addEventListener("click", function () {

            letter.style.display = "block";

        });

    }


    /* =========================================
       ✨ Page Fade In
       ========================================= */

    document.body.classList.add("page-fade-in");

    requestAnimationFrame(function () {

        requestAnimationFrame(function () {

            document.body.classList.add("page-ready");

        });

    });

});


/* =========================================
   🌫️ Page Fade Out + 🎵 Sound + Navigation
   ========================================= */

document.addEventListener("click", function (event) {

    const link = event.target.closest("a[href]");

    if (!link) {
        return;
    }


    const href = link.getAttribute("href");


    /* Ignore empty / special / external links */

    if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.target === "_blank"
    ) {
        return;
    }


    /* Prevent duplicate navigation */

    if (document.body.classList.contains("page-fade-out")) {
        event.preventDefault();
        return;
    }


    /* Stop normal navigation */

    event.preventDefault();


    /* 🎵 Page-switch sound */

    const pageSound = document.getElementById("pageSound");

    if (pageSound) {

        pageSound.currentTime = 0;

        const playPromise = pageSound.play();

        if (playPromise !== undefined) {

            playPromise.catch(function () {
                /* Browser may block audio until user interaction */
            });

        }

    }


    /* 🌫️ Fade current page out */

    document.body.classList.remove("page-fade-in");
    document.body.classList.remove("page-ready");

    document.body.classList.add("page-fade-out");


    /* 🌸 Navigate after fade */

    setTimeout(function () {

        window.location.href = href;

    }, 450);

});
