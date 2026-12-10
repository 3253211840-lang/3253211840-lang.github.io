// Minimal client-side behaviour for the static page.

// Smooth-scroll in-page anchor links.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Keep the footer year current.
const footer = document.querySelector(".site-footer p");
if (footer) {
  footer.textContent = `Built with plain HTML & CSS. © ${new Date().getFullYear()}`;
}
