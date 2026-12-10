const details = document.querySelector("#submission-details");
const params = new URLSearchParams(window.location.search);

const fields = [
    ["Name", "name"],
    ["Role", "role"],
    ["Favourite topic", "topic"],
    ["Feedback", "message"]
];

if (details) {
    fields.forEach(([label, key]) => {
        const term = document.createElement("dt");
        term.textContent = label;

        const description = document.createElement("dd");
        description.textContent = params.get(key) || "Not provided";

        details.append(term, description);
    });
}

const year = document.querySelector("#currentyear");

if (year) {
    year.textContent = new Date().getFullYear();
}