// MOBILE NAVIGATION
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}

// AUTOMATIC FOOTER YEAR
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// DAILY MATHEMATICS CHALLENGE
const checkButton = document.querySelector("#check-answer");
const answerInput = document.querySelector("#daily-answer");
const feedback = document.querySelector("#daily-feedback");

if (checkButton && answerInput && feedback) {
    checkButton.addEventListener("click", () => {
        const answer = Number(answerInput.value);

        if (answerInput.value.trim() === "") {
            feedback.textContent = "Please enter your answer first.";
            feedback.style.color = "#a33b20";
            return;
        }

        if (!Number.isFinite(answer) || answer < 0) {
            feedback.textContent = "Please enter a valid positive amount.";
            feedback.style.color = "#a33b20";
            return;
        }

        if (answer === 4000) {
            feedback.textContent =
                "Excellent! 🎉 Correct! One notebook costs ₦500, so 8 cost ₦4,000.";
            feedback.style.color = "#187568";
        } else {
            feedback.textContent =
                "Not quite! Divide ₦2,500 by 5 first, then multiply your answer by 8. Try again!";
            feedback.style.color = "#a33b20";
        }
    });
}