/* ==========================================================================
   NAMAF CONSULTING — script commun à toutes les pages
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Année dynamique dans le footer
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Révélation au scroll (IntersectionObserver)
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Marque le lien de nav actif selon la page courante
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[href]").forEach((link) => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
});
