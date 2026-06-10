const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const menuLinks = document.querySelectorAll(".mobile-menu a");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

const updateHeader = () => {
  if (!header.classList.contains("menu-open")) {
    header.classList.toggle("scrolled", window.scrollY > 120);
  }
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const closeMenu = () => {
  menuButton.classList.remove("active");
  mobileMenu.classList.remove("open");
  header.classList.remove("menu-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.style.overflow = "";
  updateHeader();
};

menuButton.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");

  menuButton.classList.toggle("active", isOpen);
  header.classList.toggle("menu-open", isOpen);
  header.classList.remove("scrolled");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.body.style.overflow = isOpen ? "hidden" : "";
});

menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});
