// =====================================
// TRAIL DATA
// =====================================

const trails = [

    {
        name: "MacRitchie Reservoir",
        location: "Central Singapore",
        difficulty: "Moderate",
        distance: "11 km",
        duration: "3–4 hours",
        description:
            "A scenic trail through the Central Catchment Nature Reserve."
    },


    {
        name: "Bukit Timah Nature Reserve",
        location: "Central Singapore",
        difficulty: "Moderate",
        distance: "6 km",
        duration: "2–3 hours",
        description:
            "A popular nature reserve featuring Singapore's highest natural point."
    },


    {
        name: "Southern Ridges",
        location: "Southern Singapore",
        difficulty: "Easy",
        distance: "10 km",
        duration: "3–4 hours",
        description:
            "A scenic route connecting several parks and green spaces."
    },


    {
        name: "Chestnut Nature Park",
        location: "Central Singapore",
        difficulty: "Easy",
        distance: "5 km",
        duration: "2 hours",
        description:
            "A peaceful nature park with trails surrounded by lush greenery."
    },


    {
        name: "Coney Island Park",
        location: "Northeastern Singapore",
        difficulty: "Easy",
        distance: "4.5 km",
        duration: "1–2 hours",
        description:
            "A coastal trail with scenic views and natural habitats."
    },


    {
        name: "Pulau Ubin",
        location: "Northeastern Singapore",
        difficulty: "Moderate",
        distance: "Varies",
        duration: "2–4 hours",
        description:
            "Explore Singapore's rustic island landscapes by foot or bicycle."
    }

];



// =====================================
// DISPLAY TRAILS
// =====================================

function displayTrails() {

    const trailResults =
        document.getElementById("trailResults");


    // Clear the container

    trailResults.innerHTML = "";


    // Create a card for each trail

    trails.forEach(function (trail) {

        trailResults.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm">

                    <div class="card-body d-flex flex-column">


                        <h4 class="card-title">

                            🥾 ${trail.name}

                        </h4>


                        <p class="text-muted">

                            📍 ${trail.location}

                        </p>


                        <p>

                            <strong>Difficulty:</strong>
                            ${trail.difficulty}

                        </p>


                        <p>

                            <strong>Distance:</strong>
                            ${trail.distance}

                        </p>


                        <p>

                            <strong>Duration:</strong>
                            ${trail.duration}

                        </p>


                        <p>

                            ${trail.description}

                        </p>


                        <button
                            class="btn btn-outline-success mt-auto">

                            Learn More

                        </button>


                    </div>

                </div>

            </div>

        `;

    });

}



// =====================================
// START
// =====================================

displayTrails();



// =================================
// LOAD HIKES FROM LOCAL STORAGE
// =================================

// Get saved hikes from the browser

let savedHikes =
    localStorage.getItem("hikingEvents");


// If saved hikes exist, load them.
// Otherwise, start with an empty array.

let hikingEvents =
    savedHikes ? JSON.parse(savedHikes) : [];


// Find the area where hike cards will appear

const hikingPosts =
    document.getElementById("hikingPosts");


// =================================
// SHOW HIKE FORM
// =================================

function showHikeForm() {

    document.getElementById("hikeForm").style.display =
        "block";

}


// =================================
// HIDE HIKE FORM
// =================================

function hideHikeForm() {

    document.getElementById("hikeForm").style.display =
        "none";

}


// =================================
// HIKE FORM
// =================================

document
    .getElementById("hikeFormElement")
    .addEventListener("submit", function (event) {


        // Prevent the page from refreshing

        event.preventDefault();


        // Create a new hiking event

        const hike = {

            // Give the hike a unique ID

            id: Date.now(),


            name:
                document.getElementById("hikeName").value,


            trail:
                document.getElementById("hikeTrail").value,


            date:
                document.getElementById("hikeDate").value,


            time:
                document.getElementById("hikeTime").value,


            groupSize:
                document.getElementById("hikeGroupSize").value,


            contact:
                document.getElementById("hikeContact").value,


            // Creator starts as the
            // first participant

            participants: 1

        };


        // Add the hike to the array

        hikingEvents.push(hike);


        // Save the updated array

        localStorage.setItem(
            "hikingEvents",
            JSON.stringify(hikingEvents)
        );


        // Display the updated hikes

        displayHikes();


        // Clear the form

        event.target.reset();


        // Hide the form

        hideHikeForm();

    });


// =================================
// DISPLAY HIKES
// =================================

function displayHikes() {


    // Clear existing cards

    hikingPosts.innerHTML = "";


    // Display every hiking event

    hikingEvents.forEach(function (hike) {


        hikingPosts.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm border-success">

                    <div class="card-body d-flex flex-column">


                        <h4 class="card-title">

                            🥾 ${hike.trail}

                        </h4>


                        <p>

                            <strong>Organiser:</strong>
                            ${hike.name}

                        </p>


                        <p>

                            <strong>📅 Date:</strong>
                            ${hike.date}

                        </p>


                        <p>

                            <strong>⏰ Time:</strong>
                            ${hike.time}

                        </p>


                        <p>

                            <strong>👥 Group Size:</strong>
                            ${hike.groupSize}

                        </p>


                        <p>

                            <strong>Joined:</strong>
                            ${hike.participants}
                            /
                            ${hike.groupSize}

                        </p>


                        <!-- Join button -->

                        <button
                            class="btn btn-success mt-auto"
                            onclick="joinHike(${hike.id})">

                            Join Hike

                        </button>


                        <!-- Contact organiser -->

                        <a
                            href="mailto:${hike.contact}"
                            class="btn btn-outline-primary mt-2">

                            Contact Organiser

                        </a>


                        <!-- Delete button -->

                        <button
                            class="btn btn-outline-danger mt-2"
                            onclick="deleteHike(${hike.id})">

                            Delete Hike

                        </button>


                    </div>

                </div>

            </div>

        `;

    });

}


// =================================
// JOIN HIKE
// =================================

function joinHike(hikeId) {


    // Find the selected hike

    const hike =
        hikingEvents.find(function (hike) {

            return hike.id === hikeId;

        });


    // Make sure the hike exists

    if (!hike) {

        return;

    }


    // Check if the hike is full

    if (
        hike.participants >=
        Number(hike.groupSize)
    ) {

        alert(
            "Sorry, this hike is already full."
        );

        return;

    }


    // Add one participant

    hike.participants++;


    // Save updated data

    localStorage.setItem(
        "hikingEvents",
        JSON.stringify(hikingEvents)
    );


    // Refresh the cards

    displayHikes();


    alert(
        "You have joined the hike!"
    );

}


// =================================
// DELETE HIKE
// =================================

function deleteHike(hikeId) {


    // Ask for confirmation

    const confirmed = confirm(
        "Are you sure you want to delete this hike?"
    );


    // Stop if the user clicks Cancel

    if (!confirmed) {

        return;

    }


    // Remove the selected hike

    hikingEvents =
        hikingEvents.filter(function (hike) {

            return hike.id !== hikeId;

        });


    // Update local storage

    localStorage.setItem(
        "hikingEvents",
        JSON.stringify(hikingEvents)
    );


    // Refresh the cards

    displayHikes();

}


// =================================
// DISPLAY SAVED HIKES ON PAGE LOAD
// =================================

displayHikes();
