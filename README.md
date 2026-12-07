# Vert et blanc, clic par clic

**Portail éducatif sur la francophonie ontarienne**

Découvrir notre histoire, célébrer notre culture, vivre notre francophonie.

- **Auteur** : Étienne Etoka
- **Établissement** : Collège Boréal
- **Cours** : GEN1038
- **Année** : 2026
- **Nature** : production finale scolaire. Ce site est un projet éducatif étudiant. Ce n'est pas un site officiel du gouvernement de l'Ontario ni du Collège Boréal.

---

## 1. Ce que contient le site

| Page | Contenu |
|---|---|
| `index.html` | Accueil : bannière, drapeau, chiffres clés vérifiés, 4 rubriques, objectifs pédagogiques, Cornwall, extrait de « Mon parcours » |
| `histoire.html` | **Rubrique 1** : ligne du temps interactive (14 événements, filtres par période), 4 dossiers d'analyse (Règlement 17, Penetanguishene, Montfort, jeudi noir) et 4 fiches biographiques avec leurs contributions |
| `patrimoine.html` | **Rubrique 2** : carte interactive (14 lieux), lieux de mémoire, galerie photo avec visionneuse |
| `culture.html` | **Rubrique 3** : six symboles expliqués (drapeau, lys, trille, couleurs, hymne « Notre place », 25 septembre), sept dimensions culturelles avec appréciations, 10 fiches culturelles, influence des institutions, chronique « Mon regard » |
| `vivre-en-francais.html` | **Rubrique 4** : droits, gros plan sur Cornwall (quatre piliers de l'intégration, réflexion personnelle), 6 étapes pour les nouveaux arrivants, analyse de huit institutions et organismes, annuaire filtrable de 33 organismes |
| `parcours.html` | « Mon parcours dans la francophonie ontarienne » : portrait de l'auteur, texte personnel, section « Une famille, deux cultures, une langue en partage » (image anonymisée), signature |
| `quiz.html` | Quiz de 19 questions : correction automatique, barre de progression, score final |
| `projet.html` | « Mon projet et mes apprentissages » : fiche du projet, objectifs, étapes réelles, difficultés et solutions, bilan (passages à valider par l'auteur) |
| `references.html` | Bibliographie, crédits photographiques, méthode de vérification, avis |
| `404.html` | Page « introuvable » (utilisée par GitHub Pages) |

### Fonctionnalités

Ligne du temps interactive · carte Leaflet/OpenStreetMap avec **carte de secours hors ligne** · galerie avec visionneuse · quiz corrigé automatiquement · moteur de recherche interne (touche `/` ou `Ctrl + K`) · menu pour téléphone · bouton de retour en haut · animations au défilement · boutons de partage · mode clair et sombre (mémorisé) · filtres de l'annuaire · encadrés « Le saviez-vous ? ».

---

## 2. Organisation des fichiers

```
VERT-ET-BLANC/
├── index.html, histoire.html, patrimoine.html, culture.html,
│   vivre-en-francais.html, parcours.html, quiz.html, references.html, 404.html
├── README.md                ← ce fichier
├── PRESENTATION.md          ← guide pour la présentation orale (non publié, voir .gitignore)
├── robots.txt, .nojekyll    ← fichiers utiles à la publication
├── assets/
│   ├── css/style.css        ← toute la mise en forme (couleurs en haut du fichier)
│   ├── js/
│   │   ├── main.js          ← menu, thème, recherche, partage, animations
│   │   ├── theme-init.js    ← applique le thème clair/sombre au chargement
│   │   ├── timeline.js      ← ligne du temps
│   │   ├── map.js           ← carte interactive + carte hors ligne
│   │   ├── gallery.js       ← galerie et fiches culturelles
│   │   ├── filters.js       ← filtres de l'annuaire
│   │   ├── quiz.js          ← quiz
│   │   └── data/
│   │       ├── lieux.js     ← les lieux de la carte (facile à modifier)
│   │       ├── quiz.js      ← les questions du quiz (facile à modifier)
│   │       └── recherche.js ← index de recherche (généré automatiquement)
│   ├── images/              ← logo, drapeau, favicon
│   │   ├── photos/          ← photographies Wikimedia Commons (optimisées)
│   │   ├── personnel/       ← portrait et image familiale anonymisée (sans métadonnées)
│   │   └── motif-lys-trille.svg ← motif décoratif discret
│   ├── fonts/               ← polices Inter et Playfair Display (licence libre)
│   └── vendor/leaflet/      ← bibliothèque de carte Leaflet (copie locale)
└── outils/
    ├── serveur-local.js          ← serveur pour visualiser le site
    └── generer-index-recherche.js ← met à jour le moteur de recherche
```

Le site utilise uniquement **HTML5, CSS3 et JavaScript natif**. Aucun CMS, aucun framework, aucun serveur payant.

---

## 3. Visualiser le site sur votre ordinateur

### Méthode A — la plus simple (double-clic)
Ouvrez le dossier `VERT-ET-BLANC` dans l'Explorateur de fichiers et double-cliquez sur `index.html`. Le site s'ouvre dans votre navigateur. Tout fonctionne, y compris hors ligne (la carte détaillée a besoin d'Internet ; sans connexion, une carte simplifiée s'affiche automatiquement).

### Méthode B — recommandée (serveur local)
1. Dans Visual Studio Code, ouvrez le terminal : menu **Terminal › Nouveau terminal**.
2. Tapez la commande suivante, puis appuyez sur Entrée :
   ```
   node outils/serveur-local.js
   ```
3. Ouvrez votre navigateur à l'adresse **http://localhost:3000**
4. Pour arrêter le serveur : cliquez dans le terminal et appuyez sur **Ctrl + C**.

### Méthode C — extension « Live Server » de VS Code
Installez l'extension gratuite *Live Server* (Ritwick Dey), faites un clic droit sur `index.html` › **Open with Live Server**. La page se recharge automatiquement à chaque modification.

### Tester l'affichage sur téléphone
Dans Chrome ou Edge, appuyez sur **F12**, puis sur l'icône de téléphone/tablette (ou **Ctrl + Maj + M**) et choisissez un modèle de téléphone.

---

## 4. Modifier le contenu

- **Un texte** : ouvrez la page `.html` concernée dans VS Code, modifiez le texte entre les balises, enregistrez (**Ctrl + S**). Puis, pour mettre à jour le moteur de recherche : `node outils/generer-index-recherche.js`
- **Les questions du quiz** : `assets/js/data/quiz.js` (chaque question a ses options, le numéro de la bonne réponse — 0 pour la première —, une explication et une source).
- **Les lieux de la carte** : `assets/js/data/lieux.js` (nom, coordonnées, photo, description, importance).
- **Les couleurs** : début de `assets/css/style.css` (section « Variables »).
- **Le menu et le pied de page** sont répétés dans chaque page : si vous les modifiez, faites la même modification dans les 10 pages (astuce : **Ctrl + Maj + H** dans VS Code pour remplacer dans tous les fichiers).
- **Votre texte personnel** : dans `parcours.html` et dans la chronique « Mon regard » de `culture.html`, des commentaires `[À COMPLÉTER]` (invisibles sur le site) indiquent où vous pouvez ajouter vos propres souvenirs. Rien n'a été inventé : le texte repose uniquement sur les faits que vous avez fournis.
- **Ajouter une photo** : placez-la dans `assets/images/photos/`, puis ajoutez son auteur et sa licence dans le tableau des crédits de `references.html`.

---

## 5. Le site est publié (GitHub Pages, gratuit)

- **Adresse du site** : https://eyepcos-ui.github.io/vert-et-blanc/
- **Dépôt GitHub** : https://github.com/eyepcos-ui/vert-et-blanc
- Hébergement **gratuit**, HTTPS activé, aucun nom de domaine acheté, aucune carte bancaire.
- Les envois sont signés avec l'adresse anonyme GitHub (`…@users.noreply.github.com`) : votre courriel personnel n'est pas public.
- `PRESENTATION.md` et les fichiers listés dans `.gitignore` ne sont **pas** publiés.

### Publier une modification (3 commandes)

1. Modifiez vos fichiers dans VS Code et enregistrez (**Ctrl + S**).
2. Si vous avez changé un texte : `node outils/generer-index-recherche.js` (met à jour le moteur de recherche).
3. Vérifiez sur votre ordinateur : `node outils/serveur-local.js` puis http://localhost:3000 (**Ctrl + C** pour arrêter).
4. Dans le terminal de VS Code, tapez :
   ```
   git add .
   git commit -m "Décrire ici la modification"
   git push
   ```
5. Attendez une à deux minutes, puis rechargez le site (**Ctrl + F5**).

Avant `git commit`, la commande `git status` affiche la liste des fichiers qui seront envoyés : vérifiez qu'aucune photo originale ou donnée privée n'y figure.

**Sans ligne de commande** : dans VS Code, icône **Contrôle de code source** (barre de gauche) › écrire un message › **Valider** › **Synchroniser les modifications**.

**Ajouter une photo personnelle** : n'ajoutez que des images déjà anonymisées et sans métadonnées dans `assets/images/personnel/`. Ne placez jamais d'original dans ce dossier.

**Retirer le site d'Internet** (si besoin un jour) : sur GitHub, dépôt › **Settings** › **Pages** › **Unpublish site**, ou **Settings** › **General** › **Delete this repository**.

---

## 6. Sources, crédits et licences

- Toutes les **sources** sont listées dans `references.html` (gouvernement de l'Ontario, lois de l'Ontario, Encyclopédie canadienne, Dictionnaire biographique du Canada, Fiducie du patrimoine ontarien, Université Laval, Université d'Ottawa, organismes franco-ontariens).
- Les **31 photographies** de lieux et d'événements proviennent de Wikimedia Commons, sous licences CC BY, CC BY-SA, CC0 ou domaine public. Auteur, licence et lien d'origine de chacune figurent dans `references.html#credits`. Elles ont seulement été redimensionnées.
- **Logo, illustration du drapeau, icônes et motif lys/trille** : créations originales en SVG.
- **Photographies personnelles** (`assets/images/personnel/`) : © Étienne Etoka, tous droits réservés. L'image familiale est une version **déjà anonymisée** (visages floutés directement dans l'image, et non par CSS ou JavaScript). Les métadonnées (appareil, date, GPS) ont été supprimées. Aucun nom, date de naissance, adresse ni école des enfants n'apparaît sur le site. Les photographies originales ne font **pas** partie du projet ; le fichier `.gitignore` empêche d'en ajouter par erreur dans un dépôt Git.
- **Leaflet** (BSD-2), **OpenStreetMap** (ODbL), polices **Inter** et **Playfair Display** (SIL OFL).
- Les informations sur lesquelles les sources divergent sont signalées dans `references.html#precisions`.

---

## 7. Tests effectués (refaits le 7 décembre 2026, version finale)

- 10 pages testées dans Chrome, sur ordinateur (1366 px) et téléphone (390 px), et contrôle du défilement horizontal à 390, 768, 1024, 1200, 1261, 1366 et 1920 px : aucune erreur JavaScript, aucune image manquante, aucun lien interne cassé, aucun débordement.
- 30 tests d'interaction automatisés réussis : thème, recherche, retour en haut, ligne du temps, carte (Leaflet, carte hors ligne et bascule automatique sans connexion), galerie, fiches culturelles, filtres de l'annuaire, quiz complet (score et progression), menu mobile, partage.
- Validation HTML (html-validate) : 0 erreur.
- Accessibilité (axe-core, WCAG 2 A et AA), en mode clair et en mode sombre : 0 problème.
- Liens externes vérifiés (118 adresses uniques) : 116 répondent ; 2 sites (Hôpital Montfort, Ombudsman) bloquent les robots de vérification mais s'ouvrent normalement dans un navigateur.

---

## 8. Sécurité et vie privée

Aucune donnée personnelle n'est collectée ni envoyée. Seuls le thème choisi et le meilleur score du quiz sont conservés dans le navigateur du visiteur (`localStorage`). Les liens externes s'ouvrent avec `rel="noopener"`. Le contenu affiché dynamiquement est inséré comme texte (jamais comme HTML), ce qui évite les injections de code.
