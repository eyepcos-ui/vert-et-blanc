/* ==========================================================================
   Ligne du temps interactive (histoire.html)
   - Filtres par période
   - Boutons « En savoir plus » qui déplient l'importance et la source
   ========================================================================== */
(function () {
  "use strict";
  var items = document.querySelectorAll(".tl-item");
  var filtres = document.querySelectorAll("[data-filtre-periode]");
  var compte = document.getElementById("timeline-compte");

  filtres.forEach(function (b) {
    b.addEventListener("click", function () {
      var periode = b.getAttribute("data-filtre-periode");
      filtres.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      var visibles = 0;
      items.forEach(function (it) {
        var ok = periode === "tout" || it.getAttribute("data-periode") === periode;
        it.classList.toggle("is-hidden", !ok);
        if (ok) { visibles++; it.classList.add("is-visible"); }
      });
      if (compte) compte.textContent = visibles + " événement" + (visibles > 1 ? "s" : "") + " affiché" + (visibles > 1 ? "s" : "");
    });
  });

  document.querySelectorAll(".tl-toggle").forEach(function (b) {
    var cible = document.getElementById(b.getAttribute("aria-controls"));
    if (!cible) return;
    cible.hidden = true;
    b.addEventListener("click", function () {
      var ouvert = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!ouvert));
      cible.hidden = ouvert;
      b.querySelector(".tl-toggle__texte").textContent = ouvert ? "En savoir plus" : "Réduire";
    });
  });

  var toutOuvrir = document.getElementById("timeline-tout-ouvrir");
  if (toutOuvrir) {
    toutOuvrir.addEventListener("click", function () {
      var ouvrir = toutOuvrir.getAttribute("aria-pressed") !== "true";
      toutOuvrir.setAttribute("aria-pressed", String(ouvrir));
      toutOuvrir.textContent = ouvrir ? "Tout réduire" : "Tout déplier";
      document.querySelectorAll(".tl-toggle").forEach(function (b) {
        if ((b.getAttribute("aria-expanded") === "true") !== ouvrir) b.click();
      });
    });
  }
})();
