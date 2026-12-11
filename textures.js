import * as THREE from "./vendor/three.module.js";

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, g: c.getContext("2d") };
}

function finalizeTex(canvas, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function addNoise(g, w, h, count, alpha = 0.08, minSize = 1, maxSize = 4) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const s = minSize + Math.random() * (maxSize - minSize);
    const dark = Math.random() < 0.55;
    g.fillStyle = dark ? `rgba(28, 20, 12, ${alpha})` : `rgba(255, 245, 225, ${alpha * 0.85})`;
    g.fillRect(x, y, s, s);
  }
}

export function createVillageTextures() {
  const T = {};

  // 1. Sun-baked dusty village ground (pebbles, dry ochre grass tufts, soil grain)
  {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = "#b09670";
    g.fillRect(0, 0, 512, 512);
    // Broad earthy patches
    for (let i = 0; i < 65; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, r = 20 + Math.random() * 65;
      const roll = Math.random();
      g.fillStyle = roll < 0.4 ? "rgba(116, 118, 66, 0.24)" : roll < 0.75 ? "rgba(146, 118, 80, 0.28)" : "rgba(86, 72, 48, 0.18)";
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    // Small pebbles & dry grass blades
    addNoise(g, 512, 512, 5500, 0.11, 1, 4);
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * 512, y = Math.random() * 512;
      g.strokeStyle = i % 2 === 0 ? "rgba(92, 98, 52, 0.45)" : "rgba(164, 146, 98, 0.45)";
      g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - 0.5) * 6, y - 4 - Math.random() * 5); g.stroke();
    }
    T.ground = finalizeTex(c, 18, 18);
  }

  // 2. Dusty village dirt road with wheel ruts & loose gravel
  {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = "#c9b08a";
    g.fillRect(0, 0, 256, 256);
    // Tire ruts running along Y
    const rutGrad1 = g.createLinearGradient(52, 0, 102, 0);
    rutGrad1.addColorStop(0, "rgba(115, 90, 58, 0)");
    rutGrad1.addColorStop(0.5, "rgba(115, 90, 58, 0.36)");
    rutGrad1.addColorStop(1, "rgba(115, 90, 58, 0)");
    g.fillStyle = rutGrad1; g.fillRect(52, 0, 50, 256);

    const rutGrad2 = g.createLinearGradient(154, 0, 204, 0);
    rutGrad2.addColorStop(0, "rgba(115, 90, 58, 0)");
    rutGrad2.addColorStop(0.5, "rgba(115, 90, 58, 0.36)");
    rutGrad2.addColorStop(1, "rgba(115, 90, 58, 0)");
    g.fillStyle = rutGrad2; g.fillRect(154, 0, 50, 256);

    // Edge dry grass border
    g.fillStyle = "rgba(104, 108, 60, 0.42)";
    g.fillRect(0, 0, 14, 256);
    g.fillRect(242, 0, 14, 256);
    addNoise(g, 256, 256, 2200, 0.12, 1, 3.5);
    T.road = finalizeTex(c, 1, 6);
  }

  // 3. Weathered Stucco + Exposed Red Brick Wall (mapa_2, mapa_4, mapa_5!)
  {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = "#cbbba3";
    g.fillRect(0, 0, 512, 512);

    // Subtle plaster mottling & water stains
    for (let i = 0; i < 45; i++) {
      g.fillStyle = i % 2 === 0 ? "rgba(130, 110, 86, 0.16)" : "rgba(235, 224, 205, 0.14)";
      g.beginPath(); g.arc(Math.random() * 512, Math.random() * 512, 24 + Math.random() * 70, 0, Math.PI * 2); g.fill();
    }

    // Exposed red clay brick patches (lower wall + corners like mapa_2 & mapa_4!)
    const drawBrickPatch = (bx, by, bw, bh) => {
      g.save();
      g.beginPath();
      g.rect(bx, by, bw, bh);
      g.clip();
      g.fillStyle = "#8a7a6a"; // mortar
      g.fillRect(bx, by, bw, bh);
      const rowH = 20, colW = 44;
      for (let r = 0; r * rowH < bh + rowH; r++) {
        const y = by + r * rowH;
        const off = (r % 2) * (colW * 0.5);
        for (let col = -1; col * colW < bw + colW; col++) {
          const x = bx + col * colW + off;
          const shade = 0.85 + Math.random() * 0.3;
          g.fillStyle = `rgb(${Math.min(255, Math.round(158 * shade))}, ${Math.round(82 * shade)}, ${Math.round(58 * shade)})`;
          g.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
        }
      }
      g.restore();
    };
    drawBrickPatch(0, 355, 512, 157);
    drawBrickPatch(20, 110, 115, 95);
    drawBrickPatch(350, 195, 130, 88);

    // Bottom dirt grime gradient
    const grime = g.createLinearGradient(0, 390, 0, 512);
    grime.addColorStop(0, "rgba(65, 48, 30, 0)");
    grime.addColorStop(1, "rgba(58, 42, 26, 0.42)");
    g.fillStyle = grime; g.fillRect(0, 390, 512, 122);
    addNoise(g, 512, 512, 3200, 0.08, 1, 3);
    T.stuccoBrick = finalizeTex(c, 1, 1);
  }

  // 4. Weathered Concrete Cinderblock Wall (mapa_3, mapa_5!)
  {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = "#989287";
    g.fillRect(0, 0, 512, 512);
    const bh = 32, bw = 64;
    for (let row = 0; row < 16; row++) {
      const y = row * bh;
      const off = (row % 2) * 32;
      for (let col = -1; col < 9; col++) {
        const x = col * bw + off;
        const v = 148 + Math.floor(Math.random() * 26);
        g.fillStyle = `rgb(${v}, ${v - 4}, ${v - 11})`;
        g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        g.strokeStyle = "rgba(55, 50, 44, 0.5)";
        g.lineWidth = 2;
        g.strokeRect(x + 1, y + 1, bw - 2, bh - 2);
      }
    }
    const grime = g.createLinearGradient(0, 380, 0, 512);
    grime.addColorStop(0, "rgba(62, 50, 34, 0)");
    grime.addColorStop(1, "rgba(62, 50, 34, 0.42)");
    g.fillStyle = grime; g.fillRect(0, 380, 512, 132);
    addNoise(g, 512, 512, 2600, 0.09, 1, 3);
    T.cinderblock = finalizeTex(c, 2, 1);
  }

  // 5. Corrugated Rusty Tin Roof (mapa_2, mapa_3, mapa_4, mapa_5!)
  {
    const { c, g } = makeCanvas(512, 512);
    g.fillStyle = "#8a8f94";
    g.fillRect(0, 0, 512, 512);
    // Vertical corrugation ribs
    for (let x = 0; x < 512; x += 12) {
      const grad = g.createLinearGradient(x, 0, x + 12, 0);
      grad.addColorStop(0, "#63686d");
      grad.addColorStop(0.45, "#a6acb2");
      grad.addColorStop(1, "#555a5f");
      g.fillStyle = grad;
      g.fillRect(x, 0, 12, 512);
    }
    // Horizontal sheet overlap seams
    g.fillStyle = "rgba(25, 20, 16, 0.55)";
    g.fillRect(0, 170, 512, 4);
    g.fillRect(0, 340, 512, 4);
    // Heavy rust streaks & patches
    for (let i = 0; i < 90; i++) {
      const rx = Math.random() * 512, ry = Math.random() * 512;
      const rw = 10 + Math.random() * 34, rh = 35 + Math.random() * 110;
      g.fillStyle = i % 2 === 0 ? "rgba(138, 68, 36, 0.42)" : "rgba(112, 52, 26, 0.34)";
      g.fillRect(rx, ry, rw, rh);
    }
    addNoise(g, 512, 512, 2400, 0.1, 1, 3);
    T.corrugatedTin = finalizeTex(c, 2, 2);
  }

  // 6. Terracotta Clay Tile Roof (mapa_1, mapa_5!)
  {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = "#8c4228";
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 24) {
      for (let x = 0; x < 256; x += 16) {
        const s = 0.85 + Math.random() * 0.28;
        g.fillStyle = `rgb(${Math.round(168 * s)}, ${Math.round(78 * s)}, ${Math.round(48 * s)})`;
        g.fillRect(x + 1, y + 1, 14, 21);
        g.fillStyle = "rgba(35, 18, 10, 0.35)";
        g.fillRect(x, y + 21, 16, 3);
      }
    }
    addNoise(g, 256, 256, 1200, 0.08, 1, 2.5);
    T.terracotta = finalizeTex(c, 3, 2);
  }

  // 7. Wooden Supply Crate Texture (planks, frame, diagonal brace)
  {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = "#9e774c";
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      g.fillStyle = y % 64 === 0 ? "#a88052" : "#966f45";
      g.fillRect(0, y, 256, 30);
      g.fillStyle = "#4d361d";
      g.fillRect(0, y + 30, 256, 2);
    }
    // Outer wooden border frame + diagonal cross-brace
    g.strokeStyle = "#5c4022";
    g.lineWidth = 24;
    g.strokeRect(12, 12, 232, 232);
    g.lineWidth = 18;
    g.beginPath(); g.moveTo(22, 22); g.lineTo(234, 234); g.stroke();
    g.strokeStyle = "#3b2713";
    g.lineWidth = 3;
    g.strokeRect(24, 24, 208, 208);
    addNoise(g, 256, 256, 1400, 0.1, 1, 3);
    T.crate = finalizeTex(c, 1, 1);
  }

  // 8. Stacked Burlap Sandbags Texture (mapa_2, mapa_4, mapa_5!)
  {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = "#5e4e38";
    g.fillRect(0, 0, 256, 256);
    const rows = 5, cols = 3, rh = 256 / rows, cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * cw + off, y = r * rh;
        const grad = g.createLinearGradient(x, y, x, y + rh);
        grad.addColorStop(0, "#cdb891");
        grad.addColorStop(0.55, "#b39c74");
        grad.addColorStop(1, "#786548");
        g.fillStyle = grad;
        g.beginPath();
        g.roundRect(x + 3, y + 3, cw - 6, rh - 5, 16);
        g.fill();
        g.strokeStyle = "rgba(45, 36, 24, 0.55)";
        g.lineWidth = 2;
        g.stroke();
      }
    }
    addNoise(g, 256, 256, 1800, 0.08, 1, 2.5);
    T.sandbag = finalizeTex(c, 2, 1);
  }

  // 9. Shipping Container / Rusted Metal Ribs (Teal & Rust Red)
  const makeContainerTex = (baseHex, darkHex) => {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = baseHex;
    g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 16) {
      g.fillStyle = darkHex;
      g.fillRect(x, 0, 6, 256);
      g.fillStyle = "rgba(255,255,255,0.08)";
      g.fillRect(x + 6, 0, 3, 256);
    }
    for (let i = 0; i < 30; i++) {
      g.fillStyle = "rgba(124, 58, 28, 0.35)";
      g.fillRect(Math.random() * 256, Math.random() * 256, 12 + Math.random() * 25, 18 + Math.random() * 50);
    }
    addNoise(g, 256, 256, 1200, 0.09, 1, 3);
    return finalizeTex(c, 2, 1);
  };
  T.containerTeal = makeContainerTex("#3b686b", "#264648");
  T.containerRed = makeContainerTex("#8a3c2c", "#5e251a");
  T.shedBlue = makeContainerTex("#4e6a7d", "#334754");

  // 10. Aged Wood Planks (porches, doors, fences, poles)
  {
    const { c, g } = makeCanvas(256, 256);
    g.fillStyle = "#6e5239";
    g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 24) {
      g.fillStyle = x % 48 === 0 ? "#785a3f" : "#654b34";
      g.fillRect(x, 0, 22, 256);
      g.fillStyle = "#3b2a1c";
      g.fillRect(x + 22, 0, 2, 256);
    }
    addNoise(g, 256, 256, 1200, 0.1, 1, 3);
    T.wood = finalizeTex(c, 1, 1);
  }

  return T;
}
