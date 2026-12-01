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