/* Applique le thème (clair/sombre) avant l'affichage pour éviter un clignement. */
(function () {
  var root = document.documentElement;
  root.classList.remove("no-js");
  var theme = null;
  try { theme = localStorage.getItem("vb-theme"); } catch (e) { /* stockage indisponible */ }
  if (!theme) {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.setAttribute("data-theme", theme);
})();
