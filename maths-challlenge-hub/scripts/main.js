import {
    getCompletedChallenges,
    getLearnerName,
    saveLearnerName
} from "./storage.js";

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const open = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );
        menuButton.textContent = open ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        });
    });
}

const year = document.querySelector("#currentyear");
const modified = document.querySelector("#lastmodified");

if (year) {
    year.textContent = new Date().getFullYear();
}

if (modified) {
    modified.textContent = document.lastModified;
}

const completedCount = document.querySelector("#completed-count");

if (completedCount) {
    completedCount.textContent = getCompletedChallenges().length;
}

const nameInput = document.querySelector("#learner-name");
const welcomeMessage = document.querySelector("#welcome-message");

if (nameInput) {
    nameInput.value = getLearnerName();

    if (nameInput.value && welcomeMessage) {
        welcomeMessage.textContent =
            `Welcome back, ${nameInput.value}! Keep practising.`;
    }

    nameInput.addEventListener("change", () => {
        saveLearnerName(nameInput.value);

        if (welcomeMessage) {
            welcomeMessage.textContent = nameInput.value.trim()
                ? `Welcome, ${nameInput.value.trim()}! Your progress is saved on this device.`
                : "Your progress is saved on this device.";
        }
    });
}