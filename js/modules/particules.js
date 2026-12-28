/* Particules vertes qui flottent en arrière-plan. */

import { aleatoire } from "./aleatoire.js";

const NOMBRE_PARTICULES = 30;

export function initParticules() {
  const conteneur = document.getElementById("particles");
  if (!conteneur) return;

  for (let i = 0; i < NOMBRE_PARTICULES; i++) {
    conteneur.appendChild(creerParticule());
  }
}

// Taille, position et rythme tirés au hasard : aucune ne bouge comme une autre.
function creerParticule() {
  const particule = document.createElement("div");
  const taille = `${aleatoire(2, 8)}px`;

  particule.className = "particle";
  particule.style.width = taille;
  particule.style.height = taille;
  particule.style.left = `${aleatoire(0, 100)}%`;
  particule.style.top = `${aleatoire(0, 100)}%`;
  particule.style.animationDelay = `${aleatoire(0, 15)}s`;
  particule.style.animationDuration = `${aleatoire(10, 20)}s`;

  return particule;
}
