// Ouvre les blocs repliés qui contiennent la cible d'un lien, puis y défile.
function montreCible() {
  const id = decodeURIComponent(location.hash.slice(1));
  const cible = id && document.getElementById(id);
  if (!cible) return;
  for (let d = cible.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  const visible = cible.closest(".equation, figure, .boite-titre, h2, h4") || cible;
  visible.scrollIntoView({ block: visible.matches("h2, h4") ? "start" : "center" });
  document.querySelectorAll(".cible").forEach(e => e.classList.remove("cible"));
  visible.classList.add("cible");
}
addEventListener("hashchange", montreCible);
// un second clic sur le même lien ne déclenche pas hashchange
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === location.hash) montreCible();
});

// Boutons « tout replier / tout déplier »
const blocs = [...document.querySelectorAll("main details")];
if (blocs.length > 1) {
  const barre = document.createElement("p");
  barre.className = "replis";
  for (const [texte, ouvert] of [["Tout déplier", true], ["Tout replier", false]]) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = texte;
    b.onclick = () => blocs.forEach(d => (d.open = ouvert));
    barre.append(b);
  }
  document.querySelector("main").prepend(barre);
}

// Table des matières repliée sur petit écran ; tout est déplié à l'impression
const etroit = matchMedia("(max-width: 62rem)");
const regleTdm = () => (document.querySelector(".tdm").open = !etroit.matches);
etroit.addEventListener("change", regleTdm);
regleTdm();
addEventListener("beforeprint", () => blocs.forEach(d => (d.open = true)));

// La composition des équations déplace le texte : on rejoint la cible après coup
montreCible();
addEventListener("load", () => window.MathJax?.startup?.promise?.then(montreCible));
