# Portfolio

Je vous invite à découvrir mes projets !

Site statique en HTML, CSS et JavaScript, sans installation ni étape de build.

## Lancer le site

Les pages chargent leur en-tête et leur pied de page par le réseau : ouvrir `index.html` d'un double-clic ne suffit pas, il faut un petit serveur local. Dans le dossier du projet :

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. L'extension Live Server de VS Code marche aussi, si le dossier ouvert est celui du projet.

## Organisation

```
index.html                 Page d'accueil
styles/
  variables.css            Couleurs, espacements, tailles de police
  base.css                 Règles communes à toutes les pages
  accueil.css              Page d'accueil
  titre-illustre.css       Haut de page de Compétences et Centres d'intérêts
components/
  entete/                  Logo, menu et bouton CV
  pied-de-page/
pages/                     Un dossier par page, avec son HTML et son CSS
  projets/                 La liste, et une fiche par projet
  associatif/
  competences/
  interets/
  contact/
  cv/                      Page d'attente, le temps de mettre le CV à jour
js/
  main.js                  Point d'entrée : lance tous les modules
  modules/                 Un fichier par fonctionnalité
assets/                    Images et vidéos
```

## Où modifier quoi

| Je veux changer…              | Fichier                                      |
| ----------------------------- | -------------------------------------------- |
| Une couleur partagée          | `styles/variables.css`                       |
| Le menu                       | `components/entete/entete.html`              |
| Les coordonnées du bas        | `components/pied-de-page/pied-de-page.html`  |
| Un texte                      | Le HTML de la page, dans `pages/`            |
| Les projets du carrousel      | `index.html`, section « Aperçu des projets » |
| Le style des fiches de projet | `pages/projets/fiche-projet.css`             |

## Ajouter un projet

1. Copier une fiche de `pages/projets/`, par exemple `drone.html`, et remplacer son contenu.
2. Ajouter sa carte dans `pages/projets/projets.html`.
3. L'ajouter au carrousel dans `index.html`, si besoin.

## Remettre le CV en ligne

1. Déposer le fichier dans `assets/documents/CV.pdf`, sans téléphone, adresse ni date de naissance : le dépôt est public.
2. Dans `entete.html` et `pied-de-page.html`, remplacer `/pages/cv/cv.html` par `/assets/documents/CV.pdf`.
3. Supprimer le dossier `pages/cv/`.

## Règles suivies

- Chaque page charge ses styles dans cet ordre : `variables.css`, `base.css`, puis les siens.
- Les fichiers et dossiers de code sont en minuscules, avec des tirets : beaucoup d'hébergeurs distinguent `Index.html` de `index.html`.
- Les liens internes partent de la racine (`/pages/...`) : le site doit donc être hébergé à la racine d'un domaine.
