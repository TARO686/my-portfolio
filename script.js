
// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Add click behavior
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigating to: " + link.textContent);

    });

});
