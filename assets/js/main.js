/* ==========================================================================
   Vert et blanc, clic par clic — Fonctions communes à toutes les pages
   - En-tête qui réagit au défilement et barre de lecture
   - Menu adapté aux téléphones
   - Mode clair / sombre (mémorisé dans le navigateur)
   - Moteur de recherche interne
   - Animations au défilement et compteurs animés
   - Bouton de retour en haut
   - Boutons de partage
   ========================================================================== */
(function () {
  "use strict";

  var VB = (window.VB = window.VB || {});
  var reduitMouvement = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Petit utilitaire : crée un élément avec du texte (jamais de HTML injecté) */
  VB.el = function (tag, attrs, enfants) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "texte") e.textContent = attrs[k];
        else if (k === "classe") e.className = attrs[k];
        else e.setAttribute(k, attrs[k]);
      });
    }
    (enfants || []).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  };

  /* Normalise un texte pour la recherche : minuscules, sans accents */
  VB.normaliser = function (s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ");
  };

  /* Message temporaire (toast) */
  var toastEl;
  VB.toast = function (message) {
    if (!toastEl) {
      toastEl = VB.el("div", { classe: "toast", role: "status", "aria-live": "polite" });
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  };

  /* ---------- En-tête, barre de lecture, retour en haut ---------- */
  var header = document.querySelector(".site-header");
  var barre = document.querySelector(".barre-lecture");
  var retour = document.querySelector(".retour-haut");
  function surDefilement() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (retour) retour.classList.toggle("is-visible", y > 600);
    if (barre) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      barre.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", surDefilement, { passive: true });
  surDefilement();
  if (retour) {
    retour.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduitMouvement ? "auto" : "smooth" });
      var cible = document.getElementById("contenu");
      if (cible) cible.focus({ preventScroll: true });
    });
  }

  /* ---------- Menu mobile ---------- */
  var nav = document.getElementById("navigation");
  var navToggle = document.querySelector(".nav-toggle");
  function fermerMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(ouvert));
      navToggle.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
      if (ouvert) { var premier = nav.querySelector("a"); if (premier) premier.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) fermerMenu(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { fermerMenu(); navToggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1260) fermerMenu(); });
  }

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = document.querySelector(".theme-toggle");
  function majBoutonTheme() {
    if (!themeBtn) return;
    var sombre = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-pressed", String(sombre));
    themeBtn.setAttribute("aria-label", sombre ? "Activer le mode clair" : "Activer le mode sombre");
    themeBtn.title = sombre ? "Mode clair" : "Mode sombre";
  }
  if (themeBtn) {
    majBoutonTheme();
    themeBtn.addEventListener("click", function () {
      var nouveau = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nouveau);
      try { localStorage.setItem("vb-theme", nouveau); } catch (e) { /* ignoré */ }
      majBoutonTheme();
      VB.toast(nouveau === "dark" ? "Mode sombre activé" : "Mode clair activé");
    });
  }

  /* ---------- Fenêtres (dialog) : fermeture par bouton ou clic à l'extérieur ---------- */
  VB.ouvrirFenetre = function (dialog) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  };
  VB.fermerFenetre = function (dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  };
  document.addEventListener("click", function (e) {
    var fermer = e.target.closest("[data-fermer]");
    if (fermer) { VB.fermerFenetre(fermer.closest("dialog")); return; }
    if (e.target.tagName === "DIALOG") {
      var r = e.target.getBoundingClientRect();
      var dedans = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!dedans) VB.fermerFenetre(e.target);
    }
  });

  /* ---------- Moteur de recherche interne ---------- */
  var dlgRecherche = document.getElementById("recherche");
  var champRecherche = document.getElementById("recherche-champ");
  var listeResultats = document.getElementById("recherche-resultats");
  var aideRecherche = document.getElementById("recherche-aide");
  var index = (window.VB_RECHERCHE || []).map(function (d) {
    return { d: d, titre: VB.normaliser(d.titre), texte: VB.normaliser(d.texte), page: VB.normaliser(d.page) };
  });

  function surligner(extrait, mots) {
    var frag = document.createDocumentFragment();
    var norm = VB.normaliser(extrait);
    var positions = [];
    mots.forEach(function (m) {
      var i = norm.indexOf(m);
      while (i !== -1 && m.length > 1) { positions.push([i, i + m.length]); i = norm.indexOf(m, i + m.length); }
    });
    positions.sort(function (a, b) { return a[0] - b[0]; });
    var curseur = 0;
    positions.forEach(function (p) {
      if (p[0] < curseur) return;
      frag.appendChild(document.createTextNode(extrait.slice(curseur, p[0])));
      frag.appendChild(VB.el("mark", { texte: extrait.slice(p[0], p[1]) }));
      curseur = p[1];
    });
    frag.appendChild(document.createTextNode(extrait.slice(curseur)));
    return frag;
  }

  function extraitAutour(texte, mot) {
    var norm = VB.normaliser(texte);
    var i = norm.indexOf(mot);
    if (i === -1) return texte.slice(0, 150) + (texte.length > 150 ? "…" : "");
    var debut = Math.max(0, i - 60);
    var fin = Math.min(texte.length, i + 110);
    return (debut > 0 ? "…" : "") + texte.slice(debut, fin) + (fin < texte.length ? "…" : "");
  }

  function chercher(requete) {
    listeResultats.textContent = "";
    var mots = VB.normaliser(requete).split(/\s+/).filter(function (m) { return m.length > 1; });
    if (!mots.length) {
      aideRecherche.textContent = "Tapez au moins deux lettres : par exemple « Montfort », « drapeau » ou « Cornwall ».";
      return;
    }
    var resultats = [];
    index.forEach(function (e) {
      var score = 0;
      var tous = mots.every(function (m) {
        var t = e.titre.indexOf(m) !== -1, x = e.texte.indexOf(m) !== -1, p = e.page.indexOf(m) !== -1;
        if (t) score += 10;
        if (x) score += 3;
        if (p) score += 1;
        return t || x || p;
      });
      if (tous) resultats.push({ e: e, score: score });
    });
    resultats.sort(function (a, b) { return b.score - a.score; });
    aideRecherche.textContent = resultats.length
      ? resultats.length + " résultat" + (resultats.length > 1 ? "s" : "") + " pour « " + requete.trim() + " »"
      : "Aucun résultat pour « " + requete.trim() + " ». Essayez un autre mot.";
    resultats.slice(0, 25).forEach(function (r) {
      var d = r.e.d;
      var a = VB.el("a", { href: d.url }, [
        VB.el("span", { classe: "recherche__page", texte: d.page }),
        VB.el("span", { classe: "recherche__titre" }, [surligner(d.titre, mots)]),
        VB.el("span", { classe: "recherche__extrait" }, [surligner(extraitAutour(d.texte, mots[0]), mots)])
      ]);
      a.addEventListener("click", function () { VB.fermerFenetre(dlgRecherche); });
      listeResultats.appendChild(VB.el("li", null, [a]));
    });
  }

  function ouvrirRecherche() {
    if (!dlgRecherche) return;
    VB.ouvrirFenetre(dlgRecherche);
    champRecherche.focus();
    champRecherche.select();
  }
  if (dlgRecherche && champRecherche) {
    document.querySelectorAll("[data-ouvrir-recherche]").forEach(function (b) { b.addEventListener("click", ouvrirRecherche); });
    champRecherche.addEventListener("input", function () { chercher(champRecherche.value); });
    /* Échap ferme toujours la recherche (sans seulement vider le champ) */
    dlgRecherche.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); VB.fermerFenetre(dlgRecherche); }
    });
    dlgRecherche.querySelectorAll("[data-suggestion]").forEach(function (b) {
      b.addEventListener("click", function () { champRecherche.value = b.getAttribute("data-suggestion"); chercher(champRecherche.value); champRecherche.focus(); });
    });
    document.addEventListener("keydown", function (e) {
      var cible = e.target.tagName;
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && cible !== "INPUT" && cible !== "TEXTAREA" && cible !== "SELECT")) {
        e.preventDefault();
        ouvrirRecherche();
      }
    });
    /* Recherche transmise par l'adresse : page.html?q=mot */
    var q = new URLSearchParams(window.location.search).get("q");
    if (q) { champRecherche.value = q; ouvrirRecherche(); chercher(q); }
  }

  /* ---------- Animations au défilement ---------- */
  var aReveler = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduitMouvement) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    aReveler.forEach(function (el) { obs.observe(el); });
  } else {
    aReveler.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Compteurs animés (chiffres clés) ---------- */
  var formatFr = new Intl.NumberFormat("fr-CA");
  function animerCompteur(el) {
    var cible = parseFloat(el.getAttribute("data-count"));
    var decimales = parseInt(el.getAttribute("data-decimales") || "0", 10);
    var valeurEl = el.querySelector(".valeur") || el;
    function afficher(v) {
      valeurEl.textContent = decimales ? v.toFixed(decimales).replace(".", ",") : formatFr.format(Math.round(v));
    }
    if (reduitMouvement) { afficher(cible); return; }
    var debut = null, duree = 1800;
    function pas(t) {
      if (!debut) debut = t;
      var p = Math.min(1, (t - debut) / duree);
      afficher(cible * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }
  var compteurs = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var obsC = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) { if (en.isIntersecting) { animerCompteur(en.target); obsC.unobserve(en.target); } });
    }, { threshold: 0.5 });
    compteurs.forEach(function (c) { obsC.observe(c); });
  } else {
    compteurs.forEach(animerCompteur);
  }

  /* ---------- Boutons de partage ---------- */
  var url = window.location.href.split("#")[0];
  var titre = document.title;
  var enLigne = /^https?:/.test(url);
  var liens = {
    facebook: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
    x: "https://twitter.com/intent/tweet?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(titre),
    linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url),
    courriel: "mailto:?subject=" + encodeURIComponent(titre) + "&body=" + encodeURIComponent("Je te recommande ce portail sur la francophonie ontarienne : " + url)
  };
  document.querySelectorAll("[data-partage]").forEach(function (el) {
    var type = el.getAttribute("data-partage");
    if (liens[type]) {
      el.setAttribute("href", liens[type]);
      if (!enLigne && type !== "courriel") {
        el.addEventListener("click", function () {
          VB.toast("Astuce : le partage sur les réseaux fonctionnera une fois le site publié en ligne.");
        });
      }
    } else if (type === "copier") {
      el.addEventListener("click", function () {
        function ok() { VB.toast("Lien copié dans le presse-papiers"); }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(url).then(ok, function () { window.prompt("Copiez ce lien :", url); });
        } else {
          window.prompt("Copiez ce lien :", url);
        }
      });
    } else if (type === "natif") {
      if (navigator.share) {
        el.hidden = false;
        el.addEventListener("click", function () {
          navigator.share({ title: titre, url: url }).catch(function () { /* partage annulé */ });
        });
      } else {
        el.hidden = true;
      }
    }
  });
})();
