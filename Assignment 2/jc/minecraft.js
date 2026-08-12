// =================================
// LOAD POSTS FROM LOCAL STORAGE
// =================================

// Get saved Minecraft posts

let savedMinecraftPosts =
    localStorage.getItem("minecraftPosts");


// If posts exist, load them.
// Otherwise, start with an empty array.

let minecraftPosts =
    savedMinecraftPosts
        ? JSON.parse(savedMinecraftPosts)
        : [];


// Find the area where posts will appear

const posts =
    document.getElementById("minecraftPosts");


// =================================
// SHOW FORM
// =================================

function showMinecraftForm() {

    document.getElementById("minecraftForm").style.display =
        "block";

}


// =================================
// HIDE FORM
// =================================

function hideMinecraftForm() {

    document.getElementById("minecraftForm").style.display =
        "none";

}


// =================================
// COMMUNITY FORM
// =================================

document
    .getElementById("minecraftFormElement")
    .addEventListener("submit", function (event) {


        // Prevent the page from refreshing

        event.preventDefault();


        // Create a new post

        const post = {

            // Give the post a unique ID

            id: Date.now(),


            name:
                document.getElementById("minecraftName").value,


            mode:
                document.getElementById("minecraftMode").value,


            platform:
                document.getElementById("minecraftPlatform").value,


            details:
                document.getElementById("minecraftDetails").value,


            maxPlayers:
                document.getElementById("minecraftPlayers").value,


            contact:
                document.getElementById("minecraftContact").value

        };


        // Add the post to the array

        minecraftPosts.push(post);


        // Save posts to localStorage

        localStorage.setItem(
            "minecraftPosts",
            JSON.stringify(minecraftPosts)
        );


        // Display the updated posts

        displayMinecraftPosts();


        // Clear the form

        event.target.reset();


        // Hide the form

        hideMinecraftForm();

    });


// =================================
// DISPLAY POSTS
// =================================

function displayMinecraftPosts() {


    // Clear existing cards

    posts.innerHTML = "";


    // Display every post

    minecraftPosts.forEach(function (post) {


        posts.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm border-dark">

                    <div class="card-body d-flex flex-column">


                        <h4 class="card-title">

                            🎮 ${post.name}

                        </h4>


                        <p>

                            <strong>Game Mode:</strong>
                            ${post.mode}

                        </p>


                        <p>

                            <strong>Platform:</strong>
                            ${post.platform}

                        </p>


                        <p>

                            <strong>Looking For:</strong>

                        </p>

                        <p>

                            ${post.details}

                        </p>


                        <p>

                            <strong>Maximum Players:</strong>
                            ${post.maxPlayers}

                        </p>


                        <!-- Contact button -->

                        <a
                            href="mailto:${post.contact}"
                            class="btn btn-primary mt-auto">

                            Contact Player

                        </a>


                        <!-- Delete button -->

                        <button
                            class="btn btn-outline-danger mt-2"
                            onclick="deleteMinecraftPost(${post.id})">

                            Delete Post

                        </button>


                    </div>

                </div>

            </div>

        `;

    });

}


// =================================
// DELETE POST
// =================================

function deleteMinecraftPost(postId) {


    // Ask for confirmation

    const confirmed = confirm(
        "Are you sure you want to delete this post?"
    );


    // Stop if Cancel is clicked

    if (!confirmed) {

        return;

    }


    // Remove the selected post

    minecraftPosts =
        minecraftPosts.filter(function (post) {

            return post.id !== postId;

        });


    // Update localStorage

    localStorage.setItem(
        "minecraftPosts",
        JSON.stringify(minecraftPosts)
    );


    // Refresh the cards

    displayMinecraftPosts();

}


// =================================
// DISPLAY SAVED POSTS ON PAGE LOAD
// =================================

displayMinecraftPosts();
