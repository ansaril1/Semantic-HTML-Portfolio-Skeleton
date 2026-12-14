
// ------------------------------
// 1. Dark Mode Toggle
// ------------------------------

const themeToggle = document.getElementById("theme-toggle");

// Check whether the browser supports saved preferences.
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  console.warn("Unable to access saved theme preference.");
}

// Apply the saved theme.
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// Update the button's appearance and accessibility information.
function updateThemeButton() {
  const isDarkMode = document.body.classList.contains("dark-mode");

  if (themeToggle) {
    themeToggle.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute(
      "aria-label",
      isDarkMode ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  }
}

// Set the initial button state.
updateThemeButton();

// Toggle between light and dark themes.
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    try {
      localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    } catch (error) {
      console.warn("Unable to save theme preference.");
    }

    updateThemeButton();
  });
}


// ------------------------------
// 2. ScrollReveal Animations
// ------------------------------

// Respect the user's reduced-motion preference.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Only initialize animations when the library is available
// and the user has not requested reduced motion.
if (window.ScrollReveal && !prefersReducedMotion) {
  const reveal = ScrollReveal({
    distance: "25px",
    duration: 700,
    easing: "ease-out",
    origin: "bottom",
    reset: false
  });

  reveal.reveal("#about, #projects, #contact", {
    interval: 150
  });

  reveal.reveal("#projects article", {
    interval: 150
  });
}
