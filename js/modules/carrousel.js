/* Carrousel des projets de l'accueil : un clic amène une carte au centre. */

const POSITIONS = ["active", "prev", "next", "hidden"];

export function initCarrousel() {
  const cartes = [...document.querySelectorAll(".card")];
  if (cartes.length === 0) return;

  cartes.forEach((carte, index) => {
    carte.addEventListener("click", () => centrer(cartes, index));
  });

  centrer(cartes, 1); // Karaok, la deuxième carte, est au centre au départ
}

// Le CSS place chaque carte d'après sa classe de position.
function centrer(cartes, indexCentre) {
  cartes.forEach((carte, index) => {
    carte.classList.remove(...POSITIONS);
    carte.classList.add(positionDe(index, indexCentre, cartes.length));
  });
}

// Le modulo fait boucler le carrousel : la première carte suit la dernière.
function positionDe(index, indexCentre, total) {
  if (index === indexCentre) return "active";
  if (index === (indexCentre - 1 + total) % total) return "prev";
  if (index === (indexCentre + 1) % total) return "next";
  return "hidden";
}
