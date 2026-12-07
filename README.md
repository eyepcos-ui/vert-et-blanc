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
| `histoire.html` | **Rubrique 1** : ligne du temps interactive (12 événements, filtres par période) et 4 fiches biographiques |
| `patrimoine.html` | **Rubrique 2** : carte interactive (14 lieux), lieux de mémoire, galerie photo avec visionneuse |
| `culture.html` | **Rubrique 3** : drapeau et symboles, 10 fiches culturelles, influence des institutions, chronique « Mon regard » |
| `vivre-en-francais.html` | **Rubrique 4** : droits, gros plan sur Cornwall, 6 étapes pour les nouveaux arrivants, annuaire filtrable de 33 organismes |
| `parcours.html` | « Mon parcours dans la francophonie ontarienne » : portrait de l'auteur, texte personnel, section « Une famille, deux cultures, une langue en partage » (image anonymisée), signature |
| `quiz.html` | Quiz de 16 questions : correction automatique, barre de progression, score final |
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
- **Le menu et le pied de page** sont répétés dans chaque page : si vous les modifiez, faites la même modification dans les 9 pages (astuce : **Ctrl + Maj + H** dans VS Code pour remplacer dans tous les fichiers).
- **Votre texte personnel** : dans `parcours.html` et dans la chronique « Mon regard » de `culture.html`, des commentaires `[À COMPLÉTER]` (invisibles sur le site) indiquent où vous pouvez ajouter vos propres souvenirs. Rien n'a été inventé : le texte repose uniquement sur les faits que vous avez fournis.
- **Ajouter une photo** : placez-la dans `assets/images/photos/`, puis ajoutez son auteur et sa licence dans le tableau des crédits de `references.html`.

---

## 5. Publier gratuitement sur Internet avec GitHub Pages

> Rien n'a été publié. Ces étapes sont à faire **seulement si vous le souhaitez**. GitHub Pages est gratuit.

1. **Créer un compte** gratuit sur https://github.com
2. **Créer un dépôt** : bouton **New repository**. Nom suggéré : `vert-et-blanc`. Cochez **Public**. Cliquez sur **Create repository**.
3. **Envoyer les fichiers** (méthode sans ligne de commande) :
   sur la page du dépôt, cliquez sur **uploading an existing file**, puis glissez-déposez **tout le contenu** du dossier `VERT-ET-BLANC` (les fichiers et les dossiers `assets` et `outils`, pas le dossier lui-même). Cliquez sur **Commit changes**.
4. **Activer GitHub Pages** : onglet **Settings** › **Pages** › *Source* : **Deploy from a branch** › *Branch* : **main** et **/(root)** › **Save**.
5. Après une ou deux minutes, votre site est en ligne à l'adresse :
   `https://VOTRE-NOM-UTILISATEUR.github.io/vert-et-blanc/`

**Méthode avec Git (dans le terminal de VS Code)**, si vous préférez :
```
git init
git add .
git commit -m "Vert et blanc, clic par clic"
git branch -M main
git remote add origin https://github.com/VOTRE-NOM-UTILISATEUR/vert-et-blanc.git
git push -u origin main
```
Puis faites l'étape 4.

Autres hébergeurs statiques gratuits possibles : Netlify (glisser-déposer du dossier sur https://app.netlify.com/drop) ou Cloudflare Pages.

Une fois le site en ligne, les boutons de partage (Facebook, X, LinkedIn) fonctionneront avec la vraie adresse du site.

---

## 6. Sources, crédits et licences

- Toutes les **sources** sont listées dans `references.html` (gouvernement de l'Ontario, lois de l'Ontario, Encyclopédie canadienne, Dictionnaire biographique du Canada, Fiducie du patrimoine ontarien, Université Laval, Université d'Ottawa, organismes franco-ontariens).
- Les **26 photographies** proviennent de Wikimedia Commons, sous licences CC BY, CC BY-SA, CC0 ou domaine public. Auteur, licence et lien d'origine de chacune figurent dans `references.html#credits`. Elles ont seulement été redimensionnées.
- **Logo, illustration du drapeau, icônes et motif lys/trille** : créations originales en SVG.
- **Photographies personnelles** (`assets/images/personnel/`) : © Étienne Etoka, tous droits réservés. L'image familiale est une version **déjà anonymisée** (visages floutés directement dans l'image, et non par CSS ou JavaScript). Les métadonnées (appareil, date, GPS) ont été supprimées. Aucun nom, date de naissance, adresse ni école des enfants n'apparaît sur le site. Les photographies originales ne font **pas** partie du projet ; le fichier `.gitignore` empêche d'en ajouter par erreur dans un dépôt Git.
- **Leaflet** (BSD-2), **OpenStreetMap** (ODbL), polices **Inter** et **Playfair Display** (SIL OFL).
- Les informations sur lesquelles les sources divergent sont signalées dans `references.html#precisions`.

---

## 7. Tests effectués (décembre 2026, refaits après l'ajout des photographies personnelles)

- 9 pages testées dans Chrome, sur ordinateur (1366 px) et téléphone (390 px) : aucune erreur JavaScript, aucune image manquante, aucun lien interne cassé, aucun débordement horizontal.
- 30 tests d'interaction automatisés réussis : thème, recherche, retour en haut, ligne du temps, carte (Leaflet, carte hors ligne et bascule automatique sans connexion), galerie, fiches culturelles, filtres de l'annuaire, quiz complet (score et progression), menu mobile, partage.
- Validation HTML (html-validate) : 0 erreur.
- Accessibilité (axe-core, WCAG 2 A et AA), en mode clair et en mode sombre : 0 problème.
- Liens externes vérifiés : tous répondent ; quelques sites (Encyclopédie canadienne, Hôpital Montfort, Ombudsman) bloquent les robots de vérification mais s'ouvrent normalement dans un navigateur.

---

## 8. Sécurité et vie privée

Aucune donnée personnelle n'est collectée ni envoyée. Seuls le thème choisi et le meilleur score du quiz sont conservés dans le navigateur du visiteur (`localStorage`). Les liens externes s'ouvrent avec `rel="noopener"`. Le contenu affiché dynamiquement est inséré comme texte (jamais comme HTML), ce qui évite les injections de code.
