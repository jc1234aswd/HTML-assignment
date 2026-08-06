// psuedo version of Google Adsense 

// Check if ads have been permanently removed, returns true if yes
let adsRemoved = sessionStorage.getItem("adsRemoved") === "true";

// Only start the timer if ads haven't been removed
let adInterval;

if (!adsRemoved) {  // if nvr click pay/ trial, continue showing ad
    adInterval = setInterval(showAd, 300000); // Every 10 minutes
} else {
    // Hide the ad immediately if the user has "paid"
    document.addEventListener("DOMContentLoaded", function () { //wait until website completely loaded
        let adScreen = document.getElementById("adScreen"); 
        if (adScreen) { //if is for safety check in case i accidentally delete anything to prevent crash
            adScreen.style.display = "none"; //hides advertisment
        }
    });
}

// Show the ad
function showAd() {
    let adScreen = document.getElementById("adScreen"); //finds ad popup
    if (adScreen) { //safety check
        adScreen.style.display = "flex"; //changes display prop to flex, making it visible again
    }
}

// Pay for ad-free experience
function removeAds() {
    let adScreen = document.getElementById("adScreen"); //finds ad popup
    if (adScreen) { //safety check
        adScreen.style.display = "none"; //hides ad
    }

    sessionStorage.setItem("adsRemoved", "true"); // impt feature to allow website to rmb that user paid and to stop displaying ad
 
    if (adInterval) { //check whether timer exists
        clearInterval(adInterval); //stop repeating timer
    }
}

// Continue with ads
function continueAds() {
    let adScreen = document.getElementById("adScreen"); //finds ad popup
    if (adScreen) { //safety check
        adScreen.style.display = "none"; //hides current ad after user click continue with ads
    }
}
