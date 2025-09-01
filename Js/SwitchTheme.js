const body = document.body
const toggle = document.getElementById("bw-toggle")

// Inicializa
window.onload = () => {
  const savedTheme = localStorage.getItem("theme") || "light"
  body.dataset.theme = savedTheme;
  toggle.checked = savedTheme === "dark";
};

function swithTheme() {
  if (toggle.checked) {
    body.dataset.theme = "dark"
    localStorage.setItem("theme", "dark")
  } else {
    body.dataset.theme = "light";
    localStorage.setItem("theme", "light")
  }
}