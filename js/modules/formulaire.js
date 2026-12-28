/* Formulaire de la page Contact. */

/**
 * Le site n'a pas de serveur pour envoyer un message : à l'envoi, on ouvre la
 * messagerie du visiteur avec l'objet et le texte déjà remplis.
 */
export function initFormulaire() {
  const formulaire = document.getElementById("formulaire-contact");
  if (!formulaire) return;

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();

    const { objet, message } = formulaire.elements;
    // Les courriels attendent des fins de ligne « CRLF ».
    const texte = message.value.replace(/\r?\n/g, "\r\n");

    window.location.href =
      `mailto:${formulaire.dataset.email}` +
      `?subject=${encodeURIComponent(objet.value)}` +
      `&body=${encodeURIComponent(texte)}`;
  });
}
