// Get the dark mode button
const themeButton = document.getElementById("themeBtn");
// When user clicks the button
      themeButton.addEventListener("click", function () {
// Add or remove dark mode
    document.body.classList.toggle("dark");
// Change the button icon
  if (document.body.classList.contains("dark")) {
     themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
     }
    }
);