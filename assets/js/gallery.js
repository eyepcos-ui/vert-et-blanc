/* ==========================================================================
   Galerie photo avec visionneuse, et fiches culturelles interactives
   ========================================================================== */
(function () {
  "use strict";
  var VB = window.VB;

  /* ---------- Visionneuse de la galerie ---------- */
  var dlg = document.getElementById("visionneuse");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-galerie]"));
  if (dlg && items.length) {
    var img = dlg.querySelector(".fenetre__image");
    var titre = dlg.querySelector(".visionneuse__titre");
    var texte = dlg.querySelector(".visionneuse__texte");
    var credit = dlg.querySelector(".visionneuse__credit");
    var position = dlg.querySelector(".visionneuse__position");
    var courant = 0;
    function montrer(i) {
      courant = (i + items.length) % items.length;
      var b = items[courant];
      var vignette = b.querySelector("img");
      img.src = vignette.getAttribute("src");
      img.alt = vignette.getAttribute("alt");
      titre.textContent = b.getAttribute("data-titre");
      texte.textContent = b.getAttribute("data-texte");
      credit.textContent = b.getAttribute("data-credit");
      position.textContent = "Photo " + (courant + 1) + " sur " + items.length;
    }
    items.forEach(function (b, i) {
      b.addEventListener("click", function () { montrer(i); VB.ouvrirFenetre(dlg); });
    });
    dlg.querySelector("[data-precedent]").addEventListener("click", function () { montrer(courant - 1); });
    dlg.querySelector("[data-suivant]").addEventListener("click", function () { montrer(courant + 1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") montrer(courant - 1);
      if (e.key === "ArrowRight") montrer(courant + 1);
    });
  }

  /* ---------- Fiches culturelles ---------- */
  var fiche = document.getElementById("fenetre-fiche");
  if (fiche) {
    var fImg = fiche.querySelector(".fenetre__image");
    var fCorps = fiche.querySelector(".fiche__contenu");
    document.querySelectorAll("[data-fiche]").forEach(function (b) {
      b.addEventListener("click", function () {
        var source = document.getElementById(b.getAttribute("data-fiche"));
        if (!source) return;
        var photo = b.querySelector("img");
        if (photo) { fImg.hidden = false; fImg.src = photo.getAttribute("src"); fImg.alt = photo.getAttribute("alt"); }
        else { fImg.hidden = true; fImg.removeAttribute("src"); fImg.alt = ""; }
        fCorps.textContent = "";
        Array.prototype.forEach.call(source.children, function (c) { fCorps.appendChild(c.cloneNode(true)); });
        VB.ouvrirFenetre(fiche);
        var h = fCorps.querySelector("h2, h3");
        if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
      });
    });
  }
})();
