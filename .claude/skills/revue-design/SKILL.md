---
name: revue-design
description: Relit et corrige le rendu visuel d'une page existante du portfolio pour qu'elle paraisse dessinée par une personne et non générée par une IA. À utiliser après toute modification visuelle, ou quand on demande si une page est belle, si elle « fait IA », ou d'améliorer la typographie, l'espacement, les couleurs, l'intensité ou l'affichage mobile. Pour créer une nouvelle page ou changer d'identité visuelle, utiliser d'abord frontend-design.
license: Apache 2.0, voir LICENSE. Références adaptées de Impeccable (pbakaus/impeccable).
---

# Revue design

Juger la page telle qu'elle s'affiche, jamais seulement son code. Répondre en français.

## 1. Regarder

Lancer un serveur local depuis la racine du dépôt (les chemins commencent par `/`, donc `file://` ne marche pas), par exemple `python3 -m http.server 8000`, puis ouvrir `/Index.html`.

Prendre des captures en 1440 px et en 390 px de large, section par section. Comme les éléments animés changent d'une image à l'autre, regarder plusieurs instants avant de conclure.

## 2. Diagnostiquer

Lire [reference/craft-floor.md](reference/craft-floor.md) à chaque revue, puis seulement les références utiles :

| Ce qui cloche | Référence |
| --- | --- |
| Polices, tailles, lisibilité | [typeset.md](reference/typeset.md) |
| Espacement, alignement, hiérarchie | [layout.md](reference/layout.md) |
| Palette, contraste | [colorize.md](reference/colorize.md) |
| Trop de néon, de lueurs, d'effets | [quieter.md](reference/quieter.md) |
| Débordement ou confort sur mobile | [adapt.md](reference/adapt.md) |
| Animations | skill `improve-animations` |

Se poser ensuite la question décisive : si on remplaçait le nom et les textes, cette page pourrait-elle être le portfolio de n'importe qui ? Pour chaque élément où la réponse est oui, dire ce qui le rend interchangeable.

## 3. Rendre compte ou corriger

- Si on demande un avis : au plus cinq problèmes, du plus gênant au moins gênant, chacun avec l'endroit (`fichier:ligne`), ce qu'on voit et la correction. Ne rien modifier.
- Si on demande une correction : corriger, refaire les mêmes captures, comparer avant et après.

## Limites

- Une direction choisie par Del l'emporte sur les listes de clichés des références. Signaler le cliché une fois, puis bien exécuter la direction choisie.
- Ne jamais inventer de projet, de diplôme, de chiffre ou de témoignage pour remplir une section. Signaler le contenu manquant.
- Une correction de détail ne change pas l'identité visuelle. Si le problème vient de l'identité elle-même, le dire et passer par `frontend-design`.
