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
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6EGTdOjkrhK8K2tv9FN6v0xEa6U_8vXqraIp6T0UoqA&s=10",
        name: "SengSo Crazy 2x2",
        description: "The centers don't turn together with the other pieces, a little harder to do.",
        fun: 2,
        complexity: 3,
        coolness: 3
    }, 
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOcn4uhg3fmEwEfmX0nxTPrI_MCgnVEsYfFUoIg4pBpg&s",
        name: "Barrel Cube",
        description: "Also known as the 3x3 cylinder.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_M5iliOOqDPCJOtHh8BYFO7vuYmTeQILbjJgYeB6Qgg&s",
        name: "Axis Cube",
        description: "3x3 varient, tilted the mechanisms of the original in some crazy way and added a cube on top.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTX3wWJ80l5IbC-IMXFfmedMD5eKOK1gCIK9SWflBCTQ&s=10",
        name: "Fisher Cube",
        description: "3x3 varient, tilted the mechanism 45 degree, there might be a little parity.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShL-rHjXpjvXR6KToTVtSYFzFFFBTMkXsQy65WbswkEg&s",
        name: "Windmill Cube",
        description: "3x3 varient, also moved the mechanism, called a windmill as there is a pattern to make it look like a windmill.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_gwC2RVd5MVzFOM8antO4YS_DIu-8SRsZaWjUpNoO0Q&s=10",
        name: "Twisted Cube",
        description: "Twisted a cube, nothing much to say about this.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwPCfV0j_BHSrIzNc2ncKp8UPRzfPEuvKREjXPd2GvaA&s=10",
        name: "Void Cube",
        description: "Remove the center of a cube, now its hollow. This surprisingly has parity too.",
        fun: 2,
        complexity: 3,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPvX1e8H0vCLd3Hoc9oAtVzvqE0_Q-xjAnCEvRNrdQtA&s",
        name: "Penrose Cube 3x3",
        description: "Blended the faces of the cubes, so multiple pieces can belong in the same position. 3 colors now instead of 6.",
        fun: 2,
        complexity: 3,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt0HtdsJaRGRt4Nergfaj60aF_F4gVivFiKsSEQ5bJqo9TIxejpTjqju4&s=10",
        name: "3x3 Gear Cube",
        description: "You solve one side and the other side solves itself, pretty cool concept for cube.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgTYTi7z8kH-gwlPpsV0RRE0PCJWJTxhamQB6NqHnH0w&s=10",
        name: "3x3 Gear Ball",
        description: "3x3 gear cube but shaped like a ball.",
        fun: 2,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5wOlBIwWCSq28f6Dj8ChIDrqrN8EqgAtUFqwROEGIxQ&s",
        name: "Puppet 1",
        description: "Internal mechanism is that of a 3x3, however, the large corners restrict proper solving techniques making it really difficult as there is little formula.",
        fun: 1,
        complexity: 5,
        coolness: 5
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDppSHDbLic2XwabjA2Z4UlpFpctGBTSVovDHUVbu2Dw&s=10",
        name: "Puppet 2",
        description: "Similar to the puppet 1, having corners that restrict moves. Surprisingly is a little easier as it is less restrictive though still hard.",
        fun: 1,
        complexity: 5,
        coolness: 5
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIUImBytZhWchkBogXhOh3rYhGBXvxuvacaKOBh620Lw&s=10",
        name: "Meffert's Pocket cube",
        description: "Also another bandaged cube variant, there is formulas for this tho but it is still hard.",
        fun: 4,
        complexity: 5,
        coolness: 5
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq7UDyWsFNJgPyZwfxvZ4C1lXySL9eYxq8St8Xs0EYjw&s=10",
        name: "Kilominx",
        description: "Not a cube, but a dodecahedron. Solve is pretty simple.",
        fun: 3,
        complexity: 2,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiJv3HtUvTiT21ve4opF8i2sj-mR6eudsIdnQbQS1CDg&s",
        name: "Megaminx",
        description: "Another layer after the kilo, mega. Just a little bit harder.",
        fun: 3,
        complexity: 3,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzD16eizClDqxTot6zyGKr0R63KjMS8ivExmpd7ZzOYA&s",
        name: "Pyraminx",
        description: "Not a cube but a tetrahedron, its a lot simpler than regular cubes.",
        fun: 3,
        complexity: 1,
        coolness: 2
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvohMXChwUeb1_w5__M13nHRuQF0wkqlInGX37qX28FA&s=10",
        name: "Pyraminx Duo",
        description: "Super duper simple, one of the simplest cube out there.",
        fun: 3,
        complexity: 1,
        coolness: 2
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVxwEoPheLdkZgoEsnzEJUwvQAOil5N59OqlNim7wCfw&s=10",
        name: "Rounded pyraminx",
        description: "Might be a bit confusing as multiple pieces can fit in the same location.",
        fun: 3,
        complexity: 1,
        coolness: 2
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1SShwVXDRWKGhw-mno4DobWbuVj9XQJeEhWK-xAo5zw&s=10",
        name: "Mastermorphix",
        description: "Looks like a pyraminx varient but is actually a 3x3 varient",
        fun: 3,
        complexity: 3,
        coolness: 3
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREdo1G9eMAPjJ9Wb6Y7-mz_1GGWxY9g2tURteHBSLXhw&s=10",
        name: "Square 1",
        description: "This cube works with 180 degree turns, while turning the top and bottom faces. Really smooth and sexy algorithms.",
        fun: 4,
        complexity: 3,
        coolness: 4
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg1UsM5d3_jkxINQSZUjtzVPt062MdASEwQ97ME_2CfA&s=10",
        name: "Skewb",
        description: "Solve uses the same algorithms as the pyraminx, algoritm is really easy and can solve this cube in a matter of seconds.",
        fun: 4,
        complexity: 2,
        coolness: 3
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

                <div class="card">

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
