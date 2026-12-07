/* ==========================================================================
   Filtres de l'annuaire des organismes francophones (vivre-en-francais.html)
   Combine : catégorie (puces), région (liste) et mot-clé (champ texte).
   ========================================================================== */
(function () {
  "use strict";
  var VB = window.VB;
  var cartes = Array.prototype.slice.call(document.querySelectorAll(".org[data-categorie]"));
  if (!cartes.length) return;
  var puces = document.querySelectorAll("[data-filtre-categorie]");
  var region = document.getElementById("filtre-region");
  var motCle = document.getElementById("filtre-mot");
  var compte = document.getElementById("annuaire-compte");
  var vide = document.getElementById("annuaire-vide");
  var reinit = document.querySelectorAll("[data-reinitialiser]");
  var categorie = "tout";

  function appliquer() {
    var r = region ? region.value : "tout";
    var mots = VB.normaliser(motCle ? motCle.value : "").split(/\s+/).filter(Boolean);
    var n = 0;
    cartes.forEach(function (c) {
      var okCat = categorie === "tout" || c.getAttribute("data-categorie").split(" ").indexOf(categorie) !== -1;
      var okReg = r === "tout" || c.getAttribute("data-region").split(" ").indexOf(r) !== -1;
      var texte = VB.normaliser(c.textContent);
      var okMot = mots.every(function (m) { return texte.indexOf(m) !== -1; });
      var visible = okCat && okReg && okMot;
      c.hidden = !visible;
      if (visible) n++;
    });
    if (compte) compte.textContent = n + " organisme" + (n > 1 ? "s" : "") + " trouvé" + (n > 1 ? "s" : "") + " sur " + cartes.length;
    if (vide) vide.hidden = n !== 0;
  }

  puces.forEach(function (b) {
    b.addEventListener("click", function () {
      categorie = b.getAttribute("data-filtre-categorie");
      puces.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      appliquer();
    });
  });
  if (region) region.addEventListener("change", appliquer);
  if (motCle) motCle.addEventListener("input", appliquer);
  reinit.forEach(function (b) {
    b.addEventListener("click", function () {
      categorie = "tout";
      puces.forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-filtre-categorie") === "tout")); });
      if (region) region.value = "tout";
      if (motCle) motCle.value = "";
      appliquer();
    });
  });
  /* Raccourcis : liens qui filtrent directement (ex. « Voir les services à Cornwall ») */
  document.querySelectorAll("[data-filtrer-region]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (region) { region.value = a.getAttribute("data-filtrer-region"); appliquer(); }
    });
  });
  appliquer();
})();
