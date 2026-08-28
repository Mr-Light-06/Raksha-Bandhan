let currentScreen = "screen-1";
let previousScreens = [];


/* =========================================
   GET SCREEN
========================================= */

function getScreen(screenName) {
    // Allows both "screen1" and "screen-1"
    if (!screenName.includes("-")) {
        screenName = screenName.replace("screen", "screen-");
    }

    return document.querySelector("." + screenName);
}


/* =========================================
   GO TO SCREEN
========================================= */

function goToScreen(screenId) {

    const next = getScreen(screenId);
    const current = getScreen(currentScreen);

    if (!next) {
        console.error("Screen not found:", screenId);
        return;
    }

    if (currentScreen !== screenId) {
        previousScreens.push(currentScreen);
    }

    if (current) {
        current.classList.remove("active");
    }

    next.classList.add("active");

    // Always store the correct format
    if (!screenId.includes("-")) {
        screenId = screenId.replace("screen", "screen-");
    }

    currentScreen = screenId;
}


/* =========================================
   BACK BUTTON
========================================= */

function goBack() {

    if (previousScreens.length === 0) {
        return;
    }

    const current = getScreen(currentScreen);

    const previousId = previousScreens.pop();

    const previous = getScreen(previousId);

    if (current) {
        current.classList.remove("active");
    }

    if (previous) {
        previous.classList.add("active");
    }

    currentScreen = previousId;
}


/* =========================================
   PHOTO UPLOAD
========================================= */

function previewPhoto(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        const preview =
            document.getElementById("photo-preview");

        if (!preview) {
            return;
        }

        preview.innerHTML = "";

        const image =
            document.createElement("img");

        image.src = e.target.result;

        image.alt = "Uploaded memory";

        preview.appendChild(image);
    };

    reader.readAsDataURL(file);
}


/* =========================================
   OPEN GIFT
========================================= */

function openGift() {

    createConfetti();

    setTimeout(function () {

        goToScreen("screen7");

    }, 600);
}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const container =
        document.getElementById("confetti");

    if (!container) {
        return;
    }

    const symbols = [
        "♡",
        "✦",
        "✧",
        "✿"
    ];

    for (let i = 0; i < 50; i++) {

        const piece =
            document.createElement("span");

        piece.className =
            "confetti-piece";

        piece.innerText =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.animationDuration =
            2.5 +
            Math.random() * 2.5 +
            "s";

        container.appendChild(piece);

        setTimeout(function () {

            piece.remove();

        }, 6000);
    }
}


/* =========================================
   RESTART WEBSITE
========================================= */

function restartWebsite() {

    document
        .querySelectorAll(".screen")
        .forEach(function (screen) {

            screen.classList.remove("active");

        });

    const first =
        document.querySelector(".screen-1");

    if (first) {
        first.classList.add("active");
    }

    currentScreen = "screen-1";

    previousScreens = [];

    const confetti =
        document.getElementById("confetti");

    if (confetti) {
        confetti.innerHTML = "";
    }

    const gift =
        document.querySelector(".gift");

    if (gift) {

        gift.style.transform = "";

        gift.style.opacity = "1";

    }
}