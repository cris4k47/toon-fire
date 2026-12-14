export const CHARACTERS = [
  { id: "bodoque", name: "J.C. Bodoque", emoji: "🐰", role: "31 Minutos", tag: "Conejo periodista de Nota Verde", perk: "🌿 +5% Velocidad y +1 Botiquín", speedMult: 1.05, medkitBonus: 1, bodyColor: "#374151", headColor: "#dc2626", accentColor: "#ef4444", legsColor: "#1f2937" },
  { id: "guaripolo", name: "Guaripolo", emoji: "🧡", role: "31 Minutos", tag: "El personaje favorito de los niños", perk: "🔥 +12% Daño con todas las armas", speedMult: 1.01, dmgMult: 1.12, bodyColor: "#ea580c", headColor: "#fb923c", accentColor: "#2563eb", legsColor: "#c2410c" },
  { id: "antonia", name: "Tinquerbel", emoji: "🧚", role: "Especial", tag: "Hada mágica con alas brillantes", perk: "✨ Salto mágico y +8% Velocidad", speedMult: 1.08, jumpMult: 1.30, bodyColor: "#65a30d", headColor: "#fde047", accentColor: "#a3e635", legsColor: "#4d7c0f" },
  { id: "huachimingo", name: "Huachimingo", emoji: "🐾", role: "31 Minutos", tag: "El último de su especie", perk: "🛡 Empieza con +30 de Escudo", speedMult: 1.02, armorBonus: 30, bodyColor: "#78716c", headColor: "#a8a29e", accentColor: "#44403c", legsColor: "#57534e" },
  { id: "cerdoclima", name: "Cerdo Clima", emoji: "⛅", role: "31 Minutos", tag: "Cerdito tejido del informe del tiempo", perk: "⛅ 50% menos daño en la Tormenta", speedMult: 1.0, stormResist: 0.5, bodyColor: "#334e68", headColor: "#e8e2d5", accentColor: "#f472b6", legsColor: "#1e293b" },
  { id: "angelina", name: "Ballerina Capuchina", emoji: "☕", role: "Meme", tag: "Bailarina capuchina viral", perk: "🩰 Salto alto y +7% Velocidad", speedMult: 1.07, jumpMult: 1.25, bodyColor: "#e09f7d", headColor: "#f3d9b1", accentColor: "#c27c53", legsColor: "#d48c6a" },
  { id: "tungtung", name: "Tuc Tuc Sahur", emoji: "🪵", role: "Meme", tag: "Tuc Tuc Sahur (Madera dura)", perk: "🪵 +25 de Vida máxima", speedMult: 0.98, hpBonus: 25, bodyColor: "#92400e", headColor: "#b45309", accentColor: "#78350f", legsColor: "#713f12" },
  { id: "porky", name: "Peppa", emoji: "🐷", role: "Animado", tag: "La cerdita más famosa", perk: "⚡ Corre +6% más rápido", speedMult: 1.06, bodyColor: "#e11d48", headColor: "#fbcfe8", accentColor: "#f472b6", legsColor: "#1f2937" },
  { id: "bluey", name: "Bluey", emoji: "🐶", role: "Animado", tag: "Perrita azul llena de energía", perk: "🛡 Empieza con +20 Escudo", speedMult: 1.02, armorBonus: 20, bodyColor: "#3b82f6", headColor: "#60a5fa", accentColor: "#bfdbfe", legsColor: "#1d4ed8" },
  { id: "bingo", name: "Bingo", emoji: "🦊", role: "Animado", tag: "Cachorrita naranja valiente", perk: "🔄 Recarga 15% más rápido", speedMult: 1.04, reloadMult: 0.85, bodyColor: "#f97316", headColor: "#fdba74", accentColor: "#fef3c7", legsColor: "#c2410c" },
  { id: "cheems", name: "Cheems", emoji: "🐕", role: "Meme", tag: "Shiba táctico legendario", perk: "❤️ +15 de Vida máxima", speedMult: 1.0, hpBonus: 15, bodyColor: "#d97706", headColor: "#fcd34d", accentColor: "#dc2626", legsColor: "#92400e" },
  { id: "pepe", name: "Pepe el Sapo", emoji: "🐸", role: "Meme", tag: "El sapo más clásico de los memes", perk: "🎯 +18% de Precisión", speedMult: 1.01, spreadMult: 0.82, bodyColor: "#15803d", headColor: "#4ade80", accentColor: "#1d4ed8", legsColor: "#166534" },
  { id: "capy", name: "Capibara", emoji: "🍊", role: "Meme", tag: "Capibara chill con corazón", perk: "🩹 Empieza con +1 Botiquín", speedMult: 0.99, medkitBonus: 1, bodyColor: "#c27849", headColor: "#e09f74", accentColor: "#f472b6", legsColor: "#78350f" },
  { id: "pikachu", name: "Pikachu", emoji: "⚡", role: "Pokémon", tag: "Ratón eléctrico con gorro invernal", perk: "⚡ +8% Velocidad y recarga rápida", speedMult: 1.08, reloadMult: 0.90, bodyColor: "#facc15", headColor: "#fde047", accentColor: "#ef4444", legsColor: "#ca8a04" },
  { id: "togepi", name: "Togepi", emoji: "🥚", role: "Pokémon", tag: "Huevito tejido lleno de buena suerte", perk: "🥚 +20 Escudo y +1 Botiquín", speedMult: 1.02, armorBonus: 20, medkitBonus: 1, bodyColor: "#fef3c7", headColor: "#fde68a", accentColor: "#ef4444", legsColor: "#d97706" }
];

export const STARTER_WEAPON_IDS = ["MP5", "AK47", "M16", "UZI", "AR15", "SCAR", "P90", "AUG"];

export const WEAPONS = {
  MP5:  { id: "MP5",  name: "MP5",     roleEs: "Subfusil 9mm",  descEs: "Ágil y preciso (+10% movilidad)",              damage: 20,   headMult: 1.9,  fireRate: 0.088, magSize: 30, reloadTime: 1.45, spread: 0.030, adsSpread: 0.012, pellets: 1, range: 95,  zoom: 1.50, sniper: false, pitch: 1.35, moveMult: 1.10, dmgBonusPct: 0,   movePct: 10,  sprite: "./assets/weapon_mp5.png",  lenScale: 0.84, gripX: 0.36, gripY: 0.48, muzzleY: 0.25 },
  AK47: { id: "AK47", name: "AK-47",   roleEs: "Rifle 7.62mm",  descEs: "Pegada brutal (+20% daño, -5% movilidad)",     damage: 24,   headMult: 2.05, fireRate: 0.135, magSize: 30, reloadTime: 1.75, spread: 0.032, adsSpread: 0.011, pellets: 1, range: 145, zoom: 1.65, sniper: false, pitch: 0.78, moveMult: 0.95, dmgBonusPct: 20,  movePct: -5,  sprite: "./assets/weapon_ak47.png", lenScale: 1.12, gripX: 0.32, gripY: 0.46, muzzleY: 0.24 },
  M16:  { id: "M16",  name: "M16",     roleEs: "Rifle Largo",   descEs: "Máximo daño (+22% daño, -7% movilidad)",       damage: 24.4, headMult: 2.1,  fireRate: 0.128, magSize: 30, reloadTime: 1.70, spread: 0.022, adsSpread: 0.007, pellets: 1, range: 160, zoom: 1.75, sniper: false, pitch: 1.05, moveMult: 0.93, dmgBonusPct: 22,  movePct: -7,  sprite: "./assets/weapon_m16.png",  lenScale: 1.20, gripX: 0.36, gripY: 0.52, muzzleY: 0.36 },
  UZI:  { id: "UZI",  name: "UZI",     roleEs: "Micro SMG",     descEs: "Ultraligera (+12% movilidad, -5% daño)",       damage: 19,   headMult: 1.8,  fireRate: 0.072, magSize: 32, reloadTime: 1.30, spread: 0.044, adsSpread: 0.022, pellets: 1, range: 75,  zoom: 1.35, sniper: false, pitch: 1.65, moveMult: 1.12, dmgBonusPct: -5,  movePct: 12,  sprite: "./assets/weapon_uzi.png",  lenScale: 0.64, gripX: 0.40, gripY: 0.54, muzzleY: 0.28 },
  AR15: { id: "AR15", name: "AR-15",   roleEs: "Carabina",      descEs: "Equilibrada con mira (+5% daño)",              damage: 21,   headMult: 2.0,  fireRate: 0.118, magSize: 30, reloadTime: 1.55, spread: 0.021, adsSpread: 0.006, pellets: 1, range: 155, zoom: 2.10, sniper: false, pitch: 1.08, moveMult: 1.00, dmgBonusPct: 5,   movePct: 0,   sprite: "./assets/weapon_ar15.png", lenScale: 1.06, gripX: 0.35, gripY: 0.56, muzzleY: 0.40 },
  SCAR: { id: "SCAR", name: "FN SCAR", roleEs: "Rifle Táctico", descEs: "Potente 7.62 NATO (+10% daño, -5% movilidad)", damage: 22,   headMult: 2.05, fireRate: 0.125, magSize: 25, reloadTime: 1.70, spread: 0.024, adsSpread: 0.008, pellets: 1, range: 155, zoom: 1.75, sniper: false, pitch: 0.84, moveMult: 0.95, dmgBonusPct: 10,  movePct: -5,  sprite: "./assets/weapon_scar.png", lenScale: 1.14, gripX: 0.36, gripY: 0.50, muzzleY: 0.35 },
  P90:  { id: "P90",  name: "P90",     roleEs: "PDW 50 Balas",  descEs: "Gran cargador (+10% daño, -5% movilidad)",     damage: 22,   headMult: 1.9,  fireRate: 0.082, magSize: 50, reloadTime: 1.85, spread: 0.034, adsSpread: 0.015, pellets: 1, range: 105, zoom: 1.55, sniper: false, pitch: 1.48, moveMult: 0.95, dmgBonusPct: 10,  movePct: -5,  sprite: "./assets/weapon_p90.png",  lenScale: 0.78, gripX: 0.48, gripY: 0.54, muzzleY: 0.46 },
  AUG:  { id: "AUG",  name: "AUG",     roleEs: "Bullpup",       descEs: "Súper veloz (+15% movilidad, -7% daño)",       damage: 18.6, headMult: 1.95, fireRate: 0.095, magSize: 30, reloadTime: 1.50, spread: 0.023, adsSpread: 0.007, pellets: 1, range: 145, zoom: 2.00, sniper: false, pitch: 1.18, moveMult: 1.15, dmgBonusPct: -7,  movePct: 15,  sprite: "./assets/weapon_aug.png",  lenScale: 0.98, gripX: 0.42, gripY: 0.52, muzzleY: 0.44 },
  M4A1: { id: "M4A1", name: "M4A1",    roleEs: "Rifle",         descEs: "Equilibrado a media distancia",                damage: 21,   headMult: 2.0,  fireRate: 0.125, magSize: 30, reloadTime: 1.65, spread: 0.024, adsSpread: 0.008, pellets: 1, range: 135, zoom: 1.65, sniper: false, pitch: 1.0,  moveMult: 1.0 },
  MP40: { id: "MP40", name: "MP40",    roleEs: "Subfusil",      descEs: "Disparo súper rápido de cerca",                damage: 14,   headMult: 1.85, fireRate: 0.078, magSize: 28, reloadTime: 1.4,  spread: 0.042, adsSpread: 0.02,  pellets: 1, range: 80,  zoom: 1.45, sniper: false, pitch: 1.45, moveMult: 1.06 },
  M1887:{ id: "M1887",name: "M1887",   roleEs: "Escopeta",      descEs: "Gran daño de cerca (7 perdigones)",            damage: 14,   headMult: 1.6,  fireRate: 0.58,  magSize: 2,  reloadTime: 1.7,  spread: 0.095, adsSpread: 0.065, pellets: 7, range: 48,  zoom: 1.3,  sniper: false, pitch: 0.55, moveMult: 1.0 },
  AWM:  { id: "AWM",  name: "AWM",     roleEs: "Sniper",        descEs: "Francotirador letal (usa MIRA x4)",            damage: 78,   headMult: 2.2,  fireRate: 1.15,  magSize: 5,  reloadTime: 2.2,  spread: 0.045, adsSpread: 0.002, pellets: 1, range: 200, zoom: 3.9,  sniper: true,  pitch: 0.42, moveMult: 0.92 }
};

// Preload transparent PNG sprites for the 8 realistic weapons
export const WEAPON_SPRITES = {};
STARTER_WEAPON_IDS.forEach((wid) => {
  const wDef = WEAPONS[wid];
  if (!wDef || !wDef.sprite) return;
  const img = new Image();
  const entry = { ready: false, img };
  img.onload = () => { entry.ready = true; };
  img.src = wDef.sprite;
  WEAPON_SPRITES[wid] = entry;
});

function roundRect(g, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function shadeHex(hex, factor) {
  if (!hex || hex[0] !== "#") return hex;
  const num = parseInt(hex.slice(1), 16);
  return `rgb(${Math.min(255, Math.round(((num >> 16) & 255) * factor))},${Math.min(255, Math.round(((num >> 8) & 255) * factor))},${Math.min(255, Math.round((num & 255) * factor))})`;
}

function makeWhiteOutline(img) {
  const pad = 8;
  const c = document.createElement("canvas");
  c.width = img.width + pad * 2;
  c.height = img.height + pad * 2;
  const g = c.getContext("2d");
  const sil = document.createElement("canvas");
  sil.width = img.width; sil.height = img.height;
  const sg = sil.getContext("2d");
  sg.drawImage(img, 0, 0);
  sg.globalCompositeOperation = "source-in";
  sg.fillStyle = "#ffffff";
  sg.fillRect(0, 0, img.width, img.height);
  const r = 4.5;
  for (let a = 0; a < 16; a++) {
    const ang = (a / 16) * Math.PI * 2;
    g.drawImage(sil, pad + Math.cos(ang) * r, pad + Math.sin(ang) * r);
  }
  g.drawImage(sil, pad, pad);
  return { canvas: c, pad };
}

function loadRigAssets(rig, srcs) {
  const keys = Object.keys(srcs);
  let loaded = 0;
  keys.forEach((k) => {
    const img = new Image();
    img.onload = () => {
      rig[k] = img;
      rig[k + "W"] = makeWhiteOutline(img);
      loaded++;
      if (loaded === keys.length) rig.ready = true;
    };
    img.src = srcs[k];
  });
}

// Custom Rigged Juan Carlos Bodoque (Body + Animated Legs)
export const BODOQUE_RIG = {
  ready: false, w: 123, h: 320,
  hipL: { x: 0.349, y: 0.670 }, hipR: { x: 0.557, y: 0.660 },
  bodyPivot: { x: 0.46, y: 0.62 }, heightMult: 1.38, oxMult: 0.46, gunX: 0.06, gunY: 0.41,
  body: null, legL: null, legR: null, bodyW: null, legLW: null, legRW: null
};
loadRigAssets(BODOQUE_RIG, {
  body: "./assets/bodoque_body.png",
  legL: "./assets/bodoque_leg_l.png",
  legR: "./assets/bodoque_leg_r.png"
});

// Custom Rigged Guaripolo (Body + Animated Legs)
export const GUARIPOLO_RIG = {
  ready: false, w: 211, h: 320,
  hipL: { x: 0.341, y: 0.663 }, hipR: { x: 0.545, y: 0.663 },
  bodyPivot: { x: 0.45, y: 0.60 }, heightMult: 1.40, oxMult: 0.46, gunX: 0.04, gunY: 0.42,
  body: null, legL: null, legR: null, bodyW: null, legLW: null, legRW: null
};
loadRigAssets(GUARIPOLO_RIG, {
  body: "./assets/guaripolo_body.png",
  legL: "./assets/guaripolo_leg_l.png",
  legR: "./assets/guaripolo_leg_r.png"
});

// Custom Fairy Sprite: Tinquerbel (Hovering Magical Fairy Sticker)
export const ANTONIA_RIG = {
  ready: false, w: 241, h: 320,
  full: null, fullW: null
};
loadRigAssets(ANTONIA_RIG, {
  full: "./assets/antonia.png"
});

// Unified Single-Image Custom Vinyl Sticker Sprites
const CUSTOM_SPRITE_DEFS = {
  huachimingo:{ src: "./assets/huachimingo.png", w: 181, h: 300, heightMult: 1.42, gunX: 0.06, gunY: 0.44 },
  cerdoclima: { src: "./assets/cerdoclima.png",  w: 243, h: 280, heightMult: 1.28, gunX: 0.06, gunY: 0.34 },
  porky:      { src: "./assets/peppa.png",       w: 218, h: 300, heightMult: 1.32, gunX: 0.06, gunY: 0.36 },
  tungtung:   { src: "./assets/tungtung.png",    w: 145, h: 300, heightMult: 1.42, gunX: 0.06, gunY: 0.44 },
  angelina:   { src: "./assets/ballerina.png",   w: 255, h: 300, heightMult: 1.34, gunX: 0.06, gunY: 0.38 },
  cheems:     { src: "./assets/cheems.png",      w: 224, h: 300, heightMult: 1.30, gunX: 0.05, gunY: 0.38 },
  pepe:       { src: "./assets/pepe.png",        w: 188, h: 300, heightMult: 1.38, gunX: 0.05, gunY: 0.42 },
  capy:       { src: "./assets/capibara.png",    w: 245, h: 300, heightMult: 1.24, gunX: 0.06, gunY: 0.36 },
  bingo:      { src: "./assets/bingo.png",       w: 225, h: 300, heightMult: 1.32, gunX: 0.06, gunY: 0.38 },
  bluey:      { src: "./assets/bluey.png",       w: 202, h: 300, heightMult: 1.34, gunX: 0.06, gunY: 0.38 },
  pikachu:    { src: "./assets/pikachu.png",     w: 231, h: 300, heightMult: 1.24, gunX: 0.06, gunY: 0.34 },
  togepi:     { src: "./assets/togepi.png",      w: 312, h: 300, heightMult: 1.12, gunX: 0.06, gunY: 0.32 }
};
export const CUSTOM_SPRITES = {};
Object.keys(CUSTOM_SPRITE_DEFS).forEach((id) => {
  const def = CUSTOM_SPRITE_DEFS[id];
  const rig = { ready: false, w: def.w, h: def.h, heightMult: def.heightMult, gunX: def.gunX, gunY: def.gunY, full: null, fullW: null };
  CUSTOM_SPRITES[id] = rig;
  loadRigAssets(rig, { full: def.src });
});

// Custom Patchwork Parachute Sprite
const PARACHUTE_ASSET = { ready: false, w: 237, h: 340, img: null };
(function loadParachute() {
  const img = new Image();
  img.onload = () => { PARACHUTE_ASSET.img = img; PARACHUTE_ASSET.ready = true; };
  img.src = "./assets/parachute.png";
})();

export function drawRealisticWeapon(g, weapon, x, y, u, muzzleFlash = 0) {
  if (!weapon) return;
  g.save();
  g.translate(x, y);

  // Render real proportional weapon PNG if available
  const spr = WEAPON_SPRITES[weapon.id];
  if (spr && spr.ready && spr.img && spr.img.naturalWidth > 0) {
    const drawW = u * 9.8 * (weapon.lenScale || 1.0);
    const drawH = drawW * (spr.img.naturalHeight / spr.img.naturalWidth);
    const gx = weapon.gripX ?? 0.36;
    const gy = weapon.gripY ?? 0.50;
    const ox = -drawW * gx;
    const oy = -drawH * gy;
    g.save();
    g.shadowColor = "rgba(0, 0, 0, 0.45)";
    g.shadowBlur = Math.max(1.5, u * 0.45);
    g.shadowOffsetY = Math.max(1, u * 0.18);
    g.drawImage(spr.img, ox, oy, drawW, drawH);
    g.restore();

    if (muzzleFlash > 0) {
      const muzzleX = ox + drawW * 1.01;
      const muzzleY = oy + drawH * (weapon.muzzleY ?? 0.32);
      g.fillStyle = "rgba(254, 240, 138, 0.95)";
      g.beginPath(); g.moveTo(muzzleX, muzzleY - u * 0.95); g.lineTo(muzzleX + u * 2.4, muzzleY); g.lineTo(muzzleX, muzzleY + u * 0.95); g.lineTo(muzzleX - u * 0.3, muzzleY); g.closePath(); g.fill();
      g.fillStyle = "#f97316"; g.beginPath(); g.arc(muzzleX + u * 0.32, muzzleY, u * 0.56, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    return;
  }

  g.lineJoin = "round"; g.lineCap = "round";
  const lw = Math.max(1, u * 0.12);
  g.lineWidth = lw; g.strokeStyle = "#090d16";

  let muzzleX = u * 6.5, muzzleY = -u * 0.45;
  if (weapon.id === "M4A1") {
    g.fillStyle = "#1e293b";
    g.beginPath(); g.moveTo(-u * 2.4, -u * 0.7); g.lineTo(-u * 0.5, -u * 0.55); g.lineTo(-u * 0.5, u * 0.25); g.lineTo(-u * 2.3, u * 0.85); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#334155";
    g.beginPath(); g.moveTo(u * 1.4, u * 0.25); g.lineTo(u * 2.25, u * 0.25); g.lineTo(u * 2.6, u * 2.1); g.lineTo(u * 1.8, u * 2.2); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#111827";
    g.beginPath(); g.moveTo(-u * 0.1, u * 0.2); g.lineTo(u * 0.55, u * 0.2); g.lineTo(u * 0.1, u * 1.6); g.lineTo(-u * 0.55, u * 1.5); g.closePath(); g.fill(); g.stroke();
    const grad = g.createLinearGradient(0, -u, 0, u * 0.5);
    grad.addColorStop(0, "#475569"); grad.addColorStop(0.5, "#1f2937"); grad.addColorStop(1, "#0f172a");
    g.fillStyle = grad; roundRect(g, -u * 0.6, -u * 0.8, u * 3.4, u * 1.15, u * 0.18); g.fill(); g.stroke();
    g.fillStyle = "#0f172a"; roundRect(g, u * 0.1, -u * 1.38, u * 1.7, u * 0.58, u * 0.12); g.fill(); g.stroke();
    g.fillStyle = "#38bdf8"; g.fillRect(u * 1.55, -u * 1.25, u * 0.16, u * 0.3);
    g.fillStyle = "#1e293b"; roundRect(g, u * 2.7, -u * 0.72, u * 2.3, u * 0.88, u * 0.16); g.fill(); g.stroke();
    g.fillStyle = "#64748b"; for (let i = 0; i < 4; i++) g.fillRect(u * (3.0 + i * 0.45), -u * 0.42, u * 0.22, u * 0.22);
    g.fillStyle = "#334155"; g.fillRect(u * 5.0, -u * 0.5, u * 1.85, u * 0.34); g.strokeRect(u * 5.0, -u * 0.5, u * 1.85, u * 0.34);
    g.fillStyle = "#0f172a"; g.beginPath(); g.moveTo(u * 5.1, -u * 0.5); g.lineTo(u * 5.4, -u * 1.15); g.lineTo(u * 5.65, -u * 0.5); g.closePath(); g.fill();
    g.fillRect(u * 6.75, -u * 0.58, u * 0.45, u * 0.5);
    muzzleX = u * 7.25; muzzleY = -u * 0.33;
  } else if (weapon.id === "MP40") {
    g.strokeStyle = "#475569"; g.lineWidth = Math.max(1.5, u * 0.22);
    g.beginPath(); g.moveTo(-u * 0.4, -u * 0.25); g.lineTo(-u * 2.1, -u * 0.25); g.lineTo(-u * 2.1, u * 0.55); g.stroke();
    g.strokeStyle = "#090d16"; g.lineWidth = lw;
    g.fillStyle = "#1e293b"; roundRect(g, u * 2.0, u * 0.15, u * 0.62, u * 2.5, u * 0.08); g.fill(); g.stroke();
    g.fillStyle = "#451a03"; g.beginPath(); g.moveTo(-u * 0.1, u * 0.15); g.lineTo(u * 0.5, u * 0.15); g.lineTo(u * 0.05, u * 1.45); g.lineTo(-u * 0.5, u * 1.35); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#78350f"; roundRect(g, -u * 0.3, -u * 0.2, u * 2.7, u * 0.55, u * 0.1); g.fill(); g.stroke();
    g.fillStyle = "#334155"; roundRect(g, -u * 0.5, -u * 0.72, u * 3.8, u * 0.62, u * 0.2); g.fill(); g.stroke();
    g.fillStyle = "#1e293b"; g.fillRect(u * 3.3, -u * 0.55, u * 2.1, u * 0.32); g.strokeRect(u * 3.3, -u * 0.55, u * 2.1, u * 0.32);
    g.fillRect(u * 5.05, -u * 0.9, u * 0.28, u * 0.38);
    muzzleX = u * 5.5; muzzleY = -u * 0.38;
  } else if (weapon.id === "M1887") {
    g.fillStyle = "#92400e"; g.beginPath(); g.moveTo(-u * 2.6, u * 0.85); g.lineTo(-u * 0.3, -u * 0.35); g.lineTo(-u * 0.1, u * 0.45); g.lineTo(-u * 2.3, u * 1.35); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = "#cbd5e1"; g.lineWidth = Math.max(1.4, u * 0.18); g.beginPath(); g.ellipse(u * 0.3, u * 0.65, u * 0.65, u * 0.36, -0.15, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#090d16"; g.lineWidth = lw;
    g.fillStyle = "#475569"; roundRect(g, -u * 0.3, -u * 0.65, u * 2.2, u * 1.0, u * 0.16); g.fill(); g.stroke();
    g.fillStyle = "#b45309"; roundRect(g, u * 1.9, -u * 0.18, u * 2.4, u * 0.58, u * 0.14); g.fill(); g.stroke();
    g.fillStyle = "#64748b"; g.fillRect(u * 1.85, -u * 0.6, u * 4.7, u * 0.36); g.strokeRect(u * 1.85, -u * 0.6, u * 4.7, u * 0.36);
    g.fillStyle = "#334155"; g.fillRect(u * 4.2, -u * 0.24, u * 2.1, u * 0.26);
    muzzleX = u * 6.65; muzzleY = -u * 0.42;
  } else {
    g.fillStyle = "#3f6212";
    g.beginPath(); g.moveTo(-u * 2.9, -u * 0.55); g.lineTo(u * 4.2, -u * 0.55); g.lineTo(u * 4.2, u * 0.25); g.lineTo(u * 0.5, u * 0.35);
    g.lineTo(u * 0.1, u * 1.25); g.lineTo(-u * 0.6, u * 1.25); g.lineTo(-u * 0.8, u * 0.45); g.lineTo(-u * 2.8, u * 0.9); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#1e293b"; g.fillRect(u * 1.1, u * 0.25, u * 1.0, u * 0.9); g.strokeRect(u * 1.1, u * 0.25, u * 1.0, u * 0.9);
    g.fillStyle = "#0f172a"; g.fillRect(u * 0.4, -u * 0.95, u * 0.25, u * 0.45); g.fillRect(u * 2.0, -u * 0.95, u * 0.25, u * 0.45);
    roundRect(g, -u * 0.3, -u * 1.48, u * 3.3, u * 0.62, u * 0.16); g.fill(); g.stroke();
    g.fillStyle = "#38bdf8"; g.fillRect(u * 2.85, -u * 1.4, u * 0.2, u * 0.45);
    g.strokeStyle = "#1e293b"; g.lineWidth = Math.max(1.2, u * 0.16); g.beginPath(); g.moveTo(u * 3.9, u * 0.2); g.lineTo(u * 4.5, u * 1.35); g.stroke();
    g.strokeStyle = "#090d16"; g.lineWidth = lw;
    g.fillStyle = "#1f2937"; g.fillRect(u * 4.2, -u * 0.52, u * 3.7, u * 0.32); g.strokeRect(u * 4.2, -u * 0.52, u * 3.7, u * 0.32);
    g.fillStyle = "#0f172a"; g.fillRect(u * 7.8, -u * 0.64, u * 0.68, u * 0.56);
    muzzleX = u * 8.55; muzzleY = -u * 0.36;
  }

  if (muzzleFlash > 0) {
    g.fillStyle = "rgba(254, 240, 138, 0.94)";
    g.beginPath(); g.moveTo(muzzleX, muzzleY - u * 0.9); g.lineTo(muzzleX + u * 2.2, muzzleY); g.lineTo(muzzleX, muzzleY + u * 0.9); g.lineTo(muzzleX - u * 0.3, muzzleY); g.closePath(); g.fill();
    g.fillStyle = "#f97316"; g.beginPath(); g.arc(muzzleX + u * 0.3, muzzleY, u * 0.55, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function drawLeggedRig(rig, g, w, h, scale, animPhase, opts, outlineOnly) {
  if (!rig.ready) return false;
  const sprH = h * (rig.heightMult || 1.38);
  const sprW = sprH * (rig.w / rig.h);
  const bob = Math.abs(Math.cos(animPhase)) * (h * 0.04);
  const legAng = Math.sin(animPhase) * 0.48;
  const bodyTilt = Math.sin(animPhase * 2) * 0.025;

  const drawPart = (partKey, pivotNorm, angle, yOff) => {
    const ox = -sprW * (rig.oxMult || 0.46);
    const oy = -sprH + sprH * 0.03 - yOff;
    g.save();
    if (pivotNorm) {
      const px = ox + pivotNorm.x * sprW;
      const py = oy + pivotNorm.y * sprH;
      g.translate(px, py);
      g.rotate(angle);
      g.translate(-px, -py);
    }
    if (outlineOnly) {
      const o = rig[partKey + "W"];
      const pScaleX = sprW / rig.w;
      const pScaleY = sprH / rig.h;
      g.drawImage(o.canvas, ox - o.pad * pScaleX, oy - o.pad * pScaleY, o.canvas.width * pScaleX, o.canvas.height * pScaleY);
    } else {
      g.drawImage(rig[partKey], ox, oy, sprW, sprH);
    }
    g.restore();
  };

  if (opts.showBackpack && !outlineOnly) {
    g.fillStyle = "#334155"; g.strokeStyle = "#0f172a"; g.lineWidth = Math.max(1, scale * 0.035);
    roundRect(g, -sprW * 0.44, -sprH * 0.56 - bob, sprW * 0.24, sprH * 0.22, sprW * 0.07);
    g.fill(); g.stroke();
  }

  drawPart("legL", rig.hipL, legAng, bob * 0.35);
  drawPart("legR", rig.hipR, -legAng, bob * 0.35);
  drawPart("body", rig.bodyPivot || { x: 0.46, y: 0.62 }, bodyTilt, bob);

  if (!outlineOnly && opts.weapon) {
    drawRealisticWeapon(g, opts.weapon, sprW * (rig.gunX ?? 0.06), -sprH * (rig.gunY ?? 0.41) - bob, h / 11.2, opts.muzzleFlash || 0);
  }
  return true;
}

function drawAntoniaFairy(g, w, h, scale, animPhase, opts, outlineOnly) {
  if (!ANTONIA_RIG.ready) return false;
  const sprH = h * 1.44;
  const sprW = sprH * (ANTONIA_RIG.w / ANTONIA_RIG.h);
  // Magical fairy hover bob + playful gentle tilt
  const hover = Math.sin(animPhase * 0.85) * (h * 0.055) + h * 0.06;
  const tilt = Math.sin(animPhase * 0.65) * 0.075;
  const ox = -sprW * 0.48;
  const oy = -sprH + sprH * 0.03 - hover;

  g.save();
  const px = ox + sprW * 0.48, py = oy + sprH * 0.52;
  g.translate(px, py);
  g.rotate(tilt);
  g.translate(-px, -py);

  if (outlineOnly) {
    const o = ANTONIA_RIG.fullW;
    const pScaleX = sprW / ANTONIA_RIG.w;
    const pScaleY = sprH / ANTONIA_RIG.h;
    g.drawImage(o.canvas, ox - o.pad * pScaleX, oy - o.pad * pScaleY, o.canvas.width * pScaleX, o.canvas.height * pScaleY);
  } else {
    g.drawImage(ANTONIA_RIG.full, ox, oy, sprW, sprH);
    // Subtle golden fairy dust sparkles around her wings
    g.fillStyle = "rgba(254, 240, 138, 0.85)";
    for (let s = 0; s < 3; s++) {
      const a = animPhase * 1.1 + s * 2.1;
      const sx = ox + sprW * (0.62 + Math.cos(a) * 0.16);
      const sy = oy + sprH * (0.30 + Math.sin(a * 1.3) * 0.14);
      const sr = Math.max(1.2, h * 0.018 * (0.65 + 0.35 * Math.sin(a * 2)));
      g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();
    }
  }
  g.restore();

  if (!outlineOnly && opts.weapon) {
    drawRealisticWeapon(g, opts.weapon, sprW * 0.04, -sprH * 0.44 - hover, h / 11.2, opts.muzzleFlash || 0);
  }
  return true;
}

function drawCustomSticker(rig, g, w, h, scale, animPhase, opts, outlineOnly) {
  if (!rig || !rig.ready) return false;
  const sprH = h * (rig.heightMult || 1.32);
  const sprW = sprH * (rig.w / rig.h);
  const hop = Math.abs(Math.sin(animPhase)) * (h * 0.075);
  const tilt = Math.sin(animPhase) * 0.085;
  const ox = -sprW * 0.48;
  const oy = -sprH + sprH * 0.03 - hop;

  g.save();
  const px = ox + sprW * 0.48, py = oy + sprH * 0.85;
  g.translate(px, py);
  g.rotate(tilt);
  g.translate(-px, -py);

  if (outlineOnly) {
    const o = rig.fullW;
    const pScaleX = sprW / rig.w;
    const pScaleY = sprH / rig.h;
    g.drawImage(o.canvas, ox - o.pad * pScaleX, oy - o.pad * pScaleY, o.canvas.width * pScaleX, o.canvas.height * pScaleY);
  } else {
    g.drawImage(rig.full, ox, oy, sprW, sprH);
  }
  g.restore();

  if (!outlineOnly && opts.weapon) {
    drawRealisticWeapon(g, opts.weapon, sprW * (rig.gunX ?? 0.06), -sprH * (rig.gunY ?? 0.38) - hop, h / 11.2, opts.muzzleFlash || 0);
  }
  return true;
}

function drawStickerBodyPass(g, charDef, w, h, scale, animPhase, opts, outlineOnly) {
  const swing = Math.sin(animPhase) * (w * 0.24);
  const bob = Math.abs(Math.cos(animPhase)) * (h * 0.035);
  const legW = w * 0.22, legH = h * 0.33;
  const torsoH = h * 0.37, torsoY = -legH - torsoH + h * 0.04 - bob;
  const headR = w * 0.42, headY = torsoY - headR * 0.82;

  const applyPaint = (fillColor) => {
    if (outlineOnly) {
      g.strokeStyle = "#ffffff"; g.fillStyle = "#ffffff";
      g.lineWidth = Math.max(4.5, scale * 0.14); g.lineJoin = "round"; g.lineCap = "round";
      g.stroke(); g.fill();
    } else {
      g.fillStyle = fillColor; g.strokeStyle = "#0f172a";
      g.lineWidth = Math.max(1.2, scale * 0.038); g.lineJoin = "round"; g.lineCap = "round";
      g.fill(); g.stroke();
    }
  };

  if (charDef.id === "bodoque" && BODOQUE_RIG.ready) {
    if (drawLeggedRig(BODOQUE_RIG, g, w, h, scale, animPhase, opts, outlineOnly)) return;
  }
  if (charDef.id === "guaripolo" && GUARIPOLO_RIG.ready) {
    if (drawLeggedRig(GUARIPOLO_RIG, g, w, h, scale, animPhase, opts, outlineOnly)) return;
  }
  if (charDef.id === "antonia" && ANTONIA_RIG.ready) {
    if (drawAntoniaFairy(g, w, h, scale, animPhase, opts, outlineOnly)) return;
  }
  if (CUSTOM_SPRITES[charDef.id] && CUSTOM_SPRITES[charDef.id].ready) {
    if (drawCustomSticker(CUSTOM_SPRITES[charDef.id], g, w, h, scale, animPhase, opts, outlineOnly)) return;
  }

  if (charDef.id === "tungtung") {
    g.save(); g.translate(-w * 0.32, torsoY + torsoH * 0.2); g.rotate(-0.45);
    roundRect(g, -w * 0.14, -h * 0.36, w * 0.22, h * 0.72, w * 0.09); applyPaint("#d97706"); g.restore();
    roundRect(g, -legW * 0.5 - swing * 0.55, -legH - bob, legW * 0.75, legH, legW * 0.3); applyPaint("#713f12");
    roundRect(g, -legW * 0.15 + swing * 0.55, -legH - bob, legW * 0.75, legH, legW * 0.3); applyPaint("#92400e");
    const logTop = headY - headR * 1.15, logH = (torsoY + torsoH) - logTop;
    roundRect(g, -w * 0.42, logTop, w * 0.84, logH, w * 0.24); applyPaint("#b45309");
    if (!outlineOnly) {
      g.fillStyle = "rgba(251, 191, 36, 0.18)"; roundRect(g, -w * 0.12, logTop + logH * 0.06, w * 0.42, logH * 0.88, w * 0.14); g.fill();
      g.fillStyle = "#fff"; g.strokeStyle = "#0f172a"; g.lineWidth = Math.max(1.1, scale * 0.032);
      g.beginPath(); g.ellipse(w * 0.02, headY - headR * 0.18, headR * 0.24, headR * 0.3, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(w * 0.34, headY - headR * 0.18, headR * 0.2, headR * 0.28, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(w * 0.08, headY - headR * 0.18, headR * 0.1, 0, Math.PI * 2); g.arc(w * 0.38, headY - headR * 0.18, headR * 0.09, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#451a03"; g.lineWidth = Math.max(1.5, scale * 0.045); g.beginPath(); g.arc(w * 0.22, headY + headR * 0.24, headR * 0.36, 0.1, Math.PI * 0.85); g.stroke();
    }
    if (!outlineOnly && opts.weapon) drawRealisticWeapon(g, opts.weapon, w * 0.08, torsoY + torsoH * 0.45, h / 11.5, opts.muzzleFlash || 0);
    return;
  }

  // Tails
  if (charDef.id === "porky" || charDef.id === "cerdoclima") {
    g.beginPath(); g.arc(-w * 0.48, torsoY + torsoH * 0.72, w * 0.13, 0, Math.PI * 1.7);
    if (outlineOnly) { g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(5, scale * 0.15); g.stroke(); }
    else { g.strokeStyle = "#f472b6"; g.lineWidth = Math.max(2, scale * 0.055); g.stroke(); }
  } else if (charDef.id === "bluey" || charDef.id === "bingo" || charDef.id === "cheems" || charDef.id === "huachimingo") {
    const wag = Math.sin(animPhase * 1.4) * w * 0.08;
    g.beginPath(); g.moveTo(-w * 0.32, torsoY + torsoH * 0.72); g.quadraticCurveTo(-w * 0.75, torsoY + torsoH * 0.5 + wag, -w * 0.62, torsoY + torsoH * 0.16 + wag); g.quadraticCurveTo(-w * 0.45, torsoY + torsoH * 0.32 + wag, -w * 0.25, torsoY + torsoH * 0.56); g.closePath();
    applyPaint(charDef.headColor);
  } else if (charDef.id === "angelina") {
    g.beginPath(); g.moveTo(-w * 0.35, torsoY + torsoH * 0.82); g.quadraticCurveTo(-w * 0.88, torsoY + torsoH * 0.6, -w * 0.76, torsoY + torsoH * 0.25);
    if (outlineOnly) { g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(4.5, scale * 0.13); g.stroke(); }
    else { g.strokeStyle = "#f472b6"; g.lineWidth = Math.max(1.8, scale * 0.05); g.stroke(); }
  } else if (charDef.id === "bodoque") {
    g.beginPath(); g.arc(-w * 0.44, torsoY + torsoH * 0.72, w * 0.16, 0, Math.PI * 2); applyPaint("#dc2626");
  }

  roundRect(g, -legW * 0.5 - swing * 0.55, -legH - bob, legW, legH, legW * 0.42); applyPaint(shadeHex(charDef.legsColor, 0.78));
  if (opts.showBackpack) {
    roundRect(g, -w * 0.52, torsoY + torsoH * 0.1, w * 0.28, torsoH * 0.65, w * 0.1); applyPaint("#334155");
    if (!outlineOnly) { g.fillStyle = "#f59e0b"; g.fillRect(-w * 0.47, torsoY + torsoH * 0.24, w * 0.18, torsoH * 0.14); }
  }
  roundRect(g, -legW * 0.3 + swing * 0.55, -legH - bob, legW, legH, legW * 0.42); applyPaint(charDef.legsColor);

  if (charDef.id === "porky") {
    g.beginPath(); g.moveTo(-w * 0.28, torsoY); g.lineTo(w * 0.28, torsoY); g.lineTo(w * 0.46, torsoY + torsoH); g.lineTo(-w * 0.46, torsoY + torsoH); g.closePath(); applyPaint(charDef.bodyColor);
  } else if (charDef.id === "angelina") {
    roundRect(g, -w * 0.3, torsoY, w * 0.6, torsoH * 0.65, w * 0.18); applyPaint("#ec4899");
    g.beginPath(); g.moveTo(-w * 0.35, torsoY + torsoH * 0.52); g.lineTo(w * 0.35, torsoY + torsoH * 0.52); g.lineTo(w * 0.64, torsoY + torsoH * 0.96); g.quadraticCurveTo(0, torsoY + torsoH * 1.12, -w * 0.64, torsoY + torsoH * 0.96); g.closePath(); applyPaint("#f9a8d4");
  } else {
    roundRect(g, -w * 0.35, torsoY, w * 0.7, torsoH, w * 0.24); applyPaint(charDef.bodyColor);
    if (!outlineOnly) {
      if (charDef.id === "bodoque") {
        g.fillStyle = "#f8fafc"; g.beginPath(); g.moveTo(w * 0.04, torsoY); g.lineTo(w * 0.32, torsoY); g.lineTo(w * 0.22, torsoY + torsoH * 0.7); g.closePath(); g.fill();
        g.fillStyle = "#dc2626"; g.fillRect(w * 0.14, torsoY + torsoH * 0.06, w * 0.1, torsoH * 0.64);
      } else if (charDef.id === "guaripolo") {
        g.fillStyle = "#ef4444"; g.fillRect(-w * 0.32, torsoY + torsoH * 0.22, w * 0.64, torsoH * 0.18);
        g.fillStyle = "#facc15"; g.fillRect(-w * 0.32, torsoY + torsoH * 0.55, w * 0.64, torsoH * 0.16);
      } else if (charDef.id === "huachimingo") {
        g.fillStyle = "#44403c"; g.beginPath(); g.arc(-w * 0.14, torsoY + torsoH * 0.32, w * 0.1, 0, Math.PI * 2); g.arc(w * 0.12, torsoY + torsoH * 0.62, w * 0.11, 0, Math.PI * 2); g.fill();
      } else if (charDef.id === "cerdoclima") {
        g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(w * 0.05, torsoY); g.lineTo(w * 0.32, torsoY); g.lineTo(w * 0.22, torsoY + torsoH * 0.65); g.closePath(); g.fill();
        g.fillStyle = "#facc15"; g.fillRect(w * 0.14, torsoY + torsoH * 0.08, w * 0.1, torsoH * 0.62);
      } else if (charDef.id === "bluey" || charDef.id === "bingo") {
        g.fillStyle = charDef.accentColor; roundRect(g, w * 0.04, torsoY + torsoH * 0.18, w * 0.28, torsoH * 0.68, w * 0.12); g.fill();
        g.fillStyle = charDef.legsColor; g.beginPath(); g.ellipse(-w * 0.2, torsoY + torsoH * 0.42, w * 0.12, torsoH * 0.22, 0, 0, Math.PI * 2); g.fill();
      } else if (charDef.id === "cheems") {
        g.fillStyle = "#dc2626"; g.beginPath(); g.moveTo(-w * 0.3, torsoY + torsoH * 0.02); g.lineTo(w * 0.32, torsoY + torsoH * 0.02); g.lineTo(w * 0.18, torsoY + torsoH * 0.36); g.lineTo(-w * 0.15, torsoY + torsoH * 0.26); g.closePath(); g.fill();
      } else if (charDef.id === "capy") {
        g.fillStyle = "#334155"; roundRect(g, -w * 0.28, torsoY + torsoH * 0.1, w * 0.56, torsoH * 0.64, w * 0.1); g.fill();
      }
    }
  }

  // Ears
  if (charDef.id === "bodoque") {
    g.beginPath(); g.ellipse(-headR * 0.32, headY - headR * 1.45, headR * 0.24, headR * 0.95, -0.26, 0, Math.PI * 2); applyPaint("#b91c1c");
    g.beginPath(); g.ellipse(headR * 0.08, headY - headR * 1.5, headR * 0.24, headR * 0.95, 0.08, 0, Math.PI * 2); applyPaint("#dc2626");
  } else if (charDef.id === "guaripolo") {
    g.beginPath(); g.moveTo(-headR * 0.6, headY - headR * 0.6); g.lineTo(-headR * 0.72, headY - headR * 1.38); g.lineTo(-headR * 0.15, headY - headR * 0.95); g.lineTo(headR * 0.05, headY - headR * 1.5); g.lineTo(headR * 0.35, headY - headR * 0.95); g.lineTo(headR * 0.65, headY - headR * 1.25); g.lineTo(headR * 0.52, headY - headR * 0.6); g.closePath(); applyPaint("#ea580c");
  } else if (charDef.id === "huachimingo") {
    g.beginPath(); g.arc(-headR * 0.45, headY - headR * 0.85, headR * 0.34, 0, Math.PI * 2); applyPaint("#78716c");
    g.beginPath(); g.arc(headR * 0.12, headY - headR * 0.9, headR * 0.34, 0, Math.PI * 2); applyPaint("#a8a29e");
  } else if (charDef.id === "angelina") {
    g.beginPath(); g.arc(-headR * 0.42, headY - headR * 0.82, headR * 0.48, 0, Math.PI * 2); applyPaint("#f8fafc");
    g.beginPath(); g.arc(headR * 0.08, headY - headR * 0.86, headR * 0.46, 0, Math.PI * 2); applyPaint("#f8fafc");
    if (!outlineOnly) {
      g.fillStyle = "#fbcfe8"; g.beginPath(); g.arc(headR * 0.08, headY - headR * 0.86, headR * 0.28, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#ec4899"; g.beginPath(); g.ellipse(headR * 0.32, headY - headR * 0.78, headR * 0.24, headR * 0.14, 0.3, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "porky" || charDef.id === "cerdoclima") {
    g.beginPath(); g.ellipse(-headR * 0.35, headY - headR * 0.92, headR * 0.2, headR * 0.35, -0.25, 0, Math.PI * 2); applyPaint(charDef.headColor);
    g.beginPath(); g.ellipse(headR * 0.05, headY - headR * 0.94, headR * 0.2, headR * 0.35, -0.08, 0, Math.PI * 2); applyPaint(charDef.headColor);
  } else if (charDef.id === "bluey" || charDef.id === "bingo" || charDef.id === "cheems") {
    g.beginPath(); g.moveTo(-headR * 0.55, headY - headR * 0.45); g.lineTo(-headR * 0.3, headY - headR * 1.48); g.lineTo(headR * 0.05, headY - headR * 0.72); g.closePath(); applyPaint(shadeHex(charDef.headColor, 0.88));
    g.beginPath(); g.moveTo(-headR * 0.15, headY - headR * 0.5); g.lineTo(headR * 0.08, headY - headR * 1.44); g.lineTo(headR * 0.38, headY - headR * 0.65); g.closePath(); applyPaint(charDef.headColor);
  } else if (charDef.id === "capy") {
    g.beginPath(); g.arc(-headR * 0.58, headY - headR * 0.52, headR * 0.24, 0, Math.PI * 2); applyPaint(charDef.bodyColor);
  }

  // Heads
  if (charDef.id === "bodoque") {
    g.beginPath(); g.arc(-headR * 0.05, headY, headR * 0.92, 0, Math.PI * 2); applyPaint("#dc2626");
    g.beginPath(); g.ellipse(headR * 0.68, headY + headR * 0.14, headR * 0.55, headR * 0.38, 0.05, 0, Math.PI * 2); applyPaint("#dc2626");
    if (!outlineOnly) {
      g.fillStyle = "#0f172a"; g.beginPath(); g.ellipse(headR * 1.15, headY + headR * 0.04, headR * 0.17, headR * 0.13, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fff"; g.strokeStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.26, headY - headR * 0.22, headR * 0.24, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.34, headY - headR * 0.2, headR * 0.11, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "guaripolo") {
    g.beginPath(); g.arc(0, headY, headR * 0.96, 0, Math.PI * 2); applyPaint("#fb923c");
    g.beginPath(); g.ellipse(headR * 0.98, headY + headR * 0.04, headR * 0.34, headR * 0.28, 0, 0, Math.PI * 2); applyPaint("#ef4444");
    if (!outlineOnly) {
      g.fillStyle = "#fff"; g.strokeStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.14, headY - headR * 0.28, headR * 0.24, 0, Math.PI * 2); g.arc(headR * 0.54, headY - headR * 0.28, headR * 0.22, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.2, headY - headR * 0.26, headR * 0.1, 0, Math.PI * 2); g.arc(headR * 0.58, headY - headR * 0.3, headR * 0.1, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#7f1d1d"; g.beginPath(); g.arc(headR * 0.36, headY + headR * 0.34, headR * 0.38, 0, Math.PI); g.fill(); g.stroke();
    }
  } else if (charDef.id === "huachimingo") {
    g.beginPath(); g.arc(-headR * 0.06, headY, headR * 0.92, 0, Math.PI * 2); applyPaint("#a8a29e");
    g.beginPath(); g.ellipse(headR * 0.72, headY + headR * 0.12, headR * 0.52, headR * 0.36, 0, 0, Math.PI * 2); applyPaint("#d6d3d1");
    if (!outlineOnly) {
      g.fillStyle = "#44403c"; g.beginPath(); g.arc(-headR * 0.38, headY - headR * 0.15, headR * 0.22, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0f172a"; g.beginPath(); g.ellipse(headR * 1.16, headY + headR * 0.04, headR * 0.18, headR * 0.14, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fff"; g.strokeStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.25, headY - headR * 0.24, headR * 0.22, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.32, headY - headR * 0.24, headR * 0.1, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "angelina") {
    g.beginPath(); g.arc(-headR * 0.08, headY, headR * 0.88, 0, Math.PI * 2); applyPaint("#f8fafc");
    g.beginPath(); g.moveTo(headR * 0.45, headY - headR * 0.28); g.lineTo(headR * 1.24, headY + headR * 0.08); g.lineTo(headR * 0.4, headY + headR * 0.42); g.closePath(); applyPaint("#f8fafc");
    if (!outlineOnly) {
      g.fillStyle = "#f472b6"; g.beginPath(); g.arc(headR * 1.22, headY + headR * 0.08, headR * 0.14, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.3, headY - headR * 0.18, headR * 0.13, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "porky" || charDef.id === "cerdoclima") {
    g.beginPath(); g.arc(-headR * 0.08, headY, headR * 0.92, 0, Math.PI * 2); applyPaint(charDef.headColor);
    g.beginPath(); g.ellipse(headR * 0.75, headY - headR * 0.08, headR * 0.62, headR * 0.36, -0.06, 0, Math.PI * 2); applyPaint(charDef.headColor);
    if (!outlineOnly) {
      g.fillStyle = "#f472b6"; g.strokeStyle = "#9d174d"; g.lineWidth = Math.max(1, scale * 0.03);
      g.beginPath(); g.ellipse(headR * 1.24, headY - headR * 0.1, headR * 0.18, headR * 0.3, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#fff"; g.strokeStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.05, headY - headR * 0.34, headR * 0.17, 0, Math.PI * 2); g.arc(headR * 0.4, headY - headR * 0.34, headR * 0.17, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.1, headY - headR * 0.34, headR * 0.08, 0, Math.PI * 2); g.arc(headR * 0.45, headY - headR * 0.34, headR * 0.08, 0, Math.PI * 2); g.fill();
      if (charDef.id === "cerdoclima") {
        const wy = headY - headR * 1.55;
        g.fillStyle = "#facc15"; g.beginPath(); g.arc(headR * 0.32, wy - headR * 0.12, headR * 0.28, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#ffffff"; g.strokeStyle = "#38bdf8"; g.lineWidth = Math.max(1, scale * 0.03);
        g.beginPath(); g.arc(-headR * 0.1, wy + headR * 0.08, headR * 0.24, 0, Math.PI * 2); g.arc(headR * 0.18, wy + headR * 0.06, headR * 0.26, 0, Math.PI * 2); g.fill(); g.stroke();
      }
    }
  } else if (charDef.id === "bluey" || charDef.id === "bingo") {
    roundRect(g, -headR * 0.85, headY - headR * 0.88, headR * 1.62, headR * 1.7, headR * 0.55); applyPaint(charDef.headColor);
    roundRect(g, headR * 0.35, headY - headR * 0.22, headR * 0.82, headR * 0.72, headR * 0.3); applyPaint(charDef.accentColor);
    if (!outlineOnly) {
      g.fillStyle = charDef.legsColor; g.beginPath(); g.ellipse(headR * 0.12, headY - headR * 0.25, headR * 0.38, headR * 0.44, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.ellipse(headR * 0.25, headY - headR * 0.26, headR * 0.24, headR * 0.32, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.32, headY - headR * 0.26, headR * 0.12, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(headR * 1.1, headY - headR * 0.05, headR * 0.18, headR * 0.14, 0, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "cheems") {
    g.beginPath(); g.arc(-headR * 0.05, headY, headR * 0.94, 0, Math.PI * 2); applyPaint(charDef.headColor);
    g.beginPath(); g.ellipse(headR * 0.72, headY + headR * 0.14, headR * 0.56, headR * 0.36, 0.06, 0, Math.PI * 2); applyPaint("#fef3c7");
    if (!outlineOnly) {
      g.fillStyle = "#0f172a"; g.beginPath(); g.ellipse(headR * 1.18, headY + headR * 0.05, headR * 0.16, headR * 0.13, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.ellipse(headR * 0.28, headY - headR * 0.2, headR * 0.22, headR * 0.15, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0f172a"; g.beginPath(); g.arc(headR * 0.36, headY - headR * 0.2, headR * 0.1, 0, Math.PI * 2); g.fill();
    }
  } else if (charDef.id === "pepe") {
    g.beginPath(); g.ellipse(headR * 0.15, headY + headR * 0.08, headR * 1.05, headR * 0.76, 0, 0, Math.PI * 2); applyPaint(charDef.headColor);
    g.beginPath(); g.arc(headR * 0.1, headY - headR * 0.62, headR * 0.34, 0, Math.PI * 2); applyPaint(charDef.headColor);
    g.beginPath(); g.arc(headR * 0.56, headY - headR * 0.58, headR * 0.32, 0, Math.PI * 2); applyPaint(charDef.headColor);
    if (!outlineOnly) {
      g.fillStyle = "#0f172a"; roundRect(g, -headR * 0.25, headY - headR * 0.78, headR * 1.2, headR * 0.36, 3); g.fill();
      g.fillStyle = "rgba(56, 189, 248, 0.45)"; g.fillRect(headR * 0.2, headY - headR * 0.72, headR * 0.58, headR * 0.14);
      g.strokeStyle = "#dc2626"; g.lineWidth = Math.max(1.8, headR * 0.16); g.beginPath(); g.moveTo(headR * 0.05, headY + headR * 0.32); g.quadraticCurveTo(headR * 0.62, headY + headR * 0.48, headR * 1.12, headY + headR * 0.24); g.stroke();
    }
  } else {
    roundRect(g, -headR * 0.72, headY - headR * 0.68, headR * 1.98, headR * 1.32, headR * 0.42); applyPaint(charDef.headColor);
    g.beginPath(); g.arc(headR * 0.05, headY - headR * 0.96, headR * 0.34, 0, Math.PI * 2); applyPaint("#fb923c");
    if (!outlineOnly) {
      g.fillStyle = "#22c55e"; g.beginPath(); g.ellipse(headR * 0.24, headY - headR * 1.28, headR * 0.18, headR * 0.08, -0.35, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#713f12"; roundRect(g, headR * 0.62, headY - headR * 0.36, headR * 0.64, headR * 0.92, headR * 0.24); g.fill();
      g.fillStyle = "#0f172a"; g.fillRect(headR * 0.12, headY - headR * 0.25, headR * 0.34, headR * 0.1);
    }
  }

  if (!outlineOnly && opts.weapon) {
    drawRealisticWeapon(g, opts.weapon, w * 0.08, torsoY + torsoH * 0.45, h / 11.5, opts.muzzleFlash || 0);
  }
}

export function drawCartoonCharacter(g, charDef, x, y, scale, animPhase, opts = {}) {
  const crouchFactor = opts.crouching ? 0.74 : 1.0;
  const h = scale * 1.75 * crouchFactor;
  const w = scale * 0.76;
  const isDancing = typeof opts.danceTime === "number" && opts.danceTime >= 0;
  let facing = opts.facing === -1 ? -1 : 1;

  // Viral 5-second victory dance choreography (128 BPM)
  let danceDx = 0, danceHop = 0, danceTilt = 0, danceSx = 1, danceSy = 1;
  let effectiveAnimPhase = animPhase;
  if (isDancing) {
    const dt = opts.danceTime;
    const beat = dt * (128 / 60);
    effectiveAnimPhase = dt * 15;

    if (dt < 1.5) {
      // Phase 1: Hype Bounce & Side-Step (Griddy groove)
      danceHop = Math.abs(Math.sin(beat * Math.PI)) * (h * 0.16);
      danceDx = Math.sin(beat * Math.PI * 0.5) * (w * 0.34);
      danceTilt = Math.sin(beat * Math.PI) * 0.16;
      danceSx = 1 + Math.sin(beat * Math.PI * 2) * 0.11;
      danceSy = 1 - Math.sin(beat * Math.PI * 2) * 0.10;
      facing = Math.sin(beat * Math.PI * 0.5) >= 0 ? 1 : -1;
    } else if (dt < 2.9) {
      // Phase 2: Viral Floss / Hip-Whip
      const whip = Math.sin(beat * Math.PI * 2);
      danceHop = Math.abs(whip) * (h * 0.10);
      danceDx = whip * (w * 0.28);
      danceTilt = whip * 0.28;
      danceSx = 1 + Math.abs(whip) * 0.14;
      danceSy = 0.94 + Math.cos(beat * Math.PI * 4) * 0.08;
      facing = 1;
    } else if (dt < 4.1) {
      // Phase 3: 360° Viral Spin + Jump Pop
      const tSpin = dt - 2.9;
      danceHop = Math.abs(Math.sin(beat * Math.PI)) * (h * 0.26);
      danceTilt = Math.sin(tSpin * 10) * 0.14;
      const spinCos = Math.cos(tSpin * Math.PI * 3.4);
      facing = (spinCos >= 0 ? 1 : -1) * Math.max(0.2, Math.abs(spinCos));
      danceSx = 1.06;
      danceSy = 1.06;
    } else {
      // Phase 4: Grand Finale Leap & Victory Pose
      const tEnd = dt - 4.1;
      const leap = tEnd < 0.45 ? Math.sin((tEnd / 0.45) * Math.PI) * (h * 0.32) : 0;
      danceHop = leap;
      danceTilt = tEnd < 0.45 ? Math.sin(tEnd * 14) * 0.18 : -0.14 + Math.sin(beat * Math.PI) * 0.04;
      const pulse = 1.05 + Math.sin(beat * Math.PI * 2) * 0.05;
      danceSx = pulse;
      danceSy = pulse;
      facing = 1;
    }
  }

  g.save();
  g.translate(x, y);

  // Pulsing golden disco aura & starburst rays behind dancing winner
  if (isDancing) {
    const dt = opts.danceTime;
    const beatPulse = 0.85 + 0.2 * Math.sin(dt * 13.4);
    const auraY = -h * 0.65;
    const auraR = h * 0.92 * beatPulse;
    g.save();
    g.translate(danceDx, auraY - danceHop * 0.5);
    const grad = g.createRadialGradient(0, 0, auraR * 0.1, 0, 0, auraR);
    grad.addColorStop(0, "rgba(254, 240, 138, 0.72)");
    grad.addColorStop(0.5, "rgba(251, 191, 36, 0.32)");
    grad.addColorStop(1, "rgba(251, 191, 36, 0)");
    g.fillStyle = grad;
    g.beginPath(); g.arc(0, 0, auraR, 0, Math.PI * 2); g.fill();

    // Rotating victory rays
    g.rotate(dt * 1.8);
    g.fillStyle = "rgba(254, 240, 138, 0.26)";
    for (let r = 0; r < 8; r++) {
      g.rotate(Math.PI / 4);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-auraR * 0.13, -auraR * 0.96);
      g.lineTo(auraR * 0.13, -auraR * 0.96);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  if (!opts.inAir && opts.shadow !== false) {
    const shadowScale = isDancing ? Math.max(0.55, 1 - danceHop / (h * 0.55)) : 1;
    g.fillStyle = isDancing ? "rgba(251, 191, 36, 0.42)" : "rgba(0, 0, 0, 0.34)";
    g.beginPath(); g.ellipse(danceDx, 0, w * 0.65 * shadowScale, w * 0.22 * shadowScale, 0, 0, Math.PI * 2); g.fill();
  }

  if (opts.parachute) {
    if (PARACHUTE_ASSET.ready && PARACHUTE_ASSET.img) {
      const paraH = h * 1.92;
      const paraW = paraH * (PARACHUTE_ASSET.w / PARACHUTE_ASSET.h);
      g.drawImage(PARACHUTE_ASSET.img, -paraW * 0.5, -paraH + h * 0.02, paraW, paraH);
    } else {
      const canopyY = -h * 1.85, canopyW = w * 2.9;
      g.strokeStyle = "rgba(226, 232, 240, 0.78)"; g.lineWidth = Math.max(1, scale * 0.03);
      g.beginPath(); g.moveTo(-w * 0.25, -h * 0.7); g.lineTo(-canopyW * 0.42, canopyY + h * 0.15); g.moveTo(w * 0.25, -h * 0.7); g.lineTo(canopyW * 0.42, canopyY + h * 0.15); g.stroke();
      g.fillStyle = "#c2592b"; g.beginPath(); g.arc(0, canopyY + h * 0.2, canopyW * 0.5, Math.PI, 0); g.closePath(); g.fill();
    }
  }

  g.save();
  if (isDancing) {
    g.translate(danceDx, -danceHop);
    g.rotate(danceTilt);
    g.scale(facing * danceSx, danceSy);
  } else {
    g.scale(facing, 1);
  }
  g.save();
  g.shadowColor = isDancing ? "rgba(251, 191, 36, 0.65)" : "rgba(0, 0, 0, 0.45)";
  g.shadowBlur = Math.max(2, scale * (isDancing ? 0.2 : 0.12));
  g.shadowOffsetY = Math.max(1, scale * 0.04);
  drawStickerBodyPass(g, charDef, w, h, scale, effectiveAnimPhase, opts, true);
  g.restore();
  drawStickerBodyPass(g, charDef, w, h, scale, effectiveAnimPhase, opts, false);
  g.restore();

  // Floating musical notes & sparkles during the viral dance
  if (isDancing) {
    const dt = opts.danceTime;
    const notes = ["🎵", "✨", "🎶", "🔥"];
    g.save();
    g.font = `900 ${Math.round(scale * 0.34)}px sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let i = 0; i < 4; i++) {
      const phase = (dt * 1.4 + i * 0.25) % 1;
      const angle = i * 1.65 + dt * 2.4;
      const nx = danceDx + Math.cos(angle) * (w * 0.85);
      const ny = -h * (0.45 + phase * 0.95) - danceHop * 0.3;
      g.globalAlpha = Math.sin(phase * Math.PI);
      g.fillText(notes[i], nx, ny);
    }
    g.restore();
  }

  if (opts.showHud) {
    const barW = Math.max(46, w * 1.4), barY = -h * 1.48;
    g.fillStyle = "rgba(15, 23, 42, 0.88)"; g.fillRect(-barW / 2, barY, barW, 8);
    g.fillStyle = opts.hpPct > 0.35 ? "#ef4444" : "#f59e0b"; g.fillRect(-barW / 2, barY, barW * Math.max(0, opts.hpPct), 8);
    if (opts.label) {
      g.font = "900 15px sans-serif";
      g.textAlign = "center"; g.fillStyle = "#fff"; g.shadowColor = "#000"; g.shadowBlur = 4;
      g.fillText(opts.label, 0, barY - 6); g.shadowBlur = 0;
    }
  }
  g.restore();
}
