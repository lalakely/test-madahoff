const $ = (id) => document.getElementById(id);

async function lire(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`réponse ${r.status}`);
  return r;
}

// Chaque contrôle renvoie un détail à afficher, ou lève une erreur.
const controles = [
  ["Connexion sécurisée (HTTPS)", async () => {
    if (location.protocol !== "https:") throw new Error("page ouverte sans HTTPS");
    return "active";
  }],
  ["Feuille de style", async () => {
    if (getComputedStyle(document.documentElement).getPropertyValue("--css-charge").trim() !== "oui") throw new Error("style.css non chargé");
    return "chargée";
  }],
  ["Image", async () => {
    const type = (await lire("icone.svg")).headers.get("content-type") ?? "";
    if (!type.includes("image/svg+xml")) throw new Error(`type reçu : ${type || "aucun"}`);
    return "chargée";
  }],
  ["Fichier de données", async () => {
    const { version } = await (await lire("version.json")).json();
    $("version").textContent = version;
    return `version ${version}`;
  }],
  ["Deuxième page", async () => {
    if (!(await (await lire("page2.html")).text()).includes("<h1>Deuxième page</h1>")) throw new Error("contenu inattendu");
    return "accessible";
  }],
  ["Adresse inexistante", async () => {
    const r = await fetch(`inexistant-${Date.now()}.html`, { cache: "no-store" });
    if (r.status !== 404) throw new Error(`réponse ${r.status} au lieu de 404`);
    return "renvoie bien 404";
  }],
  ["Temps de réponse", async () => {
    const debut = performance.now();
    await lire("version.json");
    return `${Math.round(performance.now() - debut)} ms`;
  }],
];

async function lancer() {
  $("relancer").disabled = true;
  $("bilan").textContent = "Contrôles en cours…";
  $("controles").replaceChildren();
  let reussis = 0;
  for (const [nom, tester] of controles) {
    const ligne = document.createElement("li");
    const titre = document.createElement("span");
    const resultat = document.createElement("span");
    titre.textContent = nom;
    try {
      resultat.textContent = `OK : ${await tester()}`;
      resultat.className = "ok";
      reussis++;
    } catch (e) {
      resultat.textContent = `Échec : ${e.message}`;
      resultat.className = "erreur";
    }
    ligne.append(titre, resultat);
    $("controles").append(ligne);
  }
  $("bilan").textContent = `${reussis} contrôles réussis sur ${controles.length}`;
  $("relancer").disabled = false;
}

$("adresse").textContent = location.host;
$("heure").textContent = new Date().toLocaleString("fr-FR");
$("relancer").addEventListener("click", lancer);
lancer();
