// Check if ads have been permanently removed
let adsRemoved = sessionStorage.getItem("adsRemoved") === "true";

// Only start the timer if ads haven't been removed
let adInterval;

if (!adsRemoved) {
    adInterval = setInterval(showAd, 600000); // Every 10 minutes
} else {
    // Hide the ad immediately if the user has "paid"
    document.addEventListener("DOMContentLoaded", function () {
        let adScreen = document.getElementById("adScreen");
        if (adScreen) {
            adScreen.style.display = "none";
        }
    });
}

// Show the ad
function showAd() {
    let adScreen = document.getElementById("adScreen");
    if (adScreen) {
        adScreen.style.display = "flex";
    }
}

// Pay for ad-free experience
function removeAds() {
    let adScreen = document.getElementById("adScreen");
    if (adScreen) {
        adScreen.style.display = "none";
    }

    sessionStorage.setItem("adsRemoved", "true");

    if (adInterval) {
        clearInterval(adInterval);
    }
}

// Continue with ads
function continueAds() {
    let adScreen = document.getElementById("adScreen");
    if (adScreen) {
        adScreen.style.display = "none";
    }
}
