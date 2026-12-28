/* Blocs qui apparaissent en montant quand ils entrent dans l'écran. */

export function initApparitions() {
  // Cartes de la page Compétences
  faireApparaitre(".skill-card", {
    decalage: "50px",
    duree: "0.6s",
    zone: { threshold: 0.2, rootMargin: "0px 0px -100px 0px" },
  });

  // Cadre, rôle et technologies en haut des fiches projet
  faireApparaitre(".detail-item", {
    decalage: "30px",
    duree: "0.8s",
    zone: { threshold: 0.1 },
  });
}

/**
 * @param {string} selecteur Éléments à animer.
 * @param {object} reglages
 * @param {string} reglages.decalage Distance parcourue vers le haut.
 * @param {string} reglages.duree Durée de l'apparition.
 * @param {object} reglages.zone Options de l'IntersectionObserver.
 */
function faireApparaitre(selecteur, { decalage, duree, zone }) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees
      .filter((entree) => entree.isIntersecting)
      .forEach(({ target }) => {
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
      });
  }, zone);

  // Caché par le JavaScript et non par le CSS : sans JavaScript, tout se voit.
  document.querySelectorAll(selecteur).forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = `translateY(${decalage})`;
    element.style.transition = `all ${duree} ease-out`;
    observateur.observe(element);
  });
}
