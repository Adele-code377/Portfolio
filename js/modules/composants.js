/* Composants partagés : le même en-tête et le même pied de page partout. */

/**
 * Insère un fichier HTML dans un élément de la page.
 *
 * @param {string} id Identifiant de l'élément à remplir.
 * @param {string} url Adresse du fichier HTML du composant.
 * @returns {Promise<boolean>} true si le composant est bien en place.
 */
export async function chargerComposant(id, url) {
  const emplacement = document.getElementById(id);
  if (!emplacement) return false;

  try {
    const reponse = await fetch(url);
    if (!reponse.ok) throw new Error(`${url} introuvable`);

    emplacement.innerHTML = await reponse.text();
    return true;
  } catch (erreur) {
    console.error("Composant non chargé :", erreur);
    return false;
  }
}
