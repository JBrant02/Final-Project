// Throttle Life interactive features
document.addEventListener("DOMContentLoaded", () => {
  // Theme switcher: saves the visitor's choice for the current browser.
  const themeButtons = document.querySelectorAll(".theme-toggle");
  const savedTheme = localStorage.getItem("throttleTheme");
  if (savedTheme === "dark") document.body.classList.add("dark-theme");

  function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-theme");
    themeButtons.forEach((button) => {
      button.innerHTML = isDark ? "☀ <span>Light mode</span>" : "☾ <span>Dark mode</span>";
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    });
  }
  updateThemeButton();
  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
      localStorage.setItem("throttleTheme", theme);
      updateThemeButton();
    });
  });

  // Bike finder: an array stores the options and a loop finds the matching result.
  const bikeForm = document.querySelector("#bike-form");
  if (bikeForm) {
    const bikeStyles = [
      { key: "performance", name: "Sport motorcycle", detail: "Explore sportbikes and learn about their performance-focused design." },
      { key: "relaxed", name: "Cruiser motorcycle", detail: "Explore cruisers and their relaxed riding position and classic styling." },
      { key: "exploring", name: "Adventure motorcycle", detail: "Explore adventure bikes and their versatile design for different roads." },
      { key: "distance", name: "Touring motorcycle", detail: "Explore touring bikes and their focus on comfort for longer trips." }
    ];
    bikeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedStyle = document.querySelector("#ride-style").value;
      const result = document.querySelector("#bike-result");
      let recommendation = null;
      for (let i = 0; i < bikeStyles.length; i++) {
        if (bikeStyles[i].key === selectedStyle) {
          recommendation = bikeStyles[i];
          break;
        }
      }
      if (recommendation) {
        result.textContent = recommendation.name + ": " + recommendation.detail;
      } else {
        result.textContent = "Please choose a riding style to see a result.";
      }
    });
  }

  // Knowledge quiz: checks user input, uses conditions, and updates the page.
  const quizForm = document.querySelector("#quiz-form");
  if (quizForm) {
    const correctAnswers = ["b", "c", "a"];
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let score = 0;
      let answered = 0;
      for (let i = 0; i < correctAnswers.length; i++) {
        const chosen = quizForm.querySelector('input[name="q' + (i + 1) + '"]:checked');
        if (chosen) {
          answered++;
          if (chosen.value === correctAnswers[i]) score++;
        }
      }
      const result = document.querySelector("#quiz-result");
      if (answered < correctAnswers.length) {
        result.textContent = "Please answer all three questions before checking your score.";
      } else if (score === 3) {
        result.textContent = "Excellent! You scored 3 out of 3. You know the basics!";
      } else {
        result.textContent = "You scored " + score + " out of 3. Review the riding guide and try again!";
      }
    });
  }
});
