// External JavaScript - Practical 3
// This file is linked to index.html and runs when the page loads.

document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("welcomeBtn");
  const messageEl = document.getElementById("message");

  if (btn && messageEl) {
    btn.addEventListener("click", function () {
      messageEl.textContent = "Welcome to My Site! (from external script.js)";
    });
  }

  // Also log to console to show the external script is running
  console.log("External script.js loaded and executed.");
});
