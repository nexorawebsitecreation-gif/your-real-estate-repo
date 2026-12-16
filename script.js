const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const menuIcon = document.querySelector(".menu-icon");
const inquiryForm = document.querySelector("#inquiry-form");
const formNote = document.querySelector("#form-note");
const year = document.querySelector("#year");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuIcon.textContent = isOpen ? "×" : "☰";
  navigation.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks for reaching out! This demo form doesn't send or store your information.";
  inquiryForm.reset();
});

year.textContent = new Date().getFullYear();
