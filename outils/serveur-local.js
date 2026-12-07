/* ==========================================================================
   Petit serveur local pour visualiser le site sur votre ordinateur.
   Aucune installation requise : seulement Node.js.

   Utilisation (dans le terminal de VS Code, à la racine du projet) :
       node outils/serveur-local.js
   Puis ouvrez http://localhost:3000 dans votre navigateur.
   Pour arrêter le serveur : Ctrl + C dans le terminal.
   ========================================================================== */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

const RACINE = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT) || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8", ".xml": "application/xml"
};

const serveur = http.createServer((req, res) => {
  let chemin;
  try { chemin = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch (e) { res.writeHead(400); return res.end("Requête invalide"); }
  if (chemin.endsWith("/")) chemin += "index.html";
  const fichier = path.join(RACINE, path.normalize(chemin));
  // Sécurité : interdit de sortir du dossier du projet
  if (!fichier.startsWith(RACINE + path.sep) && fichier !== RACINE) { res.writeHead(403); return res.end("Accès refusé"); }
  fs.readFile(fichier, (err, contenu) => {
    if (err) {
      fs.readFile(path.join(RACINE, "404.html"), (e2, page404) => {
        res.writeHead(404, { "Content-Type": TYPES[".html"] });
        res.end(e2 ? "Page introuvable" : page404);
      });
      return;
    }
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(fichier).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-cache"
    });
    res.end(contenu);
  });
});

serveur.listen(PORT, "127.0.0.1", () => {
  console.log("");
  console.log("  Vert et blanc, clic par clic — serveur local démarré");
  console.log("  Ouvrez votre navigateur à l'adresse : http://localhost:" + PORT);
  console.log("  (Ctrl + C pour arrêter)");
  console.log("");
});
