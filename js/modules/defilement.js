/* Défilement doux vers les ancres de la page (liens « #section »). */

export function initDefilementDoux() {
  // Un seul écouteur sur le document : il couvre aussi les liens de l'en-tête
  // et du pied de page, ajoutés après le chargement.
  document.addEventListener("click", (evenement) => {
    const lien = evenement.target.closest('a[href^="#"]');
    if (!lien) return;

    const ancre = lien.getAttribute("href");
    const cible = document.querySelector(ancre);
    if (!cible) return;

    evenement.preventDefault();
    cible.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", ancre);
  });
}
