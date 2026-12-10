const PROGRESS_KEY = "mathsHubCompleted";
const NAME_KEY = "mathsHubLearnerName";

// Retrieve completed challenges
export function getCompletedChallenges() {
    try {
        const stored = localStorage.getItem(PROGRESS_KEY);
        const completed = stored ? JSON.parse(stored) : [];

        return Array.isArray(completed) ? completed : [];
    } catch (error) {
        console.error("Could not retrieve completed challenges:", error);
        return [];
    }
}

// Save a completed challenge
export function saveCompletedChallenge(id) {
    const completed = getCompletedChallenges();

    if (!completed.includes(id)) {
        completed.push(id);

        try {
            localStorage.setItem(
                PROGRESS_KEY,
                JSON.stringify(completed)
            );
        } catch (error) {
            console.error("Could not save completed challenge:", error);
        }
    }

    return completed;
}

// Retrieve learner's name
export function getLearnerName() {
    try {
        return localStorage.getItem(NAME_KEY) || "";
    } catch (error) {
        console.error("Could not retrieve learner name:", error);
        return "";
    }
}

// Save learner's name
export function saveLearnerName(name) {
    try {
        localStorage.setItem(NAME_KEY, name.trim());
    } catch (error) {
        console.error("Could not save learner name:", error);
    }
}