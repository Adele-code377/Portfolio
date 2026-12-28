/* Feuilles qui tombent derrière la page Compétences. */

import { aleatoire } from "./aleatoire.js";

const INTERVALLE_MS = 400; // Une nouvelle feuille toutes les 400 ms

export function initFeuilles() {
  const conteneur = document.getElementById("leaf-container");
  if (!conteneur) return;

  setInterval(() => faireTomberFeuille(conteneur), INTERVALLE_MS);
}

function faireTomberFeuille(conteneur) {
  const feuille = document.createElement("div");
  const taille = `${aleatoire(10, 25)}px`;

  feuille.className = "leaf";
  feuille.style.left = `${aleatoire(0, 100)}vw`;
  feuille.style.width = taille;
  feuille.style.height = taille;
  feuille.style.opacity = aleatoire(0.2, 0.7);
  conteneur.appendChild(feuille);

  // Chute du haut vers le bas, avec un balancement et une rotation.
  const derive = aleatoire(-100, 100);
  const rotation = aleatoire(0, 720);
  const chute = feuille.animate(
    [
      { top: "-5%", transform: "translateX(0) rotate(0deg)" },
      {
        top: "110%",
        transform: `translateX(${derive}px) rotate(${rotation}deg)`,
      },
    ],
    { duration: aleatoire(5000, 10000), delay: aleatoire(0, 5) },
  );

  // Sans ce nettoyage, les feuilles tombées s'accumuleraient dans la page.
  chute.onfinish = () => feuille.remove();
}
