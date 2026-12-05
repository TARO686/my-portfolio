
// Find all hotbar slots
const slots = document.querySelectorAll(".slot");

// Loop through every slot
slots.forEach(function(slot) {

    // Listen for a click
    slot.addEventListener("click", function() {

        // Remove selected style from all slots
        slots.forEach(function(item) {
            item.classList.remove("selected");
        });

        // Select the clicked slot
        slot.classList.add("selected");

        // Read the destination from HTML
        const target = slot.dataset.target;

        // Find the section and scroll to it
        document.getElementById(target).scrollIntoView({
            behavior: "smooth"
        });

    });

});
