/*
 * Point d'entrée du JavaScript, chargé par toutes les pages.
 *
 * Chaque module cherche les éléments dont il a besoin et ne fait rien s'ils
 * sont absents de la page : on peut donc tout lancer partout.
 */

import { chargerComposant } from "./modules/composants.js";
import { initMenu, initLienActif } from "./modules/navigation.js";
import { initDefilementDoux } from "./modules/defilement.js";
import { initTheme } from "./modules/theme.js";
import { initParticules } from "./modules/particules.js";
import { initFeuilles } from "./modules/feuilles.js";
import { initCarrousel } from "./modules/carrousel.js";
import { initApparitions } from "./modules/apparitions.js";
import { initFormulaire } from "./modules/formulaire.js";

// L'en-tête doit être dans la page avant d'activer son menu et ses liens.
async function chargerEntete() {
  const charge = await chargerComposant(
    "header-placeholder",
    "/components/entete/entete.html",
  );
  if (!charge) return;

  initMenu();
  initLienActif();
}

chargerEntete();
chargerComposant(
  "footer-placeholder",
  "/components/pied-de-page/pied-de-page.html",
);

initTheme();
initDefilementDoux();
initParticules();
initFeuilles();
initCarrousel();
initApparitions();
initFormulaire();
