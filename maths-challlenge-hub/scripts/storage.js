const PROGRESS_KEY = "mathsHubCompleted";
const NAME_KEY = "mathsHubLearnerName";

export function getCompletedChallenges() {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
}

export function saveCompletedChallenge(id) {
    const completed = getCompletedChallenges();

    if (!completed.includes(id)) {
        completed.push(id);
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(completed));
    }

    return completed;
}

export function getLearnerName() {
    return localStorage.getItem(NAME_KEY) || "";
}

export function saveLearnerName(name) {
    localStorage.setItem(NAME_KEY, name.trim());
}