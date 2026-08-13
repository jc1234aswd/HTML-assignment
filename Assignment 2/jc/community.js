// =================================
// LOAD MENTORS FROM LOCAL STORAGE
// =================================

// Get saved mentors from the browser
let savedMentors = localStorage.getItem("mentors");

// If saved mentors exist, load them.
// Otherwise, start with an empty array.
let mentors = savedMentors ? JSON.parse(savedMentors) : [];


// Find the area where mentor cards will appear
const posts = document.getElementById("communityPosts");


// =================================
// MENTOR FORM
// =================================

document.getElementById("mentorFormElement").addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // Create a new mentor object
    const mentor = {

        // Give the mentor a unique ID
        id: Date.now(),

        name: document.getElementById("mentorName").value,

        rating: document.getElementById("mentorRating").value,

        platform: document.getElementById("mentorPlatform").value,

        teach: document.getElementById("mentorTeach").value,

        availability: document.getElementById("mentorAvailability").value,

        contact: document.getElementById("mentorContact").value

    };


    // Add the mentor to the array
    mentors.push(mentor);


    // Save the updated array to localStorage
    localStorage.setItem("mentors", JSON.stringify(mentors));


    // Display the updated mentor list
    displayMentors();


    // Clear the form
    event.target.reset();

});

function showMentorForm() {

    document.getElementById("mentorForm").style.display =
        "block";

}


function hideMentorForm() {

    document.getElementById("mentorForm").style.display =
        "none";

}


// =================================
// DISPLAY MENTORS
// =================================

function displayMentors() {

    // Clear existing mentor cards
    posts.innerHTML = "";


    // Display every mentor
    mentors.forEach(function (mentor) {

        posts.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm border-success">

                    <div class="card-body d-flex flex-column">

                        <h4 class="card-title">
                            🎓 ${mentor.name}
                        </h4>

                        <p>
                            <strong>Rating:</strong>
                            ${mentor.rating}
                        </p>

                        <p>
                            <strong>Platform:</strong>
                            ${mentor.platform}
                        </p>

                        <p>
                            <strong>Can Teach:</strong>
                            ${mentor.teach}
                        </p>

                        <p>
                            <strong>Availability:</strong>
                            ${mentor.availability}
                        </p>


                        <p>
                            <strong>Email</strong>
                            ${mentor.contact}
                        </p>


                        <!-- Delete button -->

                        <button
                            class="visit-btn mt-2"
                            onclick="deleteMentor(${mentor.id})">

                            Delete Profile

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// =================================
// DELETE MENTOR
// =================================

function deleteMentor(mentorId) {

    // Ask the user for confirmation
    const confirmed = confirm(
        "Are you sure you want to delete this mentor profile?"
    );


    // If they click Cancel, stop here
    if (!confirmed) {
        return;
    }


    // Remove the mentor with the matching ID
    mentors = mentors.filter(function (mentor) {

        return mentor.id !== mentorId;

    });


    // Update localStorage
    localStorage.setItem("mentors", JSON.stringify(mentors));


    // Refresh the mentor cards
    displayMentors();

}


// =================================
// DISPLAY SAVED MENTORS ON PAGE LOAD
// =================================

displayMentors();
