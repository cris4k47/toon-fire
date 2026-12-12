export const CHARACTERS = [
  { id: "bodoque", name: "J.C. Bodoque", emoji: "🐰", role: "31 Minutos", tag: "Conejo periodista de Nota Verde", perk: "🌿 +5% Velocidad y +1 Botiquín", speedMult: 1.05, medkitBonus: 1, bodyColor: "#374151", headColor: "#dc2626", accentColor: "#ef4444", legsColor: "#1f2937" },
  { id: "guaripolo", name: "Guaripolo", emoji: "🧡", role: "31 Minutos", tag: "El personaje favorito de los niños", perk: "🔥 +12% Daño con todas las armas", speedMult: 1.01, dmgMult: 1.12, bodyColor: "#ea580c", headColor: "#fb923c", accentColor: "#2563eb", legsColor: "#c2410c" },
  { id: "antonia", name: "Tinquerbel", emoji: "🧚", role: "Especial", tag: "Hada mágica con alas brillantes", perk: "✨ Salto mágico y +8% Velocidad", speedMult: 1.08, jumpMult: 1.30, bodyColor: "#65a30d", headColor: "#fde047", accentColor: "#a3e635", legsColor: "#4d7c0f" },
  { id: "huachimingo", name: "Huachimingo", emoji: "🐾", role: "31 Minutos", tag: "El último de su especie", perk: "🛡 Empieza con +30 de Escudo", speedMult: 1.02, armorBonus: 30, bodyColor: "#78716c", headColor: "#a8a29e", accentColor: "#44403c", legsColor: "#57534e" },
  { id: "cerdoclima", name: "Cerdo Clima", emoji: "⛅", role: "31 Minutos", tag: "Cerdito tejido del informe del tiempo", perk: "⛅ 50% menos daño en la Tormenta", speedMult: 1.0, stormResist: 0.5, bodyColor: "#334e68", headColor: "#e8e2d5", accentColor: "#f472b6", legsColor: "#1e293b" },
  { id: "angelina", name: "Angelina", emoji: "🩰", role: "Animado", tag: "Ratoncita bailarina con tutú", perk: "🩰 Salto alto y +7% Velocidad", speedMult: 1.07, jumpMult: 1.25, bodyColor: "#f472b6", headColor: "#f8fafc", accentColor: "#fbcfe8", legsColor: "#ec4899" },
  { id: "tungtung", name: "Tung Tung", emoji: "🪵", role: "Meme", tag: "Tung Tung Sahur (Madera dura)", perk: "🪵 +25 de Vida máxima", speedMult: 0.98, hpBonus: 25, bodyColor: "#92400e", headColor: "#b45309", accentColor: "#78350f", legsColor: "#713f12" },
  { id: "porky", name: "Porky", emoji: "🐷", role: "Animado", tag: "Inspirada en cerdita animada", perk: "⚡ Corre +6% más rápido", speedMult: 1.06, bodyColor: "#e11d48", headColor: "#fbcfe8", accentColor: "#f472b6", legsColor: "#1f2937" },
  { id: "bluey", name: "Bluey Pup", emoji: "🐶", role: "Animado", tag: "Inspirado en perrito azul", perk: "🛡 Empieza con +20 Escudo", speedMult: 1.02, armorBonus: 20, bodyColor: "#3b82f6", headColor: "#60a5fa", accentColor: "#bfdbfe", legsColor: "#1d4ed8" },
  { id: "bingo", name: "Bingo Pup", emoji: "🦊", role: "Animado", tag: "Inspirada en cachorrita naranja", perk: "🔄 Recarga 15% más rápido", speedMult: 1.04, reloadMult: 0.85, bodyColor: "#f97316", headColor: "#fdba74", accentColor: "#fef3c7", legsColor: "#c2410c" },
  { id: "cheems", name: "Cheems", emoji: "🐕", role: "Meme", tag: "Shiba táctico legendario", perk: "❤️ +15 de Vida máxima", speedMult: 1.0, hpBonus: 15, bodyColor: "#d97706", headColor: "#fcd34d", accentColor: "#dc2626", legsColor: "#92400e" },
  { id: "pepe", name: "Pepe Pro", emoji: "🐸", role: "Meme", tag: "Ranita meme con lentes", perk: "🎯 +18% de Precisión", speedMult: 1.01, spreadMult: 0.82, bodyColor: "#15803d", headColor: "#4ade80", accentColor: "#111827", legsColor: "#166534" },
  { id: "capy", name: "Capy Boss", emoji: "🍊", role: "Meme", tag: "Carpincho chill con mandarina", perk: "🩹 Empieza con +1 Botiquín", speedMult: 0.99, medkitBonus: 1, bodyColor: "#78350f", headColor: "#a16207", accentColor: "#fb923c", legsColor: "#451a03" }
];

export const WEAPONS = {
  M4A1: { id: "M4A1", name: "M4A1", roleEs: "Rifle", descEs: "Equilibrado a media distancia", damage: 21, headMult: 2.0, fireRate: 0.125, magSize: 30, reloadTime: 1.65, spread: 0.024, adsSpread: 0.008, pellets: 1, range: 135, zoom: 1.65, sniper: false, pitch: 1.0 },
  MP40: { id: "MP40", name: "MP40", roleEs: "Subfusil", descEs: "Disparo súper rápido de cerca", damage: 14, headMult: 1.85, fireRate: 0.078, magSize: 28, reloadTime: 1.4, spread: 0.042, adsSpread: 0.02, pellets: 1, range: 80, zoom: 1.45, sniper: false, pitch: 1.45 },
  M1887: { id: "M1887", name: "M1887", roleEs: "Escopeta", descEs: "Gran daño de cerca (7 perdigones)", damage: 14, headMult: 1.6, fireRate: 0.58, magSize: 2, reloadTime: 1.7, spread: 0.095, adsSpread: 0.065, pellets: 7, range: 48, zoom: 1.3, sniper: false, pitch: 0.55 },
  AWM: { id: "AWM", name: "AWM", roleEs: "Sniper", descEs: "Francotirador letal (usa MIRA x4)", damage: 78, headMult: 2.2, fireRate: 1.15, magSize: 5, reloadTime: 2.2, spread: 0.045, adsSpread: 0.002, pellets: 1, range: 200, zoom: 3.9, sniper: true, pitch: 0.42 }
};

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

// Custom Knitted Puppet Sprite: Cerdo Clima
export const CERDOCLIMA_RIG = {
  ready: false, w: 243, h: 280,
  full: null, fullW: null
};
loadRigAssets(CERDOCLIMA_RIG, {
  full: "./assets/cerdoclima.png"
});

export function drawRealisticWeapon(g, weapon, x, y, u, muzzleFlash = 0) {
  g.save();
  g.translate(x, y);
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

function drawCerdoClimaPuppet(g, w, h, scale, animPhase, opts, outlineOnly) {
  if (!CERDOCLIMA_RIG.ready) return false;
  const sprH = h * 1.28;
  const sprW = sprH * (CERDOCLIMA_RIG.w / CERDOCLIMA_RIG.h);
  const hop = Math.abs(Math.sin(animPhase)) * (h * 0.085);
  const tilt = Math.sin(animPhase) * 0.09;
  const ox = -sprW * 0.48;
  const oy = -sprH + sprH * 0.04 - hop;

  g.save();
  const px = ox + sprW * 0.48, py = oy + sprH * 0.85;
  g.translate(px, py);
  g.rotate(tilt);
  g.translate(-px, -py);

  if (outlineOnly) {
    const o = CERDOCLIMA_RIG.fullW;
    const pScaleX = sprW / CERDOCLIMA_RIG.w;
    const pScaleY = sprH / CERDOCLIMA_RIG.h;
    g.drawImage(o.canvas, ox - o.pad * pScaleX, oy - o.pad * pScaleY, o.canvas.width * pScaleX, o.canvas.height * pScaleY);
  } else {
    g.drawImage(CERDOCLIMA_RIG.full, ox, oy, sprW, sprH);
  }
  g.restore();

  if (!outlineOnly && opts.weapon) {
    drawRealisticWeapon(g, opts.weapon, sprW * 0.06, -sprH * 0.34 - hop, h / 11.2, opts.muzzleFlash || 0);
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
  if (charDef.id === "cerdoclima" && CERDOCLIMA_RIG.ready) {
    if (drawCerdoClimaPuppet(g, w, h, scale, animPhase, opts, outlineOnly)) return;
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
  const facing = opts.facing === -1 ? -1 : 1;

  g.save();
  g.translate(x, y);

  if (!opts.inAir && opts.shadow !== false) {
    g.fillStyle = "rgba(0, 0, 0, 0.34)";
    g.beginPath(); g.ellipse(0, 0, w * 0.65, w * 0.22, 0, 0, Math.PI * 2); g.fill();
  }

  if (opts.parachute) {
    const canopyY = -h * 1.92;
    const canopyW = w * 3.15;
    const canopyH = h * 0.46;
    const cells = 7;

    // 1) Tactical Harness & Converging Shroud Lines (A/B/C lines + risers)
    g.save();
    const riserLX = -w * 0.28, riserRX = w * 0.28, riserY = -h * 0.92;
    g.strokeStyle = "rgba(226, 232, 240, 0.72)";
    g.lineWidth = Math.max(0.85, scale * 0.022);
    for (let i = 0; i <= cells; i++) {
      const t = i / cells;
      const sx = (t - 0.5) * canopyW;
      const arch = Math.cos((t - 0.5) * Math.PI) * canopyH * 0.34;
      const sy = canopyY + canopyH * 0.58 - arch;
      const rx = i <= cells / 2 ? riserLX : riserRX;
      g.beginPath();
      g.moveTo(rx, riserY);
      g.lineTo(sx, sy);
      g.stroke();
    }
    // Thick webbing risers from shoulder harness
    g.strokeStyle = "#1e293b";
    g.lineWidth = Math.max(2.0, scale * 0.055);
    g.beginPath();
    g.moveTo(-w * 0.2, -h * 0.52); g.lineTo(riserLX, riserY);
    g.moveTo(w * 0.2, -h * 0.52); g.lineTo(riserRX, riserY);
    g.stroke();

    // 2) Realistic Multi-Cell Ram-Air Canopy (ripstop nylon shading + air vents)
    const cellPalette = ["#3f4d36", "#4b5a40", "#55644a", "#c2592b", "#55644a", "#4b5a40", "#3f4d36"];
    for (let i = 0; i < cells; i++) {
      const t0 = i / cells, t1 = (i + 1) / cells, tm = (t0 + t1) * 0.5;
      const x0 = (t0 - 0.5) * canopyW, x1 = (t1 - 0.5) * canopyW, xm = (tm - 0.5) * canopyW;
      const arch0 = Math.cos((t0 - 0.5) * Math.PI) * canopyH * 0.34;
      const arch1 = Math.cos((t1 - 0.5) * Math.PI) * canopyH * 0.34;
      const archM = Math.cos((tm - 0.5) * Math.PI) * canopyH * 0.38;

      const topY0 = canopyY - arch0, topY1 = canopyY - arch1, topYM = canopyY - archM - canopyH * 0.14;
      const botY0 = canopyY + canopyH * 0.58 - arch0, botY1 = canopyY + canopyH * 0.58 - arch1;

      const grad = g.createLinearGradient(xm, topYM, xm, botY0 + 8);
      grad.addColorStop(0, shadeHex(cellPalette[i], 1.22));
      grad.addColorStop(0.55, cellPalette[i]);
      grad.addColorStop(1, shadeHex(cellPalette[i], 0.62));

      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(x0, botY0);
      g.lineTo(x0, topY0);
      g.quadraticCurveTo(xm, topYM, x1, topY1);
      g.lineTo(x1, botY1);
      g.quadraticCurveTo(xm, (botY0 + botY1) * 0.5 - canopyH * 0.08, x0, botY0);
      g.closePath();
      g.fill();

      // Reinforced ripstop seam line
      g.strokeStyle = "rgba(15, 23, 42, 0.72)";
      g.lineWidth = Math.max(1.0, scale * 0.025);
      g.stroke();

      // Darkened ram-air intake vent opening under each cell
      g.fillStyle = "rgba(15, 23, 42, 0.55)";
      g.beginPath();
      g.ellipse(xm, (botY0 + botY1) * 0.5 - canopyH * 0.06, (x1 - x0) * 0.34, canopyH * 0.1, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  g.save();
  g.scale(facing, 1);
  g.save();
  g.shadowColor = "rgba(0, 0, 0, 0.45)";
  g.shadowBlur = Math.max(2, scale * 0.12);
  g.shadowOffsetY = Math.max(1, scale * 0.04);
  drawStickerBodyPass(g, charDef, w, h, scale, animPhase, opts, true);
  g.restore();
  drawStickerBodyPass(g, charDef, w, h, scale, animPhase, opts, false);
  g.restore();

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
