
// =========================
// THEME TOGGLE
// =========================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("taro-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Update button text
function updateThemeButton() {
    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀️ Light Mode";
    }
}

updateThemeButton();

// Switch theme when clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("taro-theme", "light");
    } else {
        localStorage.setItem("taro-theme", "dark");
    }

    updateThemeButton();

});


// =========================
// CONTACT POPUP
// =========================

const contactPopup = document.getElementById("contactPopup");

const contactBtn = document.getElementById("contactBtn");

const contactBtnBottom = document.getElementById("contactBtnBottom");

const closePopup = document.getElementById("closePopup");

// Open popup
function openContactPopup() {
    contactPopup.classList.add("active");
}

// Close popup
function closeContactPopup() {
    contactPopup.classList.remove("active");
}

// Navbar contact button
contactBtn.addEventListener("click", openContactPopup);

// Bottom contact button
contactBtnBottom.addEventListener("click", openContactPopup);

// Close button
closePopup.addEventListener("click", closeContactPopup);

// Click outside popup to close
contactPopup.addEventListener("click", function(event) {

    if (event.target === contactPopup) {
        closeContactPopup();
    }

});

// Press Escape to close
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeContactPopup();
    }

});


// =========================
// FOOTER YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================
// HOTBAR NAVIGATION
// =========================

const hotbarItems = document.querySelectorAll(".hotbar-item");

hotbarItems.forEach(function(item) {

    item.addEventListener("click", function() {

        hotbarItems.forEach(function(otherItem) {
            otherItem.classList.remove("selected");
        });

        item.classList.add("selected");

    });

});
