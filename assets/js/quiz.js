/* ==========================================================================
   Quiz éducatif : correction automatique, progression et score final.
   Les questions sont dans assets/js/data/quiz.js
   ========================================================================== */
(function () {
  "use strict";
  var VB = window.VB;
  var racine = document.getElementById("quiz");
  var toutes = window.VB_QUIZ || [];
  if (!racine || !toutes.length) return;

  var questions, indice, score, reponses;
  var etape = document.getElementById("quiz-etape");
  var scoreEl = document.getElementById("quiz-score");
  var barre = document.getElementById("quiz-barre");
  var progression = document.getElementById("quiz-progression");
  var corps = document.getElementById("quiz-corps");
  var annonce = document.getElementById("quiz-annonce");
  var LETTRES = ["A", "B", "C", "D", "E"];

  function melanger(tab) {
    var t = tab.slice();
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = t[i]; t[i] = t[j]; t[j] = x; }
    return t;
  }

  function majEntete() {
    var total = questions.length;
    var faites = reponses.length;
    etape.textContent = indice < total ? "Question " + (indice + 1) + " sur " + total : "Quiz terminé";
    scoreEl.textContent = "Score : " + score + " / " + total;
    var pct = Math.round((faites / total) * 100);
    barre.style.width = pct + "%";
    progression.setAttribute("aria-valuenow", String(pct));
    progression.setAttribute("aria-valuetext", faites + " questions répondues sur " + total);
  }

  function demarrer(ordreAleatoire) {
    questions = ordreAleatoire ? melanger(toutes) : toutes.slice();
    indice = 0; score = 0; reponses = [];
    afficherQuestion();
  }

  function afficherQuestion() {
    majEntete();
    var q = questions[indice];
    corps.textContent = "";
    var titre = VB.el("h2", { classe: "quiz__question", id: "quiz-question", tabindex: "-1", texte: q.question });
    var liste = VB.el("ul", { classe: "quiz__options", "aria-labelledby": "quiz-question" });
    var boutons = [];
    q.options.forEach(function (opt, i) {
      var b = VB.el("button", { type: "button", classe: "option" }, [
        VB.el("span", { classe: "option__lettre", "aria-hidden": "true", texte: LETTRES[i] }),
        VB.el("span", { texte: opt })
      ]);
      b.addEventListener("click", function () { repondre(i, boutons); });
      boutons.push(b);
      liste.appendChild(VB.el("li", null, [b]));
    });
    corps.appendChild(titre);
    corps.appendChild(liste);
    corps.appendChild(VB.el("div", { id: "quiz-retro", "aria-live": "polite" }));
    corps.appendChild(VB.el("div", { classe: "quiz__actions", id: "quiz-actions" }));
    titre.focus({ preventScroll: true });
  }

  function repondre(choix, boutons) {
    var q = questions[indice];
    var juste = choix === q.bonne;
    if (juste) score++;
    reponses.push({ q: q, choix: choix, juste: juste });
    boutons.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.bonne) { b.classList.add("is-correct"); b.setAttribute("aria-label", q.options[i] + " (bonne réponse)"); }
      else if (i === choix) { b.classList.add("is-faux"); b.setAttribute("aria-label", q.options[i] + " (votre réponse, incorrecte)"); }
    });
    var retro = document.getElementById("quiz-retro");
    retro.className = "quiz__retro" + (juste ? "" : " is-faux");
    retro.appendChild(VB.el("strong", { texte: juste ? "Bonne réponse !" : "Pas tout à fait. La bonne réponse est : " + q.options[q.bonne] + "." }));
    retro.appendChild(VB.el("span", { texte: q.explication + " " }));
    retro.appendChild(VB.el("em", { texte: "Source : " + q.source }));
    majEntete();
    var derniere = indice === questions.length - 1;
    var suivant = VB.el("button", { type: "button", classe: "btn btn--vert", texte: derniere ? "Voir mon résultat" : "Question suivante" });
    suivant.addEventListener("click", function () {
      indice++;
      if (indice < questions.length) afficherQuestion(); else afficherResultat();
      racine.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("quiz-actions").appendChild(suivant);
    suivant.focus({ preventScroll: true });
  }

  function message(pct) {
    if (pct === 100) return "Parfait ! Vous êtes un véritable ambassadeur ou une véritable ambassadrice de la francophonie ontarienne.";
    if (pct >= 80) return "Excellent ! Vous connaissez très bien l'histoire franco-ontarienne.";
    if (pct >= 60) return "Très bien ! Encore quelques détails à revoir dans la rubrique « Notre histoire ».";
    if (pct >= 40) return "Bon début ! Explorez la ligne du temps puis réessayez.";
    return "Chaque clic est un pas de plus : parcourez les rubriques et tentez votre chance de nouveau.";
  }

  function afficherResultat() {
    majEntete();
    var total = questions.length;
    var pct = Math.round((score / total) * 100);
    corps.textContent = "";
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 180 180");
    svg.setAttribute("aria-hidden", "true");
    var circ = 2 * Math.PI * 78;
    ["fond", "valeur"].forEach(function (cl) {
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", "90"); c.setAttribute("cy", "90"); c.setAttribute("r", "78"); c.setAttribute("class", cl);
      if (cl === "valeur") { c.style.strokeDasharray = circ; c.style.strokeDashoffset = circ; }
      svg.appendChild(c);
    });
    var anneau = VB.el("div", { classe: "anneau" }, [svg, VB.el("div", { classe: "anneau__texte", texte: pct + " %" })]);
    var titre = VB.el("h2", { tabindex: "-1", texte: "Votre score : " + score + " / " + total });
    var recap = VB.el("ol", { classe: "recap", "aria-label": "Récapitulatif de vos réponses" });
    reponses.forEach(function (r) {
      recap.appendChild(VB.el("li", null, [
        VB.el("span", { classe: r.juste ? "ok" : "ko", "aria-hidden": "true", texte: r.juste ? "✓" : "✗" }),
        VB.el("span", null, [
          VB.el("span", { classe: "visually-hidden", texte: r.juste ? "Réussie : " : "Manquée : " }),
          r.q.question + " ",
          VB.el("strong", { texte: "Réponse : " + r.q.options[r.q.bonne] })
        ])
      ]));
    });
    var refaire = VB.el("button", { type: "button", classe: "btn btn--vert", texte: "Recommencer le quiz" });
    refaire.addEventListener("click", function () { demarrer(false); });
    var melange = VB.el("button", { type: "button", classe: "btn btn--contour", texte: "Rejouer dans un ordre aléatoire" });
    melange.addEventListener("click", function () { demarrer(true); });
    var histoire = VB.el("a", { classe: "btn btn--contour", href: "histoire.html", texte: "Revoir la ligne du temps" });
    var res = VB.el("div", { classe: "resultat" }, [
      anneau, titre, VB.el("p", { classe: "lead", texte: message(pct) }), recap,
      VB.el("div", { classe: "quiz__actions", style: "justify-content:center" }, [refaire, melange, histoire])
    ]);
    corps.appendChild(res);
    annonce.textContent = "Quiz terminé. Votre score est de " + score + " sur " + total + ".";
    try {
      var meilleur = parseInt(localStorage.getItem("vb-quiz-meilleur") || "0", 10);
      if (score > meilleur) localStorage.setItem("vb-quiz-meilleur", String(score));
      var record = Math.max(score, meilleur);
      res.insertBefore(VB.el("p", { texte: "Votre meilleur score sur cet appareil : " + record + " / " + total }), recap);
    } catch (e) { /* stockage indisponible */ }
    requestAnimationFrame(function () {
      setTimeout(function () { svg.querySelector(".valeur").style.strokeDashoffset = circ * (1 - score / total); }, 60);
    });
    titre.focus({ preventScroll: true });
  }

  var debut = document.getElementById("quiz-demarrer");
  var debutAlea = document.getElementById("quiz-demarrer-alea");
  if (debut) debut.addEventListener("click", function () { demarrer(false); });
  if (debutAlea) debutAlea.addEventListener("click", function () { demarrer(true); });
  var nb = document.getElementById("quiz-nombre");
  if (nb) nb.textContent = String(toutes.length);
})();
