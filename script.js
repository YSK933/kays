// Navigation entre les 8 onglets du portfolio.
const navLinks = document.querySelectorAll(".nav-link");
const onglets = document.querySelectorAll(".onglet");
const mainNav = document.getElementById("main-nav");
const menuToggle = document.getElementById("menu-toggle");

function afficherOnglet(id) {
  onglets.forEach((onglet) => {
    onglet.classList.toggle("active", onglet.id === id);
  });

  navLinks.forEach((lien) => {
    const actif = lien.dataset.onglet === id;
    lien.classList.toggle("active", actif);
    if (actif) lien.setAttribute("aria-current", "page");
    else lien.removeAttribute("aria-current");
  });

  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach((lien) => {
  lien.addEventListener("click", () => afficherOnglet(lien.dataset.onglet));
});

document.querySelectorAll("[data-aller]").forEach((bouton) => {
  bouton.addEventListener("click", () => afficherOnglet(bouton.dataset.aller));
});

menuToggle.addEventListener("click", () => {
  const ouvert = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(ouvert));
});

document.getElementById("year").textContent = new Date().getFullYear();
