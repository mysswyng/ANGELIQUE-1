# Appli L'Angélique 1

Prototype d'appli d'information pour les résidents (version de démonstration).

- `index.html` : toute l'appli (contenu, styles, code)
- `sw.js` : fonctionnement hors ligne. Changer le numéro de version (`angelique1-v7`) à chaque publication.
- `manifest.webmanifest` et icônes : installation sur le téléphone

Notifications en version d'essai : le résident accepte ou refuse sur l'accueil. L'envoi à tous les abonnés n'est pas encore en place.

## Entre voisins (annonces entre résidents)

Onglet « Voisins » : je donne, je cherche, j'offre mon aide, annonces. Une annonce s'efface au bout de 7 jours sauf si son auteur la renouvelle. Photo facultative, réduite sur le téléphone.

- Tant que `const FB=null` dans `index.html`, l'onglet fonctionne en démonstration sur l'appareil (code résidence 1234, code modération 0000).
- Pour la mise en service : créer un projet Firebase, coller sa configuration à la place de `null`, activer l'authentification « Anonyme », créer la base Firestore et y coller `firestore.rules` (avec les vrais codes). Voir le guide de mise en service.
