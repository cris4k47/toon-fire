import * as THREE from "./vendor/three.module.js";

export function buildElPuebloWorld(scene, T) {
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const obstacles = []; // { x, y, z, w, h, d, type, color, flatRoof }
  const villageRoads = [];

  // Shared PBR Materials
  const mat = {
    ground: new THREE.MeshStandardMaterial({ map: T.ground, roughness: 0.96, metalness: 0.0 }),
    road: new THREE.MeshStandardMaterial({ map: T.road, roughness: 0.94, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -1 }),
    stucco: new THREE.MeshStandardMaterial({ map: T.stuccoBrick, roughness: 0.92 }),
    cinder: new THREE.MeshStandardMaterial({ map: T.cinderblock, roughness: 0.94 }),
    tin: new THREE.MeshStandardMaterial({ map: T.corrugatedTin, roughness: 0.65, metalness: 0.35 }),
    terracotta: new THREE.MeshStandardMaterial({ map: T.terracotta, roughness: 0.88 }),
    wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.9 }),
    crate: new THREE.MeshStandardMaterial({ map: T.crate, roughness: 0.88 }),
    sandbag: new THREE.MeshStandardMaterial({ map: T.sandbag, roughness: 0.96 }),
    contTeal: new THREE.MeshStandardMaterial({ map: T.containerTeal, roughness: 0.65, metalness: 0.25 }),
    contRed: new THREE.MeshStandardMaterial({ map: T.containerRed, roughness: 0.65, metalness: 0.25 }),
    shedBlue: new THREE.MeshStandardMaterial({ map: T.shedBlue, roughness: 0.65, metalness: 0.28 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x3b4248, roughness: 0.6, metalness: 0.5 }),
    galvanized: new THREE.MeshStandardMaterial({ color: 0x8f989e, roughness: 0.55, metalness: 0.4 }),
    rustCap: new THREE.MeshStandardMaterial({ color: 0x7d513b, roughness: 0.78, metalness: 0.25 }),
    windowDark: new THREE.MeshStandardMaterial({ color: 0x161b1e, roughness: 0.3, metalness: 0.2 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.9 }),
    rim: new THREE.MeshStandardMaterial({ color: 0x787d82, roughness: 0.5, metalness: 0.5 }),
    bark: new THREE.MeshStandardMaterial({ color: 0x5c432d, roughness: 0.95 }),
    acaciaLeaf: new THREE.MeshStandardMaterial({ color: 0x526934, roughness: 0.9 }),
    acaciaLeaf2: new THREE.MeshStandardMaterial({ color: 0x62783d, roughness: 0.9 }),
    palmLeaf: new THREE.MeshStandardMaterial({ color: 0x4b6b33, roughness: 0.85, side: THREE.DoubleSide }),
    rock: new THREE.MeshStandardMaterial({ color: 0x8c7a62, roughness: 0.95 }),
    barrelRed: new THREE.MeshStandardMaterial({ color: 0x873b2b, roughness: 0.6, metalness: 0.3 }),
    barrelBlue: new THREE.MeshStandardMaterial({ color: 0x305770, roughness: 0.6, metalness: 0.3 }),
    truckRust: new THREE.MeshStandardMaterial({ color: 0x855540, roughness: 0.72, metalness: 0.25 }),
    truckOlive: new THREE.MeshStandardMaterial({ color: 0x6b7365, roughness: 0.72, metalness: 0.25 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x2a3b45, roughness: 0.2, metalness: 0.6 })
  };

  function addBox(w, h, d, x, y, z, material, parent = worldGroup, cast = true, recv = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 1. SKY DOME + VALLEY TERRAIN WITH REAL 3D SURROUNDING HILLS
  // =========================================================================
  {
    const sc = document.createElement("canvas");
    sc.width = 512; sc.height = 256;
    const sg = sc.getContext("2d");
    const grad = sg.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#5a85a3");
    grad.addColorStop(0.32, "#8db1c7");
    grad.addColorStop(0.50, "#d9d2bf");
    grad.addColorStop(0.56, "#e3d6bc");
    grad.addColorStop(1.0, "#9c8562");
    sg.fillStyle = grad; sg.fillRect(0, 0, 512, 256);
    // Warm sun glow on sky dome
    const sunG = sg.createRadialGradient(130, 86, 4, 130, 86, 65);
    sunG.addColorStop(0, "rgba(255,252,235,0.95)");
    sunG.addColorStop(0.3, "rgba(255,232,175,0.45)");
    sunG.addColorStop(1, "rgba(255,232,175,0)");
    sg.fillStyle = sunG; sg.fillRect(50, 10, 160, 150);
    // Wispy clouds
    sg.fillStyle = "rgba(255,252,245,0.35)";
    for (let i = 0; i < 16; i++) {
      sg.beginPath();
      sg.ellipse(Math.random() * 512, 42 + Math.random() * 58, 22 + Math.random() * 36, 7 + Math.random() * 10, 0, 0, Math.PI * 2);
      sg.fill();
    }
    const skyTex = new THREE.CanvasTexture(sc);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(280, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    worldGroup.add(sky);
  }

  // Valley Terrain: Flat playable El Pueblo center, rising naturally into ochre/olive hills around r > 94
  {
    const geo = new THREE.PlaneGeometry(420, 420, 68, 68);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vz = pos.getZ(i);
      const r = Math.hypot(vx, vz);
      if (r > 94) {
        const t = Math.min(1, (r - 94) / 75);
        const ridge = Math.sin(vx * 0.045) * Math.cos(vz * 0.045) * 9 + Math.sin((vx + vz) * 0.028) * 7;
        pos.setY(i, t * t * (26 + ridge));
      }
    }
    geo.computeVertexNormals();
    const terrain = new THREE.Mesh(geo, mat.ground);
    terrain.receiveShadow = true;
    worldGroup.add(terrain);
  }

  // =========================================================================
  // 2. DUSTY VILLAGE DIRT ROADS (matching mapa_1.jpeg)
  // =========================================================================
  function addRoad(x1, z1, x2, z2, width) {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
    const roadTex = T.road.clone();
    roadTex.needsUpdate = true;
    roadTex.repeat.set(1, Math.max(1, len / 10));
    const rMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, len), rMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = -Math.atan2(dx, dz);
    mesh.position.set(mx, 0.025, mz);
    mesh.receiveShadow = true;
    worldGroup.add(mesh);
    villageRoads.push({ x1, z1, x2, z2, halfW: width * 0.5 });
  }

  addRoad(-24, -96, -8, -4, 9.5);
  addRoad(-8, -4, 10, 96, 9.5);
  addRoad(-96, 22, -8, -4, 8.8);
  addRoad(-8, -4, 96, -24, 8.8);
  addRoad(-46, 8, -34, 46, 6.5);
  addRoad(-34, 46, 4, 42, 6.5);
  addRoad(8, 42, 48, 30, 6.5);
  addRoad(48, 30, 50, -18, 6.5);
  addRoad(-12, -38, 28, -56, 6.5);
  addRoad(28, -56, 52, -20, 6.5);
  addRoad(-46, 8, -52, -52, 6.5);

  // =========================================================================
  // 3. DETAILED 3D VILLAGE HOUSES (PORCHES, STAIRS, LADDERS, CORRUGATED ROOFS)
  // =========================================================================
  function buildVillageHouse(cfg) {
    const g = new THREE.Group();
    g.position.set(cfg.x, 0, cfg.z);
    const { w, h, d, style } = cfg;
    const wallMat = style === "concrete" ? mat.cinder : mat.stucco;

    // Main building body
    addBox(w, h, d, 0, h * 0.5, 0, wallMat, g);

    // Doors & recessed dark windows with wooden frames on all 4 sides
    const addOpening = (ow, oh, ox, oy, oz, isDoor) => {
      addBox(ow + 0.24, oh + 0.2, 0.18, ox, oy, oz, mat.wood, g, false, true);
      addBox(ow, oh, 0.22, ox, oy, oz, isDoor ? mat.wood : mat.windowDark, g, false, true);
    };
    const addSideOpening = (ow, oh, ox, oy, oz) => {
      addBox(0.18, oh + 0.2, ow + 0.24, ox, oy, oz, mat.wood, g, false, true);
      addBox(0.22, oh, ow, ox, oy, oz, mat.windowDark, g, false, true);
    };

    // Front (+z) and Back (-z)
    addOpening(1.6, 2.5, 0, 1.25, d * 0.5, true);
    if (w >= 11) {
      addOpening(1.7, 1.5, -w * 0.3, 2.4, d * 0.5, false);
      addOpening(1.7, 1.5, w * 0.3, 2.4, d * 0.5, false);
      addOpening(1.7, 1.5, -w * 0.28, 2.4, -d * 0.5, false);
      addOpening(1.7, 1.5, w * 0.28, 2.4, -d * 0.5, false);
    }
    addSideOpening(1.7, 1.5, -w * 0.5, 2.4, 0);
    addSideOpening(1.7, 1.5, w * 0.5, 2.4, 0);

    if (style === "concrete") {
      // 2-story concrete house from mapa_3: roof parapet walls, rooftop water tank, exterior stairs!
      addBox(w + 0.2, 0.9, 0.35, 0, h + 0.45, d * 0.5, mat.cinder, g);
      addBox(w + 0.2, 0.9, 0.35, 0, h + 0.45, -d * 0.5, mat.cinder, g);
      addBox(0.35, 0.9, d, -w * 0.5, h + 0.45, 0, mat.cinder, g);
      addBox(0.35, 0.9, d, w * 0.5, h + 0.45, 0, mat.cinder, g);
      // Rooftop black water tank (mapa_3!)
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.4, 12), mat.darkSteel);
      tank.position.set(w * 0.26, h + 0.7, -d * 0.2);
      tank.castShadow = true;
      g.add(tank);
      // Stepped exterior concrete staircase along front-left wall (mapa_3!)
      if (cfg.stairs) {
        const steps = 8;
        for (let s = 0; s < steps; s++) {
          const sh = (s + 1) * (h / steps);
          addBox(1.6, sh, 0.55, -w * 0.5 - 0.85, sh * 0.5, d * 0.38 - s * 0.62, mat.cinder, g);
        }
      }
    } else {
      // Pitched Gable Roof (Corrugated Rusty Tin or Terracotta Tiles!)
      const roofMat = style === "terracotta" ? mat.terracotta : mat.tin;
      const roofH = 2.0;
      const slopeLen = Math.hypot(d * 0.5 + 0.8, roofH);
      const slopeAng = Math.atan2(roofH, d * 0.5 + 0.8);

      const s1 = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.18, slopeLen), roofMat);
      s1.position.set(0, h + roofH * 0.5, (d * 0.5 + 0.8) * 0.5);
      s1.rotation.x = slopeAng;
      s1.castShadow = true; s1.receiveShadow = true;
      g.add(s1);

      const s2 = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.18, slopeLen), roofMat);
      s2.position.set(0, h + roofH * 0.5, -(d * 0.5 + 0.8) * 0.5);
      s2.rotation.x = -slopeAng;
      s2.castShadow = true; s2.receiveShadow = true;
      g.add(s2);

      // Wooden front covered porch + posts + steps (mapa_2 & mapa_5!)
      const porchD = 2.3;
      const awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.12, porchD + 0.5), mat.tin);
      awning.position.set(0, 3.15, d * 0.5 + porchD * 0.5);
      awning.rotation.x = 0.22;
      awning.castShadow = true; awning.receiveShadow = true;
      g.add(awning);
      // Porch wooden deck & posts
      addBox(w * 0.75, 0.28, porchD, 0, 0.14, d * 0.5 + porchD * 0.5, mat.wood, g);
      [-w * 0.34, -w * 0.12, w * 0.12, w * 0.34].forEach(px => {
        addBox(0.18, 2.9, 0.18, px, 1.55, d * 0.5 + porchD - 0.15, mat.wood, g);
      });

      // Leaning wooden ladder on select houses (mapa_4!)
      if (cfg.ladder) {
        const lad = new THREE.Group();
        lad.position.set(w * 0.5 + 0.7, 0, 1.5);
        lad.rotation.z = 0.22;
        addBox(0.1, h + 0.8, 0.1, 0, (h + 0.8) * 0.5, -0.35, mat.wood, lad);
        addBox(0.1, h + 0.8, 0.1, 0, (h + 0.8) * 0.5, 0.35, mat.wood, lad);
        for (let r = 0; r < 8; r++) addBox(0.08, 0.08, 0.7, 0, 0.5 + r * 0.68, 0, mat.wood, lad);
        g.add(lad);
      }
    }

    worldGroup.add(g);
    obstacles.push({ x: cfg.x, y: 0, z: cfg.z, w, h, d, type: "house", flatRoof: style === "concrete" });
  }

  const houses = [
    { x: -52, z: 40,  w: 13, h: 4.8, d: 11, style: "concrete", stairs: true },
    { x: -12, z: 56,  w: 13, h: 5.8, d: 11, style: "concrete", stairs: true },
    { x: -20, z: 18,  w: 12, h: 4.4, d: 10, style: "tin", ladder: true },
    { x: 38,  z: 48,  w: 14, h: 4.5, d: 11, style: "terracotta" },
    { x: 66,  z: 10,  w: 12, h: 4.6, d: 14, style: "terracotta", ladder: true },
    { x: -66, z: -10, w: 12, h: 4.5, d: 13, style: "tin", ladder: true },
    { x: -34, z: -18, w: 13, h: 4.6, d: 10, style: "concrete" },
    { x: -42, z: -56, w: 12, h: 4.5, d: 11, style: "tin" },
    { x: 6,   z: -26, w: 13, h: 4.8, d: 10, style: "tin", ladder: true },
    { x: -4,  z: -64, w: 13, h: 5.2, d: 10, style: "concrete", stairs: true },
    { x: 36,  z: -38, w: 11, h: 4.4, d: 12, style: "tin" },
    { x: 64,  z: -46, w: 11, h: 5.6, d: 11, style: "concrete" }
  ];
  houses.forEach(buildVillageHouse);

  // =========================================================================
  // 4. ICONIC 3D STEEL-TRUSS WATER TOWER OVERLOOK (mapa_1, mapa_2, mapa_3, mapa_5!)
  // =========================================================================
  {
    const wt = new THREE.Group();
    wt.position.set(17, 0, 14);
    const legH = 11.2;
    const corners = [[-2.4, -2.4], [2.4, -2.4], [2.4, 2.4], [-2.4, 2.4]];
    const topC = [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]];

    const addStrut = (p1, p2, r = 0.14) => {
      const v1 = new THREE.Vector3(...p1), v2 = new THREE.Vector3(...p2);
      const len = v1.distanceTo(v2);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6), mat.darkSteel);
      cyl.position.copy(v1).add(v2).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
      cyl.castShadow = true;
      wt.add(cyl);
    };

    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      addStrut([corners[i][0], 0, corners[i][1]], [topC[i][0], legH, topC[i][1]], 0.18);
      // Horizontal + X cross-bracing
      const mid1 = [(corners[i][0] + topC[i][0]) * 0.5, legH * 0.5, (corners[i][1] + topC[i][1]) * 0.5];
      const mid2 = [(corners[j][0] + topC[j][0]) * 0.5, legH * 0.5, (corners[j][1] + topC[j][1]) * 0.5];
      addStrut(mid1, mid2, 0.1);
      addStrut([corners[i][0], 0.4, corners[i][1]], mid2, 0.08);
      addStrut([corners[j][0], 0.4, corners[j][1]], mid1, 0.08);
      addStrut(mid1, [topC[j][0], legH, topC[j][1]], 0.08);
      addStrut(mid2, [topC[i][0], legH, topC[i][1]], 0.08);
    }

    // Catwalk ring + Handrail
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.32, 16), mat.darkSteel);
    deck.position.y = legH; deck.castShadow = true; deck.receiveShadow = true;
    wt.add(deck);

    const rail = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.08, 6, 20), mat.darkSteel);
    rail.rotation.x = Math.PI / 2; rail.position.y = legH + 1.0;
    wt.add(rail);

    // Cylindrical galvanized water tank + conical rusted cap
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 4.4, 18), mat.galvanized);
    tank.position.y = legH + 2.35; tank.castShadow = true;
    wt.add(tank);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 2.1, 18), mat.rustCap);
    roof.position.y = legH + 5.6; roof.castShadow = true;
    wt.add(roof);

    worldGroup.add(wt);
    obstacles.push({ x: 17, y: 0, z: 14, w: 5.2, h: 17, d: 5.2, type: "watertower" });
  }

  // Blue Corrugated Workshop Shed next to Water Tower
  {
    const sx = 34, sz = 12, sw = 8.5, sh = 4.4, sd = 11;
    addBox(sw, sh, sd, sx, sh * 0.5, sz, mat.shedBlue);
    const sRoof = new THREE.Mesh(new THREE.BoxGeometry(sw + 0.8, 0.2, sd + 0.8), mat.tin);
    sRoof.position.set(sx, sh + 0.2, sz); sRoof.rotation.z = 0.08; sRoof.castShadow = true;
    worldGroup.add(sRoof);
    obstacles.push({ x: sx, y: 0, z: sz, w: sw, h: sh, d: sd, type: "shed" });
  }

  // =========================================================================
  // 5. DETAILED 3D RUSTED PICKUP & FLATBED TRUCKS (mapa_2, mapa_3, mapa_5!)
  // =========================================================================
  function buildTruck(x, z, rotY, bodyMat, hasCargo = true) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    // 4 3D Tires + Rims
    [[-1.05, -1.75], [1.05, -1.75], [-1.05, 1.65], [1.05, 1.65]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 14), mat.tire);
      wheel.rotation.z = Math.PI / 2; wheel.position.set(wx, 0.48, wz); wheel.castShadow = true;
      g.add(wheel);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 10), mat.rim);
      hub.rotation.z = Math.PI / 2; hub.position.set(wx, 0.48, wz);
      g.add(hub);
    });

    // Chassis + Front Hood + Bumpers
    addBox(2.15, 0.55, 5.4, 0, 0.78, 0, bodyMat, g);
    addBox(2.05, 0.5, 1.65, 0, 1.25, 1.85, bodyMat, g);
    addBox(2.25, 0.24, 0.25, 0, 0.62, 2.75, mat.darkSteel, g);
    addBox(2.25, 0.24, 0.25, 0, 0.62, -2.75, mat.darkSteel, g);

    // Cab + Angled Windshield
    addBox(2.05, 1.15, 1.55, 0, 1.75, 0.45, bodyMat, g);
    addBox(1.82, 0.78, 1.6, 0, 1.82, 0.48, mat.glass, g);

    // Flatbed side walls + Cargo crates in truck bed (mapa_3!)
    addBox(2.15, 0.72, 0.14, 0, 1.38, -2.65, mat.wood, g);
    addBox(0.14, 0.72, 2.8, -1.0, 1.38, -1.25, mat.wood, g);
    addBox(0.14, 0.72, 2.8, 1.0, 1.38, -1.25, mat.wood, g);
    if (hasCargo) {
      addBox(1.3, 1.0, 1.3, 0, 1.55, -1.35, mat.crate, g);
    }

    worldGroup.add(g);
    const alongX = Math.abs(Math.sin(rotY)) > 0.7;
    obstacles.push({ x, y: 0, z, w: alongX ? 5.6 : 2.4, h: 2.35, d: alongX ? 2.4 : 5.6, type: "truck" });
  }

  buildTruck(-76, -2, 0.1, mat.truckRust, false);
  buildTruck(-3, -8, Math.PI * 0.48, mat.truckOlive, true);
  buildTruck(42, 74, Math.PI * 0.42, mat.truckRust, true);
  buildTruck(52, -74, -Math.PI * 0.45, mat.truckRust, false);

  // =========================================================================
  // 6. SHIPPING CONTAINERS, SANDBAGS, CINDERBLOCK WALLS, CRATES, BARRELS & PALLETS
  // =========================================================================
  // Containers
  addBox(4.0, 3.0, 9.0, -66, 1.5, -46, mat.contTeal);
  obstacles.push({ x: -66, y: 0, z: -46, w: 4.0, h: 3.0, d: 9.0, type: "container", color: "#3b686b" });
  addBox(9.0, 3.0, 4.0, 22, 1.5, -76, mat.contRed);
  obstacles.push({ x: 22, y: 0, z: -76, w: 9.0, h: 3.0, d: 4.0, type: "container", color: "#8a3c2c" });

  // Cinderblock Compound Walls (with stepped weathered top like mapa_3 & mapa_5!)
  const walls = [
    { x: -46, z: 24, w: 12, d: 0.9 }, { x: -24, z: 62, w: 0.9, d: 12 },
    { x: 58,  z: 24, w: 12, d: 0.9 }, { x: 74,  z: -8, w: 12, d: 0.9 },
    { x: -56, z: -30, w: 0.9, d: 12 }, { x: -16, z: -48, w: 0.9, d: 10 },
    { x: 14,  z: -82, w: 14, d: 0.9 }
  ];
  walls.forEach(wl => {
    addBox(wl.w, 1.85, wl.d, wl.x, 0.925, wl.z, mat.cinder);
    // Corner concrete pillars
    const dx = wl.w > wl.d ? wl.w * 0.5 : 0, dz = wl.d > wl.w ? wl.d * 0.5 : 0;
    addBox(1.15, 2.15, 1.15, wl.x - dx, 1.075, wl.z - dz, mat.cinder);
    addBox(1.15, 2.15, 1.15, wl.x + dx, 1.075, wl.z + dz, mat.cinder);
    obstacles.push({ x: wl.x, y: 0, z: wl.z, w: wl.w, h: 1.9, d: wl.d, type: "wall" });
  });

  // Stacked 3D Burlap Sandbag Barricades (tiered rounded sacks!)
  const sandbags = [
    { x: -16, z: -12, w: 4.6, d: 1.4 }, { x: 4, z: 4, w: 4.6, d: 1.4 },
    { x: 26,  z: 24,  w: 5.0, d: 1.4 }, { x: 32, z: -6, w: 5.0, d: 1.4 },
    { x: 56,  z: -28, w: 1.4, d: 5.2 }, { x: 52, z: -42, w: 4.8, d: 1.4 }
  ];
  sandbags.forEach(sb => {
    addBox(sb.w, 0.85, sb.d, sb.x, 0.425, sb.z, mat.sandbag);
    addBox(sb.w * 0.9, 0.65, sb.d * 0.82, sb.x, 1.15, sb.z, mat.sandbag);
    obstacles.push({ x: sb.x, y: 0, z: sb.z, w: sb.w, h: 1.5, d: sb.d, type: "sandbag" });
  });

  // Wooden Supply Crates + Leaning Wooden Pallets (mapa_2, mapa_3, mapa_4!)
  const crates = [
    { x: -64, z: -26, s: 2.2 }, { x: -58, z: -34, s: 1.9 },
    { x: -12, z: -14, s: 1.9 }, { x: 56,  z: 36,  s: 2.1 },
    { x: -20, z: 68,  s: 2.0 }, { x: 34,  z: -68, s: 2.0 }
  ];
  crates.forEach(c => {
    addBox(c.s, c.s, c.s, c.x, c.s * 0.5, c.z, mat.crate);
    // Secondary stacked smaller crate
    addBox(c.s * 0.62, c.s * 0.58, c.s * 0.62, c.x + 0.15, c.s + c.s * 0.29, c.z - 0.1, mat.crate);
    // Leaning wooden pallet
    const pal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 0.14), mat.wood);
    pal.position.set(c.x + c.s * 0.68, 0.62, c.z + 0.2);
    pal.rotation.z = -0.28; pal.castShadow = true;
    worldGroup.add(pal);
    obstacles.push({ x: c.x, y: 0, z: c.z, w: c.s + 0.4, h: c.s * 1.5, d: c.s + 0.4, type: "crate" });
  });

  // Rusty 3D Oil Barrels & Old Rubber Tires
  const barrels = [
    { x: -15, z: -15, red: true }, { x: -10, z: 10, red: false },
    { x: 14,  z: -22, red: true }, { x: 46,  z: -32, red: false },
    { x: -56, z: -18, red: true }, { x: 28,  z: 40, red: false }
  ];
  barrels.forEach(br => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.35, 14), br.red ? mat.barrelRed : mat.barrelBlue);
    drum.position.set(br.x, 0.675, br.z); drum.castShadow = true; drum.receiveShadow = true;
    worldGroup.add(drum);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.16, 8, 16), mat.tire);
    tire.rotation.x = Math.PI / 2; tire.position.set(br.x + 0.85, 0.16, br.z + 0.5); tire.castShadow = true;
    worldGroup.add(tire);
    obstacles.push({ x: br.x, y: 0, z: br.z, w: 1.0, h: 1.35, d: 1.0, type: "barrel" });
  });

  // Wooden Picket Fence along South-West road (mapa_2!)
  for (let i = 0; i < 14; i++) {
    const fz = -46 + i * 1.4;
    addBox(0.14, 1.35, 0.24, -4.5, 0.675, fz, mat.wood, worldGroup, true, true);
  }
  addBox(0.1, 0.14, 19, -4.5, 1.05, -36.5, mat.wood);
  addBox(0.1, 0.14, 19, -4.5, 0.45, -36.5, mat.wood);

  // =========================================================================
  // 7. WOODEN UTILITY POLES & SAGGING 3D OVERHEAD POWER LINES (mapa_2, mapa_3!)
  // =========================================================================
  const poles = [
    [-19, -64], [-13, -26], [-1, 16], [7, 54], [-54, 12], [26, -12], [58, -19]
  ];
  poles.forEach(([px, pz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 10.2, 8), mat.bark);
    pole.position.set(px, 5.1, pz); pole.castShadow = true;
    worldGroup.add(pole);
    addBox(2.6, 0.18, 0.18, px, 9.4, pz, mat.wood);
    addBox(1.8, 0.15, 0.15, px, 8.6, pz, mat.wood);
    const trans = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.85, 10), mat.darkSteel);
    trans.position.set(px + 0.35, 8.1, pz);
    worldGroup.add(trans);
  });

  const wireMat = new THREE.LineBasicMaterial({ color: 0x1a1c1e });
  [[0,1],[1,2],[2,3],[4,1],[1,5],[5,6]].forEach(([a, b]) => {
    const [x1, z1] = poles[a], [x2, z2] = poles[b];
    [-0.9, 0.9].forEach(off => {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(x1 + off, 9.4, z1),
        new THREE.Vector3((x1 + x2) * 0.5 + off, 7.9, (z1 + z2) * 0.5),
        new THREE.Vector3(x2 + off, 9.4, z2)
      );
      const pts = curve.getPoints(14);
      worldGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
    });
  });

  // =========================================================================
  // 8. 3D ACACIA TREES, TROPICAL PALM TREES & PERIMETER BOULDERS
  // =========================================================================
  function buildAcaciaTree(x, z, scale = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.45 * scale, 4.4 * scale, 7), mat.bark);
    trunk.position.y = 2.2 * scale; trunk.castShadow = true;
    g.add(trunk);

    // Forked branches + flat-topped sunlit Acacia canopy (mapa_2, mapa_5!)
    [[-1.6, 4.9, -0.8, 2.8], [1.7, 5.1, 0.9, 2.6], [0, 5.7, 0, 3.2]].forEach(([cx, cy, cz, r], idx) => {
      const crown = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 10, 7), idx % 2 === 0 ? mat.acaciaLeaf : mat.acaciaLeaf2);
      crown.scale.set(1.25, 0.42, 1.25);
      crown.position.set(cx * scale, cy * scale, cz * scale);
      crown.castShadow = true; crown.receiveShadow = true;
      g.add(crown);
    });
    worldGroup.add(g);
    obstacles.push({ x, y: 0, z, w: 1.2, h: 6.5 * scale, d: 1.2, type: "tree" });
  }

  function buildPalmTree(x, z, scale = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const h = 9.2 * scale;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.38 * scale, h, 8), mat.bark);
    trunk.position.y = h * 0.5; trunk.rotation.z = 0.08; trunk.castShadow = true;
    g.add(trunk);

    // 7 arched 3D palm fronds
    for (let k = 0; k < 7; k++) {
      const ang = (k / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.PlaneGeometry(0.95 * scale, 4.2 * scale), mat.palmLeaf);
      frond.position.set(-0.35 * scale + Math.cos(ang) * 1.6 * scale, h - 0.1 * scale, Math.sin(ang) * 1.6 * scale);
      frond.rotation.order = "YXZ";
      frond.rotation.y = -ang + Math.PI * 0.5;
      frond.rotation.x = 1.25;
      frond.castShadow = true;
      g.add(frond);
    }
    worldGroup.add(g);
    obstacles.push({ x, y: 0, z, w: 1.0, h, d: 1.0, type: "palm" });
  }

  const fixedTrees = [
    { x: 24, z: 22, palm: false }, { x: -38, z: 68, palm: false }, { x: -78, z: 54, palm: true },
    { x: -86, z: 36, palm: false }, { x: 84, z: 42, palm: false }, { x: 76, z: 66, palm: true },
    { x: 82, z: -14, palm: false }, { x: 74, z: -60, palm: false }, { x: -78, z: -66, palm: true },
    { x: -50, z: -84, palm: true }, { x: 4, z: 82, palm: false }, { x: 54, z: 82, palm: true },
    { x: -86, z: -26, palm: false }, { x: 18, z: -88, palm: false }, { x: 48, z: 22, palm: true }
  ];
  fixedTrees.forEach((t, i) => {
    if (t.palm) buildPalmTree(t.x, t.z, 0.95 + (i % 3) * 0.12);
    else buildAcaciaTree(t.x, t.z, 0.9 + (i % 3) * 0.12);
  });

  // Perimeter Rocky Boulders
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + 0.15, rad = 88 + (i % 3) * 7;
    const rx = Math.cos(ang) * rad, rz = Math.sin(ang) * rad;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2 + (i % 3) * 1.1, 0), mat.rock);
    rock.scale.set(1.3, 0.85, 1.1);
    rock.position.set(rx, 1.8, rz);
    rock.rotation.set(i * 0.5, i * 1.1, 0);
    rock.castShadow = true; rock.receiveShadow = true;
    worldGroup.add(rock);
    obstacles.push({ x: rx, y: 0, z: rz, w: 5.5, h: 4.0, d: 5.5, type: "rock" });
  }

  return { worldGroup, obstacles, villageRoads };
}
