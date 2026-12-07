/* ==========================================================================
   Carte interactive de la francophonie ontarienne (patrimoine.html)
   - Carte détaillée : Leaflet + tuiles OpenStreetMap (nécessite Internet)
   - Solution de remplacement : carte simplifiée de l'Ontario en SVG,
     intégrée au site, qui fonctionne sans connexion.
   Les lieux sont décrits dans assets/js/data/lieux.js
   ========================================================================== */
(function () {
  "use strict";
  var VB = window.VB;
  var lieux = window.VB_LIEUX || [];
  var zoneLeaflet = document.getElementById("carte-leaflet");
  var zoneSvg = document.getElementById("carte-svg");
  var fiche = document.getElementById("fiche-lieu");
  var liste = document.getElementById("liste-lieux");
  var statut = document.getElementById("carte-statut");
  var bascule = document.getElementById("carte-bascule");
  if (!zoneLeaflet || !fiche) return;

  var carte = null, marqueurs = {}, modeSvg = false;

  /* ---------- Fiche descriptive d'un lieu ---------- */
  function afficherFiche(id, deplacer) {
    var l = lieux.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    fiche.textContent = "";
    var img = VB.el("img", { src: l.photo, alt: l.alt, loading: "lazy", width: "800", height: "500" });
    fiche.appendChild(VB.el("div", { classe: "fiche-lieu__media" }, [img]));
    fiche.appendChild(VB.el("p", { classe: "fiche-lieu__credit", texte: l.credit }));
    fiche.appendChild(VB.el("div", { classe: "fiche-lieu__corps" }, [
      VB.el("span", { classe: "fiche-lieu__type", texte: l.type }),
      VB.el("h3", { texte: l.nom, tabindex: "-1", id: "fiche-titre" }),
      VB.el("p", { texte: l.description }),
      VB.el("h4", { texte: "Pourquoi ce lieu est important" }),
      VB.el("p", { texte: l.importance })
    ]));
    document.querySelectorAll("[data-lieu]").forEach(function (b) {
      var actif = b.getAttribute("data-lieu") === id;
      b.classList.toggle("is-active", actif);
      if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(actif));
    });
    if (carte && !modeSvg && deplacer) {
      carte.flyTo([l.lat, l.lng], Math.max(carte.getZoom(), l.id === "montfort" || l.id === "guigues" ? 12 : 7), { duration: 0.8 });
      if (marqueurs[id]) marqueurs[id].openPopup();
    }
  }

  /* ---------- Liste des lieux (accessible au clavier) ---------- */
  if (liste) {
    lieux.forEach(function (l) {
      var b = VB.el("button", { type: "button", "data-lieu": l.id, "aria-pressed": "false", texte: l.nom });
      b.addEventListener("click", function () {
        afficherFiche(l.id, true);
        if (window.innerWidth < 960) fiche.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      liste.appendChild(VB.el("li", null, [b]));
    });
  }

  /* ---------- Carte simplifiée (SVG, hors ligne) ---------- */
  var W = 1000, H = 1124, LON0 = -95.3, LAT1 = 57, K = Math.cos(49.5 * Math.PI / 180), SX = W / ((-74.2 - LON0) * K);
  function projeter(lat, lng) { return [(lng - LON0) * K * SX, (LAT1 - lat) * SX]; }
  function construireSvg() {
    if (zoneSvg.dataset.pret) return;
    zoneSvg.dataset.pret = "1";
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "-10 -10 1030 1144");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Carte simplifiée de l'Ontario avec les lieux de la francophonie");
    var p = document.createElementNS(NS, "path");
    p.setAttribute("d", "M747.0 440.9L747.8 601.0L747.9 612.6L748.3 688.5L745.2 697.5L751.7 710.4L751.5 721.7L758.0 734.1L765.1 743.4L774.9 765.4L784.1 773.5L786.6 778.1L835.0 789.3L841.0 791.6L852.0 800.8L854.1 807.3L857.5 811.7L867.2 818.0L871.1 816.9L871.5 810.8L876.6 812.6L877.6 820.1L881.0 823.7L883.1 832.6L885.9 835.4L898.7 842.4L906.0 837.7L911.1 838.2L921.9 848.5L940.6 837.5L968.0 828.9L978.9 829.3L990.7 834.5L986.8 852.6L994.1 861.0L988.9 864.8L985.5 870.5L974.6 876.2L963.6 879.5L946.5 889.5L926.1 910.9L915.8 920.7L890.8 932.1L882.1 932.8L868.0 943.5L864.0 941.9L872.7 935.7L865.1 939.2L866.8 933.3L840.9 939.8L840.0 942.9L852.4 937.6L852.2 942.1L863.7 935.6L861.2 946.2L866.6 945.2L870.1 943.5L874.6 940.0L865.3 952.4L874.5 952.8L860.9 959.2L856.3 957.4L859.2 952.0L854.3 955.2L851.8 952.1L855.2 950.9L844.3 952.9L839.8 948.5L834.0 945.7L835.2 948.6L829.2 947.4L768.1 961.3L755.3 974.7L750.3 974.4L744.7 980.4L735.7 998.3L739.2 1003.8L756.1 1007.9L769.0 1002.1L769.4 1014.3L771.0 1017.5L770.6 1021.1L776.1 1028.2L767.8 1033.3L751.0 1030.6L715.4 1037.0L703.8 1049.9L719.7 1055.1L700.4 1052.8L681.3 1046.1L661.9 1047.1L640.5 1065.6L637.1 1075.9L637.1 1071.2L634.1 1075.6L626.9 1076.2L611.9 1085.6L607.6 1092.3L606.4 1100.9L600.6 1092.0L588.1 1095.9L577.1 1089.5L581.5 1071.8L607.0 1071.8L610.1 1068.8L610.5 1058.3L602.1 1057.4L600.1 1054.7L602.5 1053.9L605.7 1048.4L607.9 1039.0L608.0 1029.0L610.4 1023.6L622.0 1016.4L642.4 996.4L644.7 986.1L642.4 942.6L648.6 932.7L650.2 923.4L658.5 916.7L665.0 903.7L661.2 877.7L657.2 877.0L649.7 864.6L650.4 861.6L643.6 859.9L644.8 856.4L664.3 857.5L662.3 864.2L665.1 868.1L665.7 875.6L672.5 878.6L670.6 882.2L680.2 878.4L671.4 893.4L677.8 889.6L682.8 890.9L680.5 905.2L686.9 897.4L694.3 895.7L697.4 904.0L720.9 914.5L725.2 908.0L725.7 898.8L719.7 893.8L720.2 888.8L727.7 885.5L730.9 892.6L741.2 893.8L738.3 891.2L740.1 884.5L737.6 885.5L737.5 890.0L733.2 880.4L729.2 879.7L728.2 874.7L720.4 866.7L725.7 864.9L719.0 858.4L723.3 852.8L722.3 847.8L719.1 845.7L716.0 848.3L717.3 850.9L714.1 850.8L709.2 843.9L708.5 847.8L706.1 831.4L701.4 834.1L689.7 808.5L675.7 805.9L670.4 808.1L669.7 801.4L665.9 805.8L654.1 804.5L654.1 801.2L646.0 806.6L650.4 802.9L647.2 801.6L653.8 799.7L644.4 801.4L652.0 798.3L648.3 793.7L642.5 797.8L641.7 801.8L640.9 798.1L643.9 795.1L623.9 794.2L612.8 790.6L615.1 788.8L598.4 790.7L600.5 786.8L583.6 790.2L541.9 781.1L541.1 778.3L533.2 778.9L529.9 775.3L532.0 766.0L529.5 764.1L527.3 762.4L516.0 766.0L511.0 767.5L507.6 761.4L515.5 751.9L513.5 747.4L509.6 751.7L509.8 742.5L516.9 742.0L518.9 738.3L514.4 734.2L508.2 733.8L506.9 736.9L498.7 731.1L504.6 713.3L508.1 708.7L505.9 703.4L486.8 685.1L489.7 680.1L488.6 677.4L493.2 672.1L491.4 667.3L495.5 660.5L461.7 662.2L447.4 657.8L434.5 639.2L428.3 614.1L420.2 600.1L414.6 603.3L407.4 597.6L400.2 602.0L394.8 597.7L393.2 600.2L379.6 600.8L372.3 595.2L367.4 595.9L366.1 592.1L362.6 593.8L348.1 587.4L344.3 582.2L337.3 586.3L333.6 584.3L333.9 593.1L341.0 599.3L341.1 604.8L336.3 612.5L332.5 612.7L330.2 608.8L331.2 614.3L327.4 617.3L325.6 614.9L323.1 622.4L319.4 625.4L318.0 621.0L319.6 616.9L329.4 607.3L331.1 601.3L328.9 595.7L323.2 594.4L320.0 601.0L321.8 604.5L320.4 609.7L316.4 611.2L316.0 618.6L313.1 619.7L310.9 629.8L301.5 633.8L310.0 614.4L292.0 621.4L287.1 628.4L289.2 633.1L282.6 648.3L273.4 656.6L263.1 654.8L255.9 657.3L251.8 655.0L249.9 650.5L244.3 648.5L224.8 650.0L216.0 650.3L210.2 638.2L202.5 642.5L192.4 650.8L176.7 653.6L176.8 649.1L170.4 648.4L170.1 642.4L166.4 641.7L157.4 638.5L154.7 630.8L150.4 630.0L143.3 631.1L142.2 635.0L143.3 638.9L138.9 640.7L134.0 630.7L134.8 627.4L132.8 624.7L122.9 623.2L123.3 620.7L126.7 620.1L126.0 617.3L121.9 617.3L111.5 610.9L104.7 611.0L94.6 610.3L87.3 613.5L87.0 616.7L84.6 617.8L72.0 619.4L69.0 611.2L50.7 609.2L47.8 605.1L41.2 604.9L34.6 604.7L28.7 600.0L29.3 592.8L22.2 559.7L7.0 556.7L6.9 550.8L6.9 541.7L7.1 304.6L78.1 239.2L96.1 219.0L123.3 188.9L127.9 184.0L133.8 177.6L138.0 173.1L211.2 97.2L284.1 27.2L290.1 9.6L296.8 12.0L304.3 10.4L314.9 22.2L322.7 26.1L329.2 32.6L347.1 41.0L348.7 45.4L359.1 58.1L359.8 61.6L365.7 67.4L364.2 72.8L367.4 69.3L376.7 73.5L376.2 76.9L394.3 78.0L418.1 86.9L427.6 92.8L443.4 95.0L460.8 104.9L469.5 116.1L482.0 120.7L482.4 123.8L478.0 126.0L469.3 138.6L470.0 141.3L468.1 146.6L479.0 128.1L488.1 124.3L507.1 128.3L520.2 124.8L531.2 126.1L539.3 122.7L548.3 127.0L548.0 130.3L550.4 128.1L554.4 129.6L556.3 136.4L555.3 129.2L549.8 125.3L574.4 131.6L584.6 128.9L587.9 133.4L585.5 138.2L588.4 134.8L599.5 133.6L604.0 135.8L615.2 141.3L614.3 138.7L614.2 133.9L618.7 138.4L616.7 143.3L618.2 147.8L617.5 151.0L621.1 157.3L613.3 182.4L609.4 192.5L609.8 203.6L613.1 208.4L618.8 214.0L624.2 233.6L620.1 247.8L624.9 271.9L618.5 276.4L616.0 294.7L625.5 300.7L631.6 307.9L634.1 315.1L651.3 331.6L651.5 339.2L655.1 342.8L651.1 341.8L642.3 346.5L638.7 346.3L635.8 351.2L641.8 347.4L653.9 347.8L661.0 357.5L678.3 364.3L682.5 372.5L686.5 373.6L696.7 385.8L700.7 399.6L704.4 404.0L705.0 411.3L702.0 413.3L694.2 417.5L689.6 424.9L685.1 426.9L677.0 435.8L680.9 434.2L680.4 437.3L684.3 429.4L692.2 426.5L700.0 417.2L706.5 413.1L725.3 419.3L737.4 428.8L740.0 434.5L747.0 440.9ZM588.7 805.0L591.9 803.3L590.4 808.5L594.4 814.1L602.3 813.7L604.8 818.4L606.2 813.8L602.5 809.8L616.1 803.3L622.4 814.6L628.0 805.3L633.8 804.3L635.6 806.4L634.7 810.6L638.8 811.5L637.6 818.4L639.8 822.3L645.3 809.7L646.6 812.9L644.2 817.4L649.9 817.3L643.6 831.5L636.8 837.7L630.6 834.9L635.2 833.6L641.7 824.5L627.2 834.9L597.7 817.8L572.8 811.9L574.1 805.3L578.6 808.6L580.3 805.6L583.7 807.8L588.7 805.0Z");
    p.setAttribute("class", "province");
    svg.appendChild(p);
    /* Cornwall/Ottawa/Montfort/Guigues sont proches : on affiche un seul point par ville sur la vue simplifiée */
    var principaux = ["cornwall", "ottawa", "sudbury", "hearst", "pembroke", "penetanguishene", "uof"];
    var etiquettes = { uof: "Toronto (UOF)" };
    var decalage = { ottawa: [-20, -14, "end"], cornwall: [-22, 34, "end"], pembroke: [-20, -16, "end"], uof: [-22, 30, "end"], penetanguishene: [-20, 4, "end"] };
    lieux.filter(function (l) { return principaux.indexOf(l.id) !== -1; }).forEach(function (l) {
      var xy = projeter(l.lat, l.lng);
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "marqueur");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("data-lieu", l.id);
      g.setAttribute("aria-label", l.nom + " : afficher la fiche");
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", xy[0]); c.setAttribute("cy", xy[1]); c.setAttribute("r", l.vedette ? 16 : 12);
      var d = decalage[l.id] || [-20, 8, "end"];
      var t = document.createElementNS(NS, "text");
      t.setAttribute("x", xy[0] + d[0]); t.setAttribute("y", xy[1] + d[1]); t.setAttribute("text-anchor", d[2]);
      t.textContent = etiquettes[l.id] || l.nom;
      g.appendChild(c); g.appendChild(t);
      function choisir() { afficherFiche(l.id, false); }
      g.addEventListener("click", choisir);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choisir(); } });
      svg.appendChild(g);
    });
    zoneSvg.appendChild(svg);
  }

  function passerEnSvg(raison) {
    modeSvg = true;
    construireSvg();
    zoneSvg.classList.add("is-active");
    zoneLeaflet.hidden = true;
    if (statut) statut.textContent = raison || "Carte simplifiée (hors ligne)";
    if (bascule) { bascule.textContent = "Afficher la carte détaillée (Internet)"; bascule.hidden = !window.L; }
  }
  function passerEnLeaflet() {
    modeSvg = false;
    zoneSvg.classList.remove("is-active");
    zoneLeaflet.hidden = false;
    if (statut) statut.textContent = "Carte détaillée · © OpenStreetMap";
    if (bascule) bascule.textContent = "Afficher la carte simplifiée (hors ligne)";
    if (carte) setTimeout(function () { carte.invalidateSize(); }, 50);
  }

  /* ---------- Carte détaillée (Leaflet + OpenStreetMap) ---------- */
  function initLeaflet() {
    carte = window.L.map(zoneLeaflet, { scrollWheelZoom: false, zoomControl: false }).setView([46.3, -80.2], 5);
    window.L.control.zoom({ zoomInTitle: "Zoom avant", zoomOutTitle: "Zoom arrière" }).addTo(carte);
    var tuiles = window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">contributeurs d\'OpenStreetMap</a>'
    }).addTo(carte);
    var erreurs = 0, chargees = 0;
    tuiles.on("tileerror", function () {
      erreurs++;
      if (erreurs >= 4 && chargees === 0 && !modeSvg) passerEnSvg("Connexion indisponible : carte simplifiée affichée");
    });
    tuiles.on("tileload", function () { chargees++; });
    carte.on("focus", function () { carte.scrollWheelZoom.enable(); });
    carte.on("blur", function () { carte.scrollWheelZoom.disable(); });
    carte.on("click", function () { carte.scrollWheelZoom.enable(); });

    lieux.forEach(function (l) {
      var icone = window.L.divIcon({
        className: "",
        html: '<div class="vb-marqueur' + (l.vedette ? " vb-marqueur--cornwall" : "") + '"></div>',
        iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28]
      });
      var popup = VB.el("div", null, [VB.el("strong", { texte: l.nom }), VB.el("span", { texte: l.type })]);
      var m = window.L.marker([l.lat, l.lng], { icon: icone, title: l.nom, alt: l.nom, keyboard: true }).addTo(carte).bindPopup(popup);
      m.on("click", function () { afficherFiche(l.id, false); });
      marqueurs[l.id] = m;
    });
    carte.fitBounds(window.L.latLngBounds(lieux.map(function (l) { return [l.lat, l.lng]; })), { padding: [40, 40] });
    if (statut) statut.textContent = "Carte détaillée · © OpenStreetMap";
    /* Si aucune tuile n'est chargée après 8 secondes, on bascule en mode simplifié */
    setTimeout(function () { if (chargees === 0 && !modeSvg) passerEnSvg("Connexion lente ou absente : carte simplifiée affichée"); }, 8000);
  }

  if (window.L && navigator.onLine !== false) {
    try { initLeaflet(); } catch (e) { passerEnSvg(); }
  } else {
    passerEnSvg();
  }
  if (bascule) {
    bascule.hidden = false;
    bascule.addEventListener("click", function () {
      if (modeSvg) {
        if (!carte && window.L) { try { initLeaflet(); } catch (e) { return; } }
        passerEnLeaflet();
      } else {
        passerEnSvg("Carte simplifiée (hors ligne)");
      }
    });
  }

  /* Lieu demandé dans l'adresse (ex. patrimoine.html#lieu-cornwall), sinon Cornwall */
  var demande = (window.location.hash.match(/^#lieu-(.+)$/) || [])[1];
  afficherFiche(demande && lieux.some(function (l) { return l.id === demande; }) ? demande : "cornwall", !!demande);
})();
