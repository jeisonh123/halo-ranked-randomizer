const MAPS = [
  { name: "Aquarius", image: "https://wiki.halo.fr/images/2/2f/HINF-Aquarius_map_01_%28Tyler_Feddeler%29.jpg", fallback: "assets/maps/aqua.svg", modes: ["Asalto: Bomba neutral", "Captura la bandera (5 capturas)", "Slayer"] },
  { name: "Argyle", image: "https://halo.wiki.gallery/images/thumb/8/8b/HINF_ArgyleCenter.png/1200px-HINF_ArgyleCenter.png", fallback: "assets/maps/argyle.svg", modes: ["Captura la bandera (3 capturas)"] },
  { name: "Empyrean", image: "https://support.halowaypoint.com/hc/article_attachments/11375437244564", fallback: "assets/maps/empyrean.svg", modes: ["Captura la bandera (3 capturas)"] },
  { name: "Lattice", image: "https://support.halowaypoint.com/hc/article_attachments/39983188379924", fallback: "assets/maps/lattice.svg", modes: ["Rey de la colina", "Oddball", "Strongholds"] },
  { name: "Live Fire", image: "https://wiki.halo.fr/images/d/d6/HINF-Live_Fire_map_01.jpg", fallback: "assets/maps/livefire.svg", modes: ["Rey de la colina", "Oddball", "Slayer", "Strongholds"] },
  { name: "Recharge", image: "https://cdn.mos.cms.futurecdn.net/E3h6iC4xHJXf8EASKwdJFP.jpg", fallback: "assets/maps/recharge.svg", modes: ["Rey de la colina", "Oddball", "Slayer", "Strongholds"] },
  { name: "Solitude", image: "https://clan.akamai.steamstatic.com/images/38365036/2e19a2fb4d1d5ad28acec56af1b8d8c08598afd4.png", fallback: "assets/maps/solitude.svg", modes: ["Rey de la colina", "Slayer"] },
  { name: "Streets", image: "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A560%2Ccw%3A1440%2Cch%3A1440%2Cq%3A80%2Cw%3A1440/9gDpoesQ56cFLKnFMG5UPH.jpg", fallback: "assets/maps/streets.svg", modes: ["Rey de la colina", "Slayer", "Strongholds"] },
  { name: "Vacancy", image: "https://d1lss44hh2trtw.cloudfront.net/resize?sign=FTYLWEduB7_8EiBo3fZZFKLSI0InyLavWhWIjPkkOvU&type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Feditorial%2F2025%2F11%2Fhalo-infinite-vacancy-005.jpg&width=986", fallback: "assets/maps/vacancy.svg", modes: ["Rey de la colina", "Oddball", "Slayer"] }
];

const drawButton = document.getElementById("drawButton");
const results = document.getElementById("results");
const teamResult = document.getElementById("teamResult");
const shareButton = document.getElementById("shareButton");
let latestDraw = null;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawSeries() {
  const team = randomItem(["ÁGUILA", "COBRA"]);
  const selectedMaps = shuffle(MAPS).slice(0, 5);
  latestDraw = {
    team,
    maps: selectedMaps.map(map => ({ name: map.name, mode: randomItem(map.modes) }))
  };
  shareButton.hidden = false;

  teamResult.innerHTML = `
    <span class="team-icon" aria-hidden="true">${team === "ÁGUILA" ? "✦" : "⌁"}</span>
    <span class="team-name ${team === "ÁGUILA" ? "aguila" : "cobra"}">${team}</span>
  `;

  results.innerHTML = selectedMaps.map((map, index) => {
    const mode = latestDraw.maps[index].mode;
    return `
      <article class="map-card" style="animation-delay:${index * 65}ms">
        <div class="map-visual">
          <img src="${map.image}" alt="Captura de Halo Infinite: mapa ${map.name}" loading="${index > 2 ? "lazy" : "eager"}" onerror="this.onerror=null;this.src='${map.fallback}'">
          <span class="map-number">OPCIÓN 0${index + 1}</span>
        </div>
        <div class="map-info">
          <h3 class="map-name">${map.name}</h3>
          <div class="mode-label">MODO DE JUEGO</div>
          <p class="mode-name">${mode}</p>
        </div>
      </article>
    `;
  }).join("");
}

drawButton.addEventListener("click", drawSeries);

// PWA: service worker
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.warn("No se pudo registrar el service worker:", err));
  });
}


// Comparte el resultado actual directamente en WhatsApp.
shareButton.addEventListener("click", () => {
  if (!latestDraw) return;

  const lines = [
    "⚔️ HALO INFINITE · RANKED ARENA",
    "SORTEO DE PARTIDA 4v4 · MEJOR DE 3",
    "",
    `Equipo que crea la partida: ${latestDraw.team}`,
    "",
    ...latestDraw.maps.map((item, index) =>
      `${index + 1}. ${item.name} — ${item.mode}`
    ),
    "",
    "Aplicación creada por wWizardXx",
    "",
    `Sorteo: ${window.location.href.split("#")[0]}`
  ];

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
