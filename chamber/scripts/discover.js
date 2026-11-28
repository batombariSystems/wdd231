import { attractions } from "../data/discover.mjs";

// =====================================
// DISPLAY THE EIGHT ATTRACTIONS
// =====================================

const discoverGrid = document.querySelector("#discover-grid");

function displayAttractions(items) {

    discoverGrid.innerHTML = "";

    items.forEach((place) => {

        const card = document.createElement("article");
        card.classList.add("discover-card");
        card.id = place.id;

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = `images/${place.image}`;
        image.alt = `${place.name} in Abuja, Nigeria`;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.classList.add("learn-more");
        button.type = "button";

        button.addEventListener("click", () => {

            const searchAddress = encodeURIComponent(
                `${place.name}, ${place.address}`
            );

            window.open(
                `https://www.google.com/maps/search/?api=1&query=${searchAddress}`,
                "_blank",
                "noopener,noreferrer"
            );

        });

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverGrid.appendChild(card);

    });

}

// Display the attractions
displayAttractions(attractions);


// =====================================
// LAST VISIT MESSAGE USING LOCALSTORAGE
// =====================================

const visitMessage = document.querySelector("#visit-message");

const currentVisit = Date.now();

const previousVisit = localStorage.getItem("discoverLastVisit");

if (!previousVisit) {

    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";

} else {

    const elapsedTime = currentVisit - Number(previousVisit);

    const oneDay = 24 * 60 * 60 * 1000;

    if (elapsedTime >= 0 && elapsedTime < oneDay) {

        visitMessage.textContent =
            "Back so soon! Awesome!";

    } else {

        const daysSinceVisit = Math.floor(
            elapsedTime / oneDay
        );

        const dayWord = daysSinceVisit === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysSinceVisit} ${dayWord} ago.`;

    }

}

// Store the current visit date
localStorage.setItem("discoverLastVisit", currentVisit);


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    const isExpanded =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    menuButton.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
    );

    navigation.classList.toggle("open");

});


// =====================================
// FOOTER INFORMATION
// =====================================

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastmodified");

currentYear.textContent = new Date().getFullYear();

lastModified.textContent = document.lastModified;