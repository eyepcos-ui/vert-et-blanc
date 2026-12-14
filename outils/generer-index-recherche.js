/* ==========================================================================
   Régénère l'index du moteur de recherche interne (assets/js/data/recherche.js)
   à partir du contenu des pages HTML.

   Quand l'utiliser ? Après avoir modifié ou ajouté du texte dans une page.
   Utilisation (dans le terminal de VS Code, à la racine du projet) :
       node outils/generer-index-recherche.js

   Fonctionnement : chaque bloc HTML portant l'attribut data-index="Titre"
   devient une entrée de recherche. Les lieux de la carte (assets/js/data/lieux.js)
   sont ajoutés automatiquement.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");

const RACINE = path.resolve(__dirname, "..");
const PAGES = {
  "index.html": "Accueil", "histoire.html": "Notre histoire", "patrimoine.html": "Notre patrimoine",
  "culture.html": "Culture vivante", "vivre-en-francais.html": "Vivre en français", "parcours.html": "Mon parcours",
  "quiz.html": "Quiz", "projet.html": "Mon projet", "references.html": "Sources"
};

function decoder(s) {
  return s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
}
function texteBrut(html) {
  return decoder(html.replace(/<!--[\s\S]*?-->/g, " ").replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}
/* Trouve la fin d'un élément en comptant les balises ouvrantes/fermantes de même nom */
function finElement(html, debut, tag) {
  const re = new RegExp("<(/?)" + tag + "\\b[^>]*>", "gi");
  re.lastIndex = debut;
  let profondeur = 0, m;
  while ((m = re.exec(html))) {
    if (m[1] === "/") { profondeur--; if (profondeur === 0) return re.lastIndex; }
    else profondeur++;
  }
  return html.length;
}

const index = [];
for (const [fichier, nomCourt] of Object.entries(PAGES)) {
  const html = fs.readFileSync(path.join(RACINE, fichier), "utf8");
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const re = /<([a-z0-9]+)\b([^>]*\bdata-index="([^"]+)"[^>]*)>/gi;
  let m;
  while ((m = re.exec(main))) {
    const fin = finElement(main, m.index, m[1]);
    const id = (m[2].match(/\bid="([^"]+)"/) || [])[1];
    index.push({ page: nomCourt, titre: decoder(m[3]), url: fichier + (id ? "#" + id : ""), texte: texteBrut(main.slice(m.index, fin)).slice(0, 1500) });
  }
}
const fenetre = {};
new Function("window", fs.readFileSync(path.join(RACINE, "assets/js/data/lieux.js"), "utf8"))(fenetre);
(fenetre.VB_LIEUX || []).forEach(l => index.push({
  page: "Patrimoine · Carte", titre: l.nom, url: "patrimoine.html#lieu-" + l.id, texte: l.type + ". " + l.description + " " + l.importance
}));

fs.writeFileSync(path.join(RACINE, "assets/js/data/recherche.js"),
  "/* Index du moteur de recherche interne — généré par outils/generer-index-recherche.js */\nwindow.VB_RECHERCHE = " + JSON.stringify(index, null, 1) + ";\n", "utf8");
console.log("Index de recherche régénéré : " + index.length + " entrées.");
