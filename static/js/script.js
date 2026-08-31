/* =========================================================
   WISHBOX RIN — MAIN JAVASCRIPT
   ========================================================= */


document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       PAGE FADE SYSTEM
       ===================================================== */

    document.body.classList.add("page-fade-in");

    setTimeout(function () {

        document.body.classList.add("page-ready");

    }, 50);



    /* =====================================================
       PAGE SWITCH SOUND + FADE
       ===================================================== */

    const pageSound =
        document.getElementById("pageSound");


    const navigationLinks =
        document.querySelectorAll(
            'a[href]:not(.gift-preview-link):not(.download-link)'
        );


    navigationLinks.forEach(function (link) {


        link.addEventListener("click", function (event) {


            const href =
                link.getAttribute("href");


            if (

                !href ||

                href.startsWith("#") ||

                href.startsWith("javascript:")

            ) {

                return;

            }


            event.preventDefault();


            if (pageSound) {

                pageSound.currentTime = 0;

                pageSound.play().catch(function () {

                    /* Browser may block sound */

                });

            }


            document.body.classList.remove(
                "page-ready"
            );


            document.body.classList.add(
                "page-fade-out"
            );


            setTimeout(function () {

                window.location.href = href;

            }, 350);


        });


    });



    /* =====================================================
       GIFT IMAGE PREVIEW SYSTEM
       ===================================================== */

    const previewLinks =
        document.querySelectorAll(
            ".gift-preview-link"
        );


    const modal =
        document.getElementById(
            "giftPreviewModal"
        );


    if (!modal || previewLinks.length === 0) {

        return;

    }


    const previewImage =
        document.getElementById(
            "previewImage"
        );


    const previewTitle =
        document.getElementById(
            "previewTitle"
        );


    const closeButton =
        document.getElementById(
            "closePreview"
        );


    const previousButton =
        document.getElementById(
            "previewPrevious"
        );


    const nextButton =
        document.getElementById(
            "previewNext"
        );


    let currentIndex = 0;

    let previewHistoryOpen = false;



    /* =====================================================
       OPEN PREVIEW
       ===================================================== */

    function openPreview(index) {


        currentIndex = index;


        const link =
            previewLinks[currentIndex];


        const image =
            link.querySelector("img");


        if (!image) {

            return;

        }


        previewImage.src =
            image.src;


        previewImage.alt =
            image.alt;


        previewTitle.textContent =
            image.alt ||
            "Gift Preview 🎁";


        modal.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";


        if (!previewHistoryOpen) {

            history.pushState(

                {
                    giftPreview: true
                },

                ""

            );

            previewHistoryOpen = true;

        }


    }



    /* =====================================================
       CLOSE PREVIEW
       ===================================================== */

    function closePreview() {


        modal.classList.remove(
            "show"
        );


        document.body.style.overflow =
            "";


    }



    /* =====================================================
       CHANGE PREVIEW
       ===================================================== */

    function changePreview() {


        const link =
            previewLinks[currentIndex];


        const image =
            link.querySelector("img");


        if (!image) {

            return;

        }


        previewImage.style.opacity =
            "0";


        setTimeout(function () {


            previewImage.src =
                image.src;


            previewImage.alt =
                image.alt;


            previewTitle.textContent =
                image.alt ||
                "Gift Preview 🎁";


            previewImage.style.opacity =
                "1";


        }, 150);


    }



    /* =====================================================
       NEXT GIFT
       ===================================================== */

    function showNextGift() {


        currentIndex++;


        if (
            currentIndex >=
            previewLinks.length
        ) {

            currentIndex = 0;

        }


        changePreview();


    }



    /* =====================================================
       PREVIOUS GIFT
       ===================================================== */

    function showPreviousGift() {


        currentIndex--;


        if (currentIndex < 0) {

            currentIndex =
                previewLinks.length - 1;

        }


        changePreview();


    }



    /* =====================================================
       CLICK GIFT IMAGE
       ===================================================== */

    previewLinks.forEach(
        function (link, index) {


            link.addEventListener(
                "click",
                function (event) {


                    event.preventDefault();


                    openPreview(index);


                }
            );


        }
    );



    /* =====================================================
       CLOSE BUTTON
       ===================================================== */

    if (closeButton) {


        closeButton.addEventListener(
            "click",
            function () {


                if (previewHistoryOpen) {

                    history.back();

                } else {

                    closePreview();

                }


            }
        );


    }



    /* =====================================================
       NEXT BUTTON
       ===================================================== */

    if (nextButton) {


        nextButton.addEventListener(
            "click",
            function () {


                showNextGift();


            }
        );


    }



    /* =====================================================
       PREVIOUS BUTTON
       ===================================================== */

    if (previousButton) {


        previousButton.addEventListener(
            "click",
            function () {


                showPreviousGift();


            }
        );


    }



    /* =====================================================
       MOBILE BACK BUTTON
       ===================================================== */

    window.addEventListener(
        "popstate",
        function () {


            if (
                modal.classList.contains(
                    "show"
                )
            ) {


                closePreview();


                previewHistoryOpen =
                    false;


            }


        }
    );



    /* =====================================================
       CLICK OUTSIDE IMAGE TO CLOSE
       ===================================================== */

    modal.addEventListener(
        "click",
        function (event) {


            if (
                event.target === modal
            ) {


                if (previewHistoryOpen) {

                    history.back();

                } else {

                    closePreview();

                }


            }


        }
    );



    /* =====================================================
       ESCAPE KEY
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {


            if (

                event.key === "Escape" &&

                modal.classList.contains(
                    "show"
                )

            ) {


                if (previewHistoryOpen) {

                    history.back();

                } else {

                    closePreview();

                }


            }


        }
    );



    /* =====================================================
       MOBILE SWIPE SYSTEM
       ===================================================== */

    let touchStartX = 0;

    let touchEndX = 0;


    modal.addEventListener(
        "touchstart",
        function (event) {


            touchStartX =
                event.changedTouches[0].screenX;


        },
        {
            passive: true
        }
    );



    modal.addEventListener(
        "touchend",
        function (event) {


            touchEndX =
                event.changedTouches[0].screenX;


            const swipeDistance =
                touchEndX -
                touchStartX;


            if (
                Math.abs(
                    swipeDistance
                ) < 60
            ) {

                return;

            }


            if (swipeDistance < 0) {

                showNextGift();

            } else {

                showPreviousGift();

            }


        },
        {
            passive: true
        }
    );


});
