const resourceContainer = document.querySelector("#resource-container");
const resourceSearch = document.querySelector("#resource-search");

const learningResources = [
    {
        id: 1,
        title: "Addition and Subtraction",
        topic: "Arithmetic",
        icon: "➕",
        description: "Learn how to add and subtract whole numbers accurately.",
        details: "Addition combines two or more numbers. Subtraction finds the difference between numbers. Remember to arrange numbers according to their place values when calculating."
    },
    {
        id: 2,
        title: "Multiplication",
        topic: "Arithmetic",
        icon: "✖️",
        description: "Discover multiplication methods and practise your times tables.",
        details: "Multiplication is repeated addition. For example, 4 × 3 means 4 groups of 3, which gives 12. Practise your multiplication tables regularly."
    },
    {
        id: 3,
        title: "Division",
        topic: "Arithmetic",
        icon: "➗",
        description: "Understand division and how to share quantities equally.",
        details: "Division involves sharing a quantity into equal groups. For example, 20 ÷ 4 = 5 because 20 shared equally among 4 groups gives 5 in each group."
    },
    {
        id: 4,
        title: "Fractions",
        topic: "Number",
        icon: "🍕",
        description: "Explore numerators, denominators and equivalent fractions.",
        details: "A fraction represents part of a whole. The numerator is the top number and the denominator is the bottom number. For example, 3/4 means three out of four equal parts."
    },
    {
        id: 5,
        title: "Decimals",
        topic: "Number",
        icon: "🔢",
        description: "Learn about decimal places and how decimals work.",
        details: "Decimals represent parts of a whole using a decimal point. For example, 0.5 is equal to one-half, and 0.25 is equal to one-quarter."
    },
    {
        id: 6,
        title: "Percentages",
        topic: "Number",
        icon: "💯",
        description: "Understand percentages and calculate percentages of amounts.",
        details: "Percent means out of 100. To find 20% of 150, calculate 20/100 × 150 = 30."
    },
    {
        id: 7,
        title: "Geometry",
        topic: "Shapes",
        icon: "📐",
        description: "Explore shapes, angles, lines and their properties.",
        details: "Geometry is the study of shapes and space. A triangle has three sides, a square has four equal sides, and a circle has no straight sides."
    },
    {
        id: 8,
        title: "Measurement",
        topic: "Measurement",
        icon: "📏",
        description: "Practise measuring length, mass, capacity and time.",
        details: "Measurement tells us the size or amount of something. Remember that 1 metre equals 100 centimetres, and 1 kilogram equals 1,000 grams."
    },
    {
        id: 9,
        title: "Algebra",
        topic: "Algebra",
        icon: "🔠",
        description: "Discover how letters can represent unknown numbers.",
        details: "Algebra uses letters to represent numbers. If x + 5 = 12, subtract 5 from both sides to find x = 7."
    },
    {
        id: 10,
        title: "Averages",
        topic: "Statistics",
        icon: "📊",
        description: "Learn about mean, median, mode and range.",
        details: "Mean is the total divided by the number of values. Median is the middle value after arranging numbers. Mode is the most frequent value. Range is the highest value minus the lowest."
    },
    {
        id: 11,
        title: "Time and Distance",
        topic: "Measurement",
        icon: "⏰",
        description: "Understand time calculations, distance and speed.",
        details: "Speed = Distance ÷ Time. For example, if a car travels 100 kilometres in 2 hours, its average speed is 50 kilometres per hour."
    },
    {
        id: 12,
        title: "Money and Simple Interest",
        topic: "Everyday Mathematics",
        icon: "💰",
        description: "Explore money calculations, principal, rate and interest.",
        details: "Simple Interest = (Principal × Rate × Time) ÷ 100. Amount = Principal + Interest. Always express the rate as a percentage and use consistent time units."
    }
];

function displayResources(resources) {
    resourceContainer.innerHTML = "";

    if (resources.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No resources found. Try another search.";
        resourceContainer.appendChild(message);
        return;
    }

    resources.forEach(resource => {
        const article = document.createElement("article");
        article.className = "resource-card";

        const icon = document.createElement("div");
        icon.className = "resource-icon";
        icon.textContent = resource.icon;

        const topic = document.createElement("span");
        topic.className = "topic-label";
        topic.textContent = resource.topic;

        const heading = document.createElement("h3");
        heading.textContent = resource.title;

        const description = document.createElement("p");
        description.textContent = resource.description;

        const details = document.createElement("details");

        const summary = document.createElement("summary");
        summary.textContent = "Read learning notes";

        const explanation = document.createElement("p");
        explanation.textContent = resource.details;

        details.append(summary, explanation);

        article.append(icon, topic, heading, description, details);

        resourceContainer.appendChild(article);
    });
}

function searchResources() {
    const searchTerm = resourceSearch.value.toLowerCase().trim();

    const filteredResources = learningResources.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm) ||
        resource.topic.toLowerCase().includes(searchTerm) ||
        resource.description.toLowerCase().includes(searchTerm)
    );

    displayResources(filteredResources);
}

if (resourceSearch) {
    resourceSearch.addEventListener("input", searchResources);
}

if (resourceContainer) {
    displayResources(learningResources);
}