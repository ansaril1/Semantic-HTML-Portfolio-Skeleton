// Find the theme toggle button
const themeToggle = document.querySelector("#theme-toggle");

// Check whether the user previously selected dark mode
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update the button based on the current theme
function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

// Switch between light and dark mode when clicked
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateThemeButton();
});

// Set the correct button label when the page loads
updateThemeButton();
// Initialize ScrollReveal animations
if (window.ScrollReveal) {
    const sr = ScrollReveal({
        distance: "30px",
        duration: 700,
        easing: "ease-out",
        origin: "bottom",
        reset: false
    });

    // Reveal major sections as the user scrolls
    sr.reveal("#about, #projects, #contact", {
        interval: 150
    });

    // Reveal individual project cards
    sr.reveal("#projects article", {
        interval: 150
    });
}