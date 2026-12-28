/* Mode sombre ou clair, choisi sur l'accueil et retenu d'une page à l'autre. */

const CLE_STOCKAGE = "preferred-theme";

export function initTheme() {
  appliquerTheme(localStorage.getItem(CLE_STOCKAGE) || "dark");

  document.querySelectorAll(".bouton-theme").forEach((bouton) => {
    bouton.addEventListener("click", () =>
      appliquerTheme(bouton.dataset.theme),
    );
  });
}

/** @param {"dark" | "light"} theme */
function appliquerTheme(theme) {
  // Les couleurs du mode clair dépendent de cette classe (styles/variables.css).
  document.body.classList.toggle("light-mode", theme === "light");

  document.querySelectorAll(".bouton-theme").forEach((bouton) => {
    bouton.classList.toggle("active", bouton.dataset.theme === theme);
  });

  localStorage.setItem(CLE_STOCKAGE, theme);
}
