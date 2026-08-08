const cubes = [

    {
        image: "../Pictures/Aiden/Cubes/2x2.jpg",
        name: "Rubik's 2x2",
        description: "Simplest cube, the predecessor of the famous 3x3.",
        fun: 3,
        complexity: 1,
        coolness: 1
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmIc6Gq7PJ8VAB9p82IbKYJOJVRD9X6FxhtpjQQdxlZw&s=10",
        name: "Rubik's 3x3",
        description: "The classic Rubik's Cube.",
        fun: 3,
        complexity: 2,
        coolness: 1
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5nTtHYawHa5aJmJNzEhyMl1eV9Qf4BAp0MqRB3fpBfg&s=10",
        name: "Rubik's 4x4",
        description: "Slightly harder than the regular 3x3. Has parity which is annoying to solve.",
        fun: 3,
        complexity: 3,
        coolness: 2
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkroY4jVOM7l9bI7JyzZ_ZMujI0QSgJ0gtf1HMmC7X1g&s=10",
        name: "Rubik's 5x5",
        description: "It is surprisingly easier than the 4x4 due to the lack of parity. It is also a lot more fun to solve while being impressive.",
        fun: 3,
        complexity: 3,
        coolness: 3
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnStoV6FPgnxc0z2Vj9D814XdFx-lRx0vp7k3na_mAQ&s=10",
        name: "Rubik's 6x6",
        description: "The 6x6 is much more difficult than the 5x5 due to the parity. Even numbered cubes are a lot more complex than odd numbered cubes.",
        fun: 3,
        complexity: 4,
        coolness: 4
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtsUCPtA0EM8ovvF8SxiJEpXN2WI9gAGPDP_8jEY2nPg&s=10",
        name: "Rubik's 7x7",
        description: "The largest cube that I own. It is a good cube to solve when I am bored. Takes me about half an hour to solve it.",
        fun: 4,
        complexity: 4,
        coolness: 5
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVFGRmhGdrFjmlUGvymftbU7hajcCTZ3E7GAoVvPfFHw&s=10",
        name: "2x2x3 Cuboid",
        description: "Regular cubes aint enough, here comes a the simplest rectangle/cuboid.",
        fun: 3,
        complexity: 1,
        coolness: 2
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobTU67ZhONLOxWWUB-lsbmxMQ5NWQ4uMN-OgjMmxjEQ&s=10",
        name: "2x2x4 Cuboid",
        description: "Longest cube I've got. Its pretty similar to a 2x2 with a cherry on top.",
        fun: 3,
        complexity: 2,
        coolness: 3
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShUV1Ykki8FLI5EQYeO_njD8eeQih9Kek_oe3vGe-hgg&s=10",
        name: "3x3x2 Cuboid",
        description: "Double-layered pancake",
        fun: 3,
        complexity: 3,
        coolness: 3
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU5EwN28NpclI9e2_a0vnsgpbBAkTFUlK6oy-nE6kNSA&s=10",
        name: "Floppy Ghost Cube",
        description: "Goofy little cube, super small, star pancake, simple to solve, and fun to play with. Thought it belonged with mirror cubes.",
        fun: 2,
        complexity: 2,
        coolness: 2
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPhz07Reuv38yo3_aob8PN_YyGTa7b8a6-a7eo2qyWMQ&s=10",
        name: "2x2 Mirror Cube",
        description: "Just easier mirror, solve is similar to 2x2.",
        fun: 3,
        complexity: 1,
        coolness: 1
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNzFISwdwmQwgUsggxK_cFY7OcSPdy8gAbL9i8vss5tg&s=10",
        name: "3x3 Mirror Cube",
        description: "Solve by shape and not colour, pretty basic like regular 3x3.",
        fun: 3,
        complexity: 2,
        coolness: 2
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGOUUJoBUdeA_mnv32dHRCfVTwxwL8T5EenLISQNCHpQ&s=10",
        name: "Siamese Mirror Cube",
        description: "3x3 mirror conjoined basically, although not really basic at all but stupid hard to solve as the pieces get in each other's way.",
        fun: 1,
        complexity: 5,
        coolness: 5
    },

    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsI6D91ergKstUHgVEauSRDNuGEw0dvS_AJvOGNCzQsA&s=10",
        name: "Ghost Cube",
        description: "3x3 mirror + axis cube + axis cube. This is on another dimension.",
        fun: 2,
        complexity: 5,
        coolness: 4
    },
];


const collectionGoal = 100;

const cubesPerPage = 8;

let currentPage = 1;

let searchTerm = "";

let ratingSort = "none";
let sortOrder = "desc";

const ratingButton =
    document.getElementById("ratingButton");

const orderButton =
    document.getElementById("orderButton");

const ratingDropdown =
    document.getElementById("ratingDropdown");

const orderDropdown =
    document.getElementById("orderDropdown");

const cubeContainer =
    document.getElementById("cubeContainer");

const pagination =
    document.getElementById("pagination");

const form =
    document.getElementById("cubeForm");

const cubeSearch =
    document.getElementById("cubeSearch");


// =========================
// SEARCH
// =========================

function getFilteredCubes() {

    const nameMatches = cubes.filter(function (cube) {

        return cube.name
            .toLowerCase()
            .includes(searchTerm);

    });

    const descriptionMatches = cubes.filter(function (cube) {

        return cube.description
            .toLowerCase()
            .includes(searchTerm)

            && !cube.name
                .toLowerCase()
                .includes(searchTerm);

    });

    return [
        ...nameMatches,
        ...descriptionMatches
    ];
}

function getSortedCubes() {

    let filteredCubes = getFilteredCubes();

    // Don't sort if no category is selected
    if (ratingSort === "none") {
        return filteredCubes;
    }

    filteredCubes.sort(function (a, b) {

        if (sortOrder === "asc") {
            return a[ratingSort] - b[ratingSort];
        }

        return b[ratingSort] - a[ratingSort];

    });

    return filteredCubes;
}

// =========================
// STAR FUNCTION
// =========================

function stars(num) {

    let output = "";

    for (let i = 0; i < num; i++) {

        output += "⭐";

    }

    return output;
}


// =========================
// DISPLAY CUBES
// =========================

function displayCubes() {

    cubeContainer.innerHTML = "";

    const filteredCubes =
        getSortedCubes();

    const start =
        (currentPage - 1) * cubesPerPage;

    const end =
        start + cubesPerPage;

    const cubesToDisplay =
        filteredCubes.slice(start, end);


    // No results

    if (cubesToDisplay.length === 0) {

        cubeContainer.innerHTML = `

            <div class="col-12 text-center py-5">

                <h3>🔍 No cubes found</h3>

                <p class="text-muted">
                    Try searching for a different cube.
                </p>

            </div>

        `;

        pagination.innerHTML = "";

        return;
    }


    // Create cards

    cubesToDisplay.forEach(function (cube) {

        cubeContainer.innerHTML += `

            <div class="col-md-6 col-lg-3 cube-column">

                <div class="cube-card">

                    <!-- IMAGE -->

                    <div class="cube-image-container">

                        <img
                            src="${cube.image}"
                            alt="${cube.name}"
                            class="cube-image">

                    </div>


                    <!-- CARD BODY -->

                    <div class="cube-card-body">

                        <h3>
                            ${cube.name}
                        </h3>


                        <p class="cube-description">
                            ${cube.description}
                        </p>


                        <!-- RATINGS -->

                        <div class="cube-ratings">

                            <div class="rating">

                                <span>
                                    🎉 Fun
                                </span>

                                <span>
                                    ${stars(cube.fun)}
                                </span>

                            </div>


                            <div class="rating">

                                <span>
                                    🧠 Complexity
                                </span>

                                <span>
                                    ${stars(cube.complexity)}
                                </span>

                            </div>


                            <div class="rating">

                                <span>
                                    😎 Coolness
                                </span>

                                <span>
                                    ${stars(cube.coolness)}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        `;

    });


    displayPagination();
}


// =========================
// SEARCH EVENT
// =========================

cubeSearch.addEventListener("input", function () {

    searchTerm =
        cubeSearch.value
            .toLowerCase()
            .trim();

    currentPage = 1;

    displayCubes();

});

// =========================
// FILTER DROPDOWNS
// =========================

ratingButton.addEventListener("click", function () {

    ratingDropdown.classList.toggle("show");

    orderDropdown.classList.remove("show");

});


orderButton.addEventListener("click", function () {

    orderDropdown.classList.toggle("show");

    ratingDropdown.classList.remove("show");

});


// Rating options

ratingDropdown.querySelectorAll("button")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            ratingSort =
                button.dataset.value;

            ratingButton.textContent =
                button.textContent;

            ratingDropdown.classList.remove("show");

            currentPage = 1;

            displayCubes();

        });

    });


// Sort order options

orderDropdown.querySelectorAll("button")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            sortOrder =
                button.dataset.value;

            orderButton.textContent =
                button.textContent;

            orderDropdown.classList.remove("show");

            currentPage = 1;

            displayCubes();

        });

    });


// Close dropdown when clicking elsewhere

document.addEventListener("click", function (event) {

    if (!event.target.closest(".cube-filter")) {

        ratingDropdown.classList.remove("show");
        orderDropdown.classList.remove("show");

    }

});

// =========================
// PAGINATION
// =========================

function displayPagination() {

    pagination.innerHTML = "";

    const filteredCubes =
        getSortedCubes();

    const totalPages =
        Math.ceil(
            filteredCubes.length /
            cubesPerPage
        );


    // Only show pagination if needed

    if (totalPages <= 1) {
        return;
    }


    // Previous

    pagination.innerHTML += `

        <li class="page-item
            ${currentPage === 1 ? "disabled" : ""}">

            <a
                class="page-link"
                href="#"
                onclick="
                    changePage(${currentPage - 1});
                    return false;
                ">

                ←

            </a>

        </li>

    `;


    // Page numbers

    for (
        let page = 1;
        page <= totalPages;
        page++
    ) {

        pagination.innerHTML += `

            <li class="page-item
                ${page === currentPage ? "active" : ""}">

                <a
                    class="page-link"
                    href="#"
                    onclick="
                        changePage(${page});
                        return false;
                    ">

                    ${page}

                </a>

            </li>

        `;

    }


    // Next

    pagination.innerHTML += `

        <li class="page-item
            ${currentPage === totalPages ? "disabled" : ""}">

            <a
                class="page-link"
                href="#"
                onclick="
                    changePage(${currentPage + 1});
                    return false;
                ">

                →

            </a>

        </li>

    `;
}


// =========================
// CHANGE PAGE
// =========================

function changePage(page) {

    const filteredCubes =
        getSortedCubes();

    const totalPages =
        Math.ceil(
            filteredCubes.length /
            cubesPerPage
        );


    if (
        page < 1 ||
        page > totalPages
    ) {
        return;
    }


    currentPage = page;

    displayCubes();


    document
        .getElementById("cubeContainer")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =========================
// UPDATE STATISTICS
// =========================

function updateStatistics() {

    const count =
        cubes.length;


    document.getElementById("cubeCount")
        .textContent = count;


    document.getElementById("goalText")
        .textContent =
        `${count} / ${collectionGoal}`;


    const percentage =
        Math.min(
            Math.round(
                (count / collectionGoal) * 100
            ),
            100
        );


    document.getElementById("goalProgress")
        .style.width =
        `${percentage}%`;


    document.getElementById("goalPercentage")
        .textContent =
        `${percentage}% Complete`;

}


// =========================
// INITIAL DISPLAY
// =========================

displayCubes();

updateStatistics();


// =========================
// ADD CUBE
// =========================

form.addEventListener("submit", function (event) {

    event.preventDefault();


    cubes.push({

        image:
            document.getElementById("image").value,

        name:
            document.getElementById("name").value,

        description:
            document.getElementById("description").value,

        fun:
            Number(
                document.getElementById("fun").value
            ),

        complexity:
            Number(
                document.getElementById("complexity").value
            ),

        coolness:
            Number(
                document.getElementById("coolness").value
            )

    });


    currentPage =
        Math.ceil(
            cubes.length /
            cubesPerPage
        );


    displayCubes();

    updateStatistics();

    form.reset();

});