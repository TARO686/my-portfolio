/* TARO Portfolio interactions */

const themeToggle = document.getElementById("themeToggle");
const contactPopup = document.getElementById("contactPopup");
const closePopupButton = document.getElementById("closePopup");
const contactButtons = [
    document.getElementById("contactBtn"),
    document.getElementById("contactBtnBottom")
].filter(Boolean);

// Keep the current year up to date.
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Restore the saved theme. Dark/night mode is the default.
function applyTheme(isLight) {
    document.body.classList.toggle("light-mode", isLight);

    if (themeToggle) {
        themeToggle.textContent = isLight ? "🌙 Night Mode" : "☀️ Light Mode";
        themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    try {
        localStorage.setItem("taro-portfolio-theme", isLight ? "light" : "dark");
    } catch (error) {
        // The page still works when browser storage is unavailable.
    }
}

let savedTheme = null;
try {
    savedTheme = localStorage.getItem("taro-portfolio-theme");
} catch (error) {
    savedTheme = null;
}
applyTheme(savedTheme === "light");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isLight = !document.body.classList.contains("light-mode");
        applyTheme(isLight);
    });
}

// Contact popup controls.
function openContactPopup() {
    if (!contactPopup) return;
    contactPopup.classList.add("active");
    contactPopup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-open");
    if (closePopupButton) closePopupButton.focus();
}

function closeContactPopup() {
    if (!contactPopup) return;
    contactPopup.classList.remove("active");
    contactPopup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-open");
}

contactButtons.forEach((button) => {
    button.addEventListener("click", openContactPopup);
});

if (closePopupButton) {
    closePopupButton.addEventListener("click", closeContactPopup);
}

if (contactPopup) {
    contactPopup.addEventListener("click", (event) => {
        if (event.target === contactPopup) closeContactPopup();
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && contactPopup?.classList.contains("active")) {
        closeContactPopup();
    }
});
