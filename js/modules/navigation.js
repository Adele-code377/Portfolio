/* Menu de l'en-tête. À lancer une fois l'en-tête chargé. */

/** Bouton « Menu » des petits écrans : ouvre et ferme la liste des liens. */
export function initMenu() {
  const bouton = document.querySelector(".menu-bouton");

  // Le CSS affiche le menu d'après aria-expanded : c'est le seul état à tenir.
  const estOuvert = () => bouton.getAttribute("aria-expanded") === "true";
  const ouvrir = (ouvert) => bouton.setAttribute("aria-expanded", ouvert);

  bouton.addEventListener("click", () => ouvrir(!estOuvert()));

  document.querySelectorAll(".menu a").forEach((lien) => {
    lien.addEventListener("click", () => ouvrir(false));
  });

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && estOuvert()) {
      ouvrir(false);
      bouton.focus();
    }
  });
}

/** Met en valeur le lien de la page affichée. */
export function initLienActif() {
  // « / » et « /index.html » désignent la même page.
  const page = window.location.pathname.replace(/\/$/, "/index.html");
  const liens = [...document.querySelectorAll(".menu nav a")].filter(
    (lien) => lien.pathname === page,
  );
  if (liens.length === 0) return;

  const [lienPage, lienSection] = liens;
  lienPage.classList.add("active");
  if (!lienSection) return;

  // L'accueil a deux liens : « Accueil » et « Parcours ». Le second prend le
  // relais quand sa section occupe le haut de l'écran.
  const observateur = new IntersectionObserver(
    ([entree]) => {
      lienPage.classList.toggle("active", !entree.isIntersecting);
      lienSection.classList.toggle("active", entree.isIntersecting);
    },
    { rootMargin: "0px 0px -70% 0px" },
  );
  observateur.observe(document.querySelector(lienSection.hash));
}
