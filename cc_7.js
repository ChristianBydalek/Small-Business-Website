// Selects Elements
const input = document.getElementById("ctaInput");
const button = document.getElementById("updateBtn");
const cta = document.getElementById("cta");

// Event listener
button.addEventListener("click", function () {
    const newText = input.ariaValueMax;

    if (newText.trim() !== "") {
        cta.textContent = newText;
        input.value = "";
    } else {
        alert("Please enter a valid headline!");
    }
});