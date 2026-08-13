// =====================================
// PAGE LOADING SPINNER
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const loadingScreen =
        document.getElementById("loadingScreen");


    // Find all links on the page
    const links =
        document.querySelectorAll("a");


    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const destination =
                link.getAttribute("href");


            // Ignore links that don't go anywhere
            if (!destination ||
                destination === "#") {

                return;

            }


            // Ignore section links
            if (destination.startsWith("#")) {

                return;

            }


            // Ignore external links
            if (link.target === "_blank") {

                return;

            }


            // Stop normal navigation
            event.preventDefault();


            // Show spinner
            loadingScreen.classList.add("show");


            // Navigate after 0.5 seconds
            setTimeout(function () {

                window.location.href =
                    destination;

            }, 500);

        });

    });

});
