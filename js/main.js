// Shared on every page: phone menu, header style on scroll, footer year.

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

// 1. Phone menu opens/closes
toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
});

// 2. Header turns cream once you scroll down
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", updateHeader);
updateHeader();

// 3. Current year in the footer
document.querySelector("#year").textContent = new Date().getFullYear();
