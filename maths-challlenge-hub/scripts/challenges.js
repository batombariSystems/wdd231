const challengeContainer = document.querySelector("#challenge-container");
const searchInput = document.querySelector("#search-input");
const topicFilter = document.querySelector("#topic-filter");
const difficultyFilter = document.querySelector("#difficulty-filter");
const questionCount = document.querySelector("#question-count");

const answerDialog = document.querySelector("#answer-dialog");
const dialogResult = document.querySelector("#dialog-result");
const dialogAnswer = document.querySelector("#dialog-answer");
const dialogExplanation = document.querySelector("#dialog-explanation");
const closeDialog = document.querySelector("#close-dialog");

let challenges = [];

async function loadChallenges() {
    try {
        const response = await fetch("data/challenges.json");

        if (!response.ok) {
            throw new Error("Unable to retrieve challenges.");
        }

        challenges = await response.json();

        populateTopics();
        displayChallenges(challenges);
    } catch (error) {
        challengeContainer.textContent =
            "Sorry, the challenges could not be loaded. Please try again.";
        console.error(error);
    }
}

function populateTopics() {
    const topics = [...new Set(challenges.map(item => item.topic))];

    topics.sort().forEach(topic => {
        const option = document.createElement("option");
        option.value = topic;
        option.textContent = topic;
        topicFilter.appendChild(option);
    });
}

function displayChallenges(items) {
    challengeContainer.innerHTML = "";

    questionCount.textContent =
        `${items.length} mathematics challenge(s) available.`;

    if (items.length === 0) {
        challengeContainer.textContent =
            "No questions found. Try another search.";
        return;
    }

    items.forEach(item => {
        const article = document.createElement("article");
        article.className = "challenge-card";

        const heading = document.createElement("h3");
        heading.textContent = `${item.id}. ${item.topic}`;

        const level = document.createElement("span");
        level.className = "level";
        level.textContent = item.difficulty;

        const question = document.createElement("p");
        question.textContent = item.question;

        const fieldset = document.createElement("fieldset");
        const legend = document.createElement("legend");
        legend.textContent = "Choose your answer:";

        fieldset.appendChild(legend);

        item.options.forEach((option, index) => {
            const label = document.createElement("label");
            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = `question-${item.id}`;
            radio.value = option;

            label.appendChild(radio);
            label.append(` ${option}`);
            fieldset.appendChild(label);
        });

        const button = document.createElement("button");
        button.className = "btn btn-primary check-question";
        button.type = "button";
        button.textContent = "Check Answer";

        button.addEventListener("click", () => {
            const selected = article.querySelector(
                `input[name="question-${item.id}"]:checked`
            );

            if (!selected) {
                dialogResult.textContent = "Choose an Answer";
                dialogAnswer.textContent =
                    "Please select an option before checking.";
                dialogExplanation.textContent = "";
                answerDialog.showModal();
                return;
            }

            const correct = selected.value === item.answer;

            dialogResult.textContent = correct
                ? "Excellent! Correct Answer! 🎉"
                : "Good Try! Keep Learning!";

            dialogAnswer.textContent = correct
                ? `Your answer, ${item.answer}, is correct!`
                : `The correct answer is ${item.answer}.`;

            dialogExplanation.textContent = item.explanation;

            answerDialog.showModal();
        });

        article.append(heading, level, question, fieldset, button);
        challengeContainer.appendChild(article);
    });
}

function filterChallenges() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedTopic = topicFilter.value;
    const selectedDifficulty = difficultyFilter.value;

    const filtered = challenges.filter(item => {
        const matchesSearch =
            item.topic.toLowerCase().includes(searchTerm) ||
            item.question.toLowerCase().includes(searchTerm);

        const matchesTopic =
            selectedTopic === "all" || item.topic === selectedTopic;

        const matchesDifficulty =
            selectedDifficulty === "all" ||
            item.difficulty === selectedDifficulty;

        return matchesSearch && matchesTopic && matchesDifficulty;
    });

    displayChallenges(filtered);
}

if (searchInput && topicFilter && difficultyFilter) {
    searchInput.addEventListener("input", filterChallenges);
    topicFilter.addEventListener("change", filterChallenges);
    difficultyFilter.addEventListener("change", filterChallenges);
}

if (closeDialog && answerDialog) {
    closeDialog.addEventListener("click", () => {
        answerDialog.close();
    });
}

loadChallenges();