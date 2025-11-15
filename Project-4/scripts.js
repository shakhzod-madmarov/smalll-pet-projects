const body = document.querySelector("body");
const toggle = document.getElementById("dark-mode-toggle");

function toggleDarkMode() {
  if (toggle.checked) {
    body.style.background = "black";
  } else {
    body.style.background = "white";
  }
}

toggle.addEventListener("change", toggleDarkMode);

toggleDarkMode();
