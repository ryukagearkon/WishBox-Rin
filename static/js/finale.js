/* =========================================================
   WISHBOX RIN — FINALE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const closeButton =
        document.getElementById("rinCloseWishBox");

    const confirmPopup =
        document.getElementById("rinConfirmPopup");

    const thankPopup =
        document.getElementById("rinThankPopup");

    const stayButton =
        document.getElementById("rinStayButton");

    const leaveButton =
        document.getElementById("rinLeaveButton");

    const thanksButton =
        document.getElementById("rinThanksButton");


    /* OPEN CONFIRMATION POPUP */

    if (closeButton && confirmPopup) {

        closeButton.addEventListener("click", function () {

            confirmPopup.classList.add("rin-show");

        });

    }


    /* STAY IN WISHBOX */

    if (stayButton && confirmPopup) {

        stayButton.addEventListener("click", function () {

            confirmPopup.classList.remove("rin-show");

        });

    }


    /* LEAVE WISHBOX */

    if (leaveButton && confirmPopup && thankPopup) {

        leaveButton.addEventListener("click", function () {

            confirmPopup.classList.remove("rin-show");

            setTimeout(function () {

                thankPopup.classList.add("rin-show");

            }, 250);

        });

    }


    /* FINAL THANKS BUTTON */

    if (thanksButton && thankPopup) {

        thanksButton.addEventListener("click", function () {

            window.location.href = "/";

        });

    }


    /* CLICK OUTSIDE POPUP */

    [confirmPopup, thankPopup].forEach(function (popup) {

        if (!popup) return;

        popup.addEventListener("click", function (event) {

            if (event.target === popup) {

                popup.classList.remove("rin-show");

            }

        });

    });

});
