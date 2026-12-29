const MAPS = [
  {
    name: "Lattice",
    image: "https://support.halowaypoint.com/hc/article_attachments/39983188379924",
    fallback: "assets/maps/lattice.svg",
    modes: [
      { name: "King of the Hill", key: "king-of-the-hill" },
      { name: "Oddball", key: "oddball" }
    ]
  },
  {
    name: "Solitude",
    image: "https://clan.akamai.steamstatic.com/images/38365036/2e19a2fb4d1d5ad28acec56af1b8d8c08598afd4.png",
    fallback: "assets/maps/solitude.svg",
    modes: [
      { name: "King of the Hill", key: "king-of-the-hill" },
      { name: "Slayer", key: "slayer" }
    ]
  },
  {
    name: "Live Fire",
    image: "https://wiki.halo.fr/images/d/d6/HINF-Live_Fire_map_01.jpg",
    fallback: "assets/maps/livefire.svg",
    modes: [
      { name: "Slayer", key: "slayer" },
      { name: "King of the Hill", key: "king-of-the-hill" },
      { name: "Strongholds", key: "strongholds" },
      { name: "Oddball", key: "oddball" }
    ]
  },
  {
    name: "Empyrean",
    image: "https://support.halowaypoint.com/hc/article_attachments/11375437244564",
    fallback: "assets/maps/empyrean.svg",
    modes: [{ name: "Capture the Flag (3 Captures)", key: "capture-the-flag" }]
  },
  {
    name: "Streets",
    image: "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A560%2Ccw%3A1440%2Cch%3A1440%2Cq%3A80%2Cw%3A1440/9gDpoesQ56cFLKnFMG5UPH.jpg",
    fallback: "assets/maps/streets.svg",
    modes: [
      { name: "Oddball", key: "oddball" },
      { name: "Slayer", key: "slayer" },
      { name: "King of the Hill", key: "king-of-the-hill" },
      { name: "Strongholds", key: "strongholds" }
    ]
  },
  {
    name: "Vacancy",
    image: "https://d1lss44hh2trtw.cloudfront.net/resize?sign=FTYLWEduB7_8EiBo3fZZFKLSI0InyLavWhWIjPkkOvU&type=webp&url=https%3A%2F%2Fshacknews-www.s3.amazonaws.com%2Fassets%2Feditorial%2F2025%2F11%2Fhalo-infinite-vacancy-005.jpg&width=986",
    fallback: "assets/maps/vacancy.svg",
    modes: [
      { name: "Slayer", key: "slayer" },
      { name: "Oddball", key: "oddball" },
      { name: "King of the Hill", key: "king-of-the-hill" }
    ]
  },
  {
    name: "Recharge",
    image: "https://cdn.mos.cms.futurecdn.net/E3h6iC4xHJXf8EASKwdJFP.jpg",
    fallback: "assets/maps/recharge.svg",
    modes: [
      { name: "Slayer", key: "slayer" },
      { name: "Strongholds", key: "strongholds" },
      { name: "King of the Hill", key: "king-of-the-hill" },
      { name: "Oddball", key: "oddball" }
    ]
  },
  {
    name: "Aquarius",
    image: "https://wiki.halo.fr/images/2/2f/HINF-Aquarius_map_01_%28Tyler_Feddeler%29.jpg",
    fallback: "assets/maps/aqua.svg",
    modes: [{ name: "Capture the Flag (5 Captures)", key: "capture-the-flag" }]
  }
];

const drawButton = document.getElementById("drawButton");
const results = document.getElementById("results");
const teamResult = document.getElementById("teamResult");
const shareButton = document.getElementById("shareButton");
const imageButton = document.getElementById("imageButton");
const copyLinkButton = document.getElementById("copyLinkButton");
const historyButton = document.getElementById("historyButton");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");
const saveStatus = document.getElementById("saveStatus");
let latestDraw = null;
let historyVisible = false;

const SUPABASE = window.SUPABASE_CONFIG || {};
const SUPABASE_READY = Boolean(SUPABASE.url && SUPABASE.publishableKey);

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

// Busca cinco mapas distintos y asigna cinco categorías de modo distintas.
// Capture the Flag (3/5 capturas) cuenta como una sola categoría para evitar repetir modo.
function createValidDraw() {
  const orderedMaps = shuffle(MAPS);

  function search(startIndex, selectedMaps, usedModeKeys) {
    if (selectedMaps.length === 5) return selectedMaps;
    if (orderedMaps.length - startIndex < 5 - selectedMaps.length) return null;

    for (let i = startIndex; i < orderedMaps.length; i++) {
      const map = orderedMaps[i];
      const availableModes = shuffle(map.modes.filter(mode => !usedModeKeys.has(mode.key)));

      for (const mode of availableModes) {
        const nextModes = new Set(usedModeKeys);
        nextModes.add(mode.key);
        const result = search(i + 1, [...selectedMaps, { name: map.name, mode: mode.name }], nextModes);
        if (result) return result;
      }
    }
    return null;
  }

  const maps = search(0, [], new Set());
  if (!maps) throw new Error("No se encontró una combinación válida de cinco mapas y cinco modos distintos.");
  return { team: randomItem(["ÁGUILA", "COBRA"]), maps };
}

async function supabaseRequest(path, options = {}) {
  if (!SUPABASE_READY) throw new Error("Falta la configuración de Supabase en config.js.");
  const response = await fetch(`${SUPABASE.url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE.publishableKey,
      Authorization: `Bearer ${SUPABASE.publishableKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  if (!response.ok) throw new Error(body || `Error de Supabase (${response.status}).`);
  return body ? JSON.parse(body) : null;
}

async function saveDraw(draw) {
  const rows = await supabaseRequest("draws?select=id,created_at", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ team: draw.team, maps: draw.maps })
  });
  return rows && rows[0] ? { ...draw, id: rows[0].id, created_at: rows[0].created_at } : draw;
}

function setStatus(message, state = "info") {
  saveStatus.textContent = message;
  saveStatus.dataset.state = state;
}

function renderTeam(team) {
  teamResult.innerHTML = `
    <span class="team-icon" aria-hidden="true">${team === "ÁGUILA" ? "✦" : "⌁"}</span>
    <span class="team-name ${team === "ÁGUILA" ? "aguila" : "cobra"}">${team}</span>
  `;
}

function renderDraw(draw) {
  latestDraw = draw;
  renderTeam(draw.team);
  results.innerHTML = draw.maps.map((item, index) => {
    const map = MAPS.find(entry => entry.name === item.name);
    const fallback = map ? map.fallback : "assets/maps/lattice.svg";
    const image = map ? map.image : fallback;
    return `
      <article class="map-card" style="animation-delay:${index * 65}ms">
        <div class="map-visual">
          <img src="${image}" alt="Halo Infinite map ${item.name}" loading="${index > 2 ? "lazy" : "eager"}" onerror="this.onerror=null;this.src='${fallback}'">
          <span class="map-number">OPTION 0${index + 1}</span>
        </div>
        <div class="map-info">
          <h3 class="map-name">${item.name}</h3>
          <div class="mode-label">GAME MODE</div>
          <p class="mode-name">${item.mode}</p>
        </div>
      </article>
    `;
  }).join("");
  shareButton.hidden = !draw.id;
  imageButton.hidden = false;
  copyLinkButton.hidden = !draw.id;
}

function getDrawUrl(draw = latestDraw) {
  if (!draw || !draw.id) return window.location.href.split("?")[0].split("#")[0];
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("draw", draw.id);
  return url.toString();
}

async function drawSeries() {
  drawButton.disabled = true;
  setStatus("Generating draw…", "info");
  try {
    const draw = createValidDraw();
    renderDraw(draw);
    setStatus("Saving draw to shared history…", "info");
    const saved = await saveDraw(draw);
    renderDraw(saved);
    if (saved.id) {
      const url = getDrawUrl(saved);
      history.replaceState({}, "", url);
      setStatus("Draw saved. It is now available in the shared history.", "success");
      loadHistory();
    } else {
      setStatus("Draw created, but Supabase did not return an ID.", "warning");
    }
  } catch (error) {
    console.error(error);
    setStatus(`The draw was created locally but could not be saved: ${error.message}`, "error");
    if (latestDraw) {
      shareButton.hidden = true;
      copyLinkButton.hidden = true;
    }
  } finally {
    drawButton.disabled = false;
  }
}

drawButton.addEventListener("click", drawSeries);

shareButton.addEventListener("click", () => {
  if (!latestDraw || !latestDraw.id) return;
  const link = getDrawUrl(latestDraw);
  const lines = [
    "⚔️ HALO INFINITE · RANKED ARENA",
    "MATCH RANDOMIZER · 4v4 · BEST OF 3",
    "",
    `Equipo que crea la partida: ${latestDraw.team}`,
    "",
    ...latestDraw.maps.map((item, index) => `${index + 1}. ${item.name} — ${item.mode}`),
    "",
    "Enlace de este sorteo específico:",
    link,
    "Creado por wWizardXx"
  ];
  window.open(`https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
});

copyLinkButton.addEventListener("click", async () => {
  if (!latestDraw || !latestDraw.id) return;
  try {
    await navigator.clipboard.writeText(getDrawUrl(latestDraw));
    setStatus("Enlace de este sorteo copiado.", "success");
  } catch (error) {
    setStatus("Could not copy automatically. Use the address bar to copy the link.", "warning");
  }
});

function loadCanvasImage(url, fallbackUrl) {
  return new Promise(resolve => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => {
      if (fallbackUrl && url !== fallbackUrl) {
        const fallback = new Image();
        fallback.onload = () => resolve(fallback);
        fallback.onerror = () => resolve(null);
        fallback.src = fallbackUrl;
      } else resolve(null);
    };
    image.src = url;
  });
}

function drawCoverImage(ctx, image, x, y, width, height) {
  if (!image) {
    ctx.fillStyle = "#20394c";
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = "#9beaff";
    ctx.font = "bold 18px Arial";
    ctx.fillText("HALO INFINITE", x + 12, y + height / 2);
    return;
  }
  const scale = Math.max(width / image.width, height / image.height);
  const sw = width / scale;
  const sh = height / scale;
  const sx = (image.width - sw) / 2;
  const sy = (image.height - sh) / 2;
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height);
}

async function createResultImage() {
  if (!latestDraw) return;
  const link = getDrawUrl(latestDraw);
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1900;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 1200, 1900);
  gradient.addColorStop(0, "#17354b");
  gradient.addColorStop(0.55, "#0b1723");
  gradient.addColorStop(1, "#080e16");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(126,190,220,.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 1116, 1816);

  ctx.fillStyle = "#39b9e8";
  ctx.font = "bold 30px Arial";
  ctx.fillText("HALO INFINITE", 82, 112);
  ctx.fillStyle = "#f2f7fa";
  ctx.font = "bold 58px Arial";
  ctx.fillText("RANKED ARENA", 82, 190);
  ctx.fillStyle = "#9beaff";
  ctx.font = "bold 30px Arial";
  ctx.fillText("MATCH RANDOMIZER  ·  4v4  ·  BO3", 82, 245);
  ctx.fillStyle = latestDraw.team === "ÁGUILA" ? "#8ee5ff" : "#ffbd77";
  ctx.font = "bold 42px Arial";
  ctx.fillText(`EQUIPO: ${latestDraw.team}`, 82, 325);

  const loadedMaps = await Promise.all(latestDraw.maps.map(item => {
    const map = MAPS.find(entry => entry.name === item.name);
    return loadCanvasImage(map ? map.image : "", map ? map.fallback : "assets/maps/lattice.svg");
  }));

  latestDraw.maps.forEach((item, index) => {
    const y = 375 + index * 218;
    ctx.fillStyle = "rgba(20,38,54,.94)";
    ctx.fillRect(78, y, 1044, 190);
    ctx.strokeStyle = "rgba(126,190,220,.28)";
    ctx.strokeRect(78, y, 1044, 190);
    ctx.save();
    ctx.beginPath();
    ctx.rect(92, y + 13, 270, 164);
    ctx.clip();
    drawCoverImage(ctx, loadedMaps[index], 92, y + 13, 270, 164);
    ctx.restore();
    ctx.fillStyle = "#9beaff";
    ctx.font = "bold 24px Arial";
    ctx.fillText(`OPCIÓN 0${index + 1}`, 395, y + 52);
    ctx.fillStyle = "#f2f7fa";
    ctx.font = "bold 40px Arial";
    ctx.fillText(item.name, 395, y + 105);
    ctx.fillStyle = "#c4d5df";
    ctx.font = "28px Arial";
    ctx.fillText(item.mode, 395, y + 151);
  });

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&format=png&data=${encodeURIComponent(link)}`;
  const qr = await loadCanvasImage(qrUrl, null);
  const footerY = 1510;
  ctx.fillStyle = "#f2f7fa";
  ctx.font = "bold 29px Arial";
  ctx.fillText("ENLACE DE ESTE SORTEO", 82, footerY);
  ctx.fillStyle = "#9beaff";
  ctx.font = "20px Arial";
  const displayLink = link.length > 76 ? `${link.slice(0, 73)}...` : link;
  ctx.fillText(displayLink, 82, footerY + 43);
  ctx.fillStyle = "#c4d5df";
  ctx.font = "22px Arial";
  ctx.fillText("Escanea el código QR para abrir este resultado", 82, footerY + 91);
  if (qr) drawCoverImage(ctx, qr, 850, footerY - 8, 240, 240);
  else {
    ctx.fillStyle = "#20394c";
    ctx.fillRect(850, footerY - 8, 240, 240);
    ctx.fillStyle = "#f2f7fa";
    ctx.font = "20px Arial";
    ctx.fillText("QR no disponible", 870, footerY + 115);
  }
  ctx.fillStyle = "#91a6b5";
  ctx.font = "24px Arial";
  ctx.fillText("Creado por wWizardXx  ·  Halo Infinite Ranked Arena", 82, 1810);

  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("No se pudo crear la imagen.");
  const file = new File([blob], "halo-ranked-draw.png", { type: "image/png" });
  const shareText = `Este es el enlace de este sorteo específico de Halo Infinite Ranked Arena:\n${link}`;
  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    await navigator.share({ title: "Sorteo específico · Halo Infinite Ranked Arena", text: shareText, files: [file] });
    setStatus("Imagen y enlace preparados para compartir.", "success");
  } else {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "halo-ranked-draw.png";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("Imagen descargada. Adjuntala en WhatsApp; el enlace del sorteo ya está preparado.", "success");
  }
}

imageButton.addEventListener("click", () => {
  createResultImage().catch(error => setStatus(error.message, "error"));
});

function formatDate(value) {
  if (!value) return "Date unavailable";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

async function loadHistory() {
  if (!SUPABASE_READY) return;
  try {
    const rows = await supabaseRequest("draws?select=id,team,maps,created_at&order=created_at.desc&limit=500");
    renderHistory(rows || []);
  } catch (error) {
    console.error("Could not load shared history:", error);
    historyList.innerHTML = '<p class="history-empty">Shared history is temporarily unavailable.</p>';
  }
}

function renderHistory(rows) {
  if (!rows.length) {
    historyList.innerHTML = '<p class="history-empty">No draws have been saved yet.</p>';
    return;
  }
  historyList.innerHTML = rows.map(draw => `
    <a class="history-item" href="?draw=${encodeURIComponent(draw.id)}">
      <span class="history-team">${draw.team}</span>
      <span class="history-summary">${(draw.maps || []).map(item => `${item.name} · ${item.mode}`).join(" / ")}</span>
      <span class="history-date">${formatDate(draw.created_at)}</span>
    </a>
  `).join("");
}

historyButton.addEventListener("click", () => {
  historyVisible = !historyVisible;
  historyPanel.hidden = !historyVisible;
  historyButton.setAttribute("aria-expanded", String(historyVisible));
  if (historyVisible) loadHistory();
});

async function loadSharedDraw() {
  const id = new URLSearchParams(window.location.search).get("draw");
  if (!id) return;
  try {
    setStatus("Loading shared draw…", "info");
    const rows = await supabaseRequest(`draws?select=id,team,maps,created_at&id=eq.${encodeURIComponent(id)}&limit=1`);
    if (!rows || !rows.length) {
      setStatus("This draw is no longer available. The shared history keeps the latest 500 draws.", "warning");
      return;
    }
    renderDraw(rows[0]);
    setStatus(`Shared draw loaded · ${formatDate(rows[0].created_at)}`, "success");
  } catch (error) {
    setStatus(`Could not load this draw: ${error.message}`, "error");
  }
}

// PWA: service worker. Supabase requests are deliberately excluded from its cache.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.warn("Service worker registration failed:", err));
  });
}

if (SUPABASE_READY) {
  loadSharedDraw();
  loadHistory();
} else {
  setStatus("Supabase is not configured. Check config.js.", "error");
}
