import {
    getCompletedChallenges,
    saveCompletedChallenge
} from "./storage.js";

const list = document.querySelector("#challenge-list");
const searchInput = document.querySelector("#search-challenges");
const topicFilter = document.querySelector("#topic-filter");
const levelFilter = document.querySelector("#level-filter");
const resultsCount = document.querySelector("#results-count");
const dialog = document.querySelector("#challenge-dialog");
const closeDialog = document.querySelector("#close-dialog");
const completeButton = document.querySelector("#complete-challenge");

let challenges = [];
let activeChallenge = null;

const year = document.querySelector("#currentyear");
const modified = document.querySelector("#lastmodified");

if (year) {
    year.textContent = new Date().getFullYear();
}

if (modified) {
    modified.textContent = document.lastModified;
}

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
}

async function loadChallenges() {
    try {
        const response = await fetch("data/challenges.json");

        if (!response.ok) {
            throw new Error(`Could not load challenges: ${response.status}`);
        }

        challenges = await response.json();

        const topics = [...new Set(
            challenges.map((item) => item.topic)
        )].sort();

        topics.forEach((topic) => {
            const option = document.createElement("option");
            option.value = topic;
            option.textContent = topic;
            topicFilter.appendChild(option);
        });

        const requestedTopic =
            new URLSearchParams(window.location.search).get("topic");

        if (requestedTopic && topics.includes(requestedTopic)) {
            topicFilter.value = requestedTopic;
        }

        renderChallenges();
    } catch (error) {
        console.error(error);
        list.innerHTML = `
            <p class="empty-state">
                The challenges could not be loaded.
                Please refresh the page and try again.
            </p>
        `;
        resultsCount.textContent = "Challenges unavailable";
    }
}

function renderChallenges() {
    const search = searchInput.value.trim().toLowerCase();
    const topic = topicFilter.value;
    const level = levelFilter.value;

    const filtered = challenges.filter((item) => {
        const matchesSearch =
            `${item.title} ${item.topic} ${item.question}`
                .toLowerCase()
                .includes(search);

        return matchesSearch &&
            (topic === "all" || item.topic === topic) &&
            (level === "all" || item.level === level);
    });

    const completed = getCompletedChallenges();

    resultsCount.textContent =
        `${filtered.length} of ${challenges.length} challenges`;

    list.innerHTML = filtered.map((item) => `
        <article class="challenge-card">
            <div class="card-topline">
                <span class="tag">${item.topic}</span>
                <span class="level level-${item.level.toLowerCase()}">
                    ${item.level}
                </span>
            </div>
            <h2>${item.title}</h2>
            <p>${item.question}</p>
            <div class="card-bottom">
                <span class="card-id">
                    Challenge ${String(item.id).padStart(2, "0")}
                </span>
                <button class="text-button" type="button"
                    data-challenge="${item.id}">
                    Open challenge →
                </button>
            </div>
            ${completed.includes(item.id)
                ? "<p class='completed-label'>✓ Completed</p>"
                : ""}
        </article>
    `).join("");

    list.querySelectorAll("[data-challenge]").forEach((button) => {
        button.addEventListener("click", () => {
            openChallenge(Number(button.dataset.challenge));
        });
    });
}

function openChallenge(id) {
    activeChallenge = challenges.find((item) => item.id === id);

    if (!activeChallenge) {
        return;
    }

    document.querySelector("#dialog-topic").textContent =
        `${activeChallenge.topic} · ${activeChallenge.level}`;

    document.querySelector("#dialog-title").textContent =
        activeChallenge.title;

    document.querySelector("#dialog-question").textContent =
        activeChallenge.question;

    document.querySelector("#dialog-hint").textContent =
        activeChallenge.hint;

    document.querySelector("#dialog-answer").textContent =
        activeChallenge.answer;

    const isCompleted = getCompletedChallenges().includes(id);

    completeButton.textContent = isCompleted
        ? "Completed ✓"
        : "Mark as completed";

    completeButton.disabled = isCompleted;

    dialog.showModal();
}

searchInput.addEventListener("input", renderChallenges);
topicFilter.addEventListener("change", renderChallenges);
levelFilter.addEventListener("change", renderChallenges);

closeDialog.addEventListener("click", () => {
    dialog.close();
});

dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

completeButton.addEventListener("click", () => {
    if (!activeChallenge) {
        return;
    }

    saveCompletedChallenge(activeChallenge.id);

    completeButton.textContent = "Completed ✓";
    completeButton.disabled = true;

    renderChallenges();
});

loadChallenges();