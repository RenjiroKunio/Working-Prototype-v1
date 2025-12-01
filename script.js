// Dark Mode Toggle
const toggleBtn = document.getElementById("darkModeToggle");

// Check saved mode
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "🌙";
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("darkMode", "enabled");
    } else {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("darkMode", "disabled");
    }
});