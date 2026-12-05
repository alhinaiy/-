import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BuildingType } from '../types/game';

// ============================================================================
// 🎨 AAA PROCEDURAL PBR MATERIAL PALETTE & GEOMETRY OPTIMIZATION CACHE
// Shared cached materials & merged static geometry helpers for 60 FPS
// ============================================================================
const matCache: Record<string, THREE.Material> = {};

function getMat(key: string, creator: () => THREE.Material): THREE.Material {
  if (!matCache[key]) {
    matCache[key] = creator();
  }
  return matCache[key];
}

export const GameMaterials = {
  // Stones & Masonry Foundations
  stoneDark: () => getMat('stoneDark', () => new THREE.MeshStandardMaterial({
    color: 0x242d38,
    roughness: 0.92,
    metalness: 0.12,
  })),
  stoneBase: () => getMat('stoneBase', () => new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.85,
    metalness: 0.15,
  })),
  stoneLight: () => getMat('stoneLight', () => new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.78,
    metalness: 0.08,
  })),
  stoneCarved: () => getMat('stoneCarved', () => new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.7,
    metalness: 0.2,
  })),
  marbleWhite: () => getMat('marbleWhite', () => new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.22,
    metalness: 0.1,
  })),
  obsidian: () => getMat('obsidian', () => new THREE.MeshStandardMaterial({
    color: 0x090d16,
    roughness: 0.15,
    metalness: 0.85,
  })),

  // Woods & Timbers
  woodDark: () => getMat('woodDark', () => new THREE.MeshStandardMaterial({
    color: 0x381807,
    roughness: 0.88,
    metalness: 0.02,
  })),
  woodPlanks: () => getMat('woodPlanks', () => new THREE.MeshStandardMaterial({
    color: 0x6d3209,
    roughness: 0.8,
    metalness: 0.04,
  })),
  woodLight: () => getMat('woodLight', () => new THREE.MeshStandardMaterial({
    color: 0xa15c1b,
    roughness: 0.75,
    metalness: 0.04,
  })),
  woodTrim: () => getMat('woodTrim', () => new THREE.MeshStandardMaterial({
    color: 0x4a220a,
    roughness: 0.82,
    metalness: 0.05,
  })),

  // Roof Tiles, Fabrics & Royal Paint
  roofRed: () => getMat('roofRed', () => new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.42,
    metalness: 0.12,
  })),
  roofCrimson: () => getMat('roofCrimson', () => new THREE.MeshStandardMaterial({
    color: 0x881337,
    roughness: 0.38,
    metalness: 0.18,
  })),
  roofNavy: () => getMat('roofNavy', () => new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    roughness: 0.4,
    metalness: 0.15,
  })),
  coatNavy: () => getMat('coatNavy', () => new THREE.MeshStandardMaterial({
    color: 0x0f2557,
    roughness: 0.52,
    metalness: 0.12,
  })),
  hatBlack: () => getMat('hatBlack', () => new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.65,
    metalness: 0.08,
  })),
  hatWhite: () => getMat('hatWhite', () => new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.48,
    metalness: 0.05,
  })),
  bannerBlue: () => getMat('bannerBlue', () => new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.45,
    metalness: 0.1,
    side: THREE.DoubleSide,
  })),
  bannerRed: () => getMat('bannerRed', () => new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.45,
    metalness: 0.1,
    side: THREE.DoubleSide,
  })),
  bannerGold: () => getMat('bannerGold', () => new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.35,
    metalness: 0.6,
    side: THREE.DoubleSide,
  })),
  parchment: () => getMat('parchment', () => new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.85,
    metalness: 0.02,
  })),
  ropeTan: () => getMat('ropeTan', () => new THREE.MeshStandardMaterial({
    color: 0xc29b61,
    roughness: 0.9,
    metalness: 0.02,
  })),

  // Metals, Armor & Ores
  ironSteel: () => getMat('ironSteel', () => new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.28,
    metalness: 0.9,
  })),
  ironDark: () => getMat('ironDark', () => new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.4,
    metalness: 0.9,
  })),
  bronzeArmor: () => getMat('bronzeArmor', () => new THREE.MeshStandardMaterial({
    color: 0xcd7f32,
    roughness: 0.35,
    metalness: 0.82,
  })),
  brassPolish: () => getMat('brassPolish', () => new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.26,
    metalness: 0.92,
  })),
  goldShine: () => getMat('goldShine', () => new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.2,
    metalness: 0.96,
    emissive: 0x78350f,
    emissiveIntensity: 0.25,
  })),
  goldOre: () => getMat('goldOre', () => new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.14,
    metalness: 1.0,
    emissive: 0x92400e,
    emissiveIntensity: 0.3,
  })),

  // Skin, Hair & Organic
  skinLight: () => getMat('skinLight', () => new THREE.MeshStandardMaterial({
    color: 0xf6d8b8,
    roughness: 0.65,
    metalness: 0.0,
  })),
  skinTan: () => getMat('skinTan', () => new THREE.MeshStandardMaterial({
    color: 0xd4a373,
    roughness: 0.65,
    metalness: 0.0,
  })),
  beardDark: () => getMat('beardDark', () => new THREE.MeshStandardMaterial({
    color: 0x2b1810,
    roughness: 0.88,
    metalness: 0.02,
  })),
  leatherBrown: () => getMat('leatherBrown', () => new THREE.MeshStandardMaterial({
    color: 0x582f0e,
    roughness: 0.72,
    metalness: 0.06,
  })),
  eyeWhite: () => getMat('eyeWhite', () => new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.0,
  })),
  eyeDark: () => getMat('eyeDark', () => new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.2,
    metalness: 0.1,
  })),

  // Special Glows & VFX Elements
  windowGlow: () => getMat('windowGlow', () => new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 1.85,
    roughness: 0.2,
  })),
  fireGlow: () => getMat('fireGlow', () => new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 2.4,
    roughness: 0.18,
  })),
  elixirGlow: () => getMat('elixirGlow', () => new THREE.MeshStandardMaterial({
    color: 0xd8b4fe,
    emissive: 0x9333ea,
    emissiveIntensity: 1.6,
    roughness: 0.15,
    transparent: true,
    opacity: 0.88,
  })),
  iceCrystal: () => getMat('iceCrystal', () => new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.4,
    roughness: 0.1,
    metalness: 0.35,
  })),
  foliagePine: () => getMat('foliagePine', () => new THREE.MeshStandardMaterial({
    color: 0x166534,
    roughness: 0.8,
    metalness: 0.04,
  })),
  foliageMid: () => getMat('foliageMid', () => new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.78,
    metalness: 0.04,
  })),
  foliageDark: () => getMat('foliageDark', () => new THREE.MeshStandardMaterial({
    color: 0x14532d,
    roughness: 0.85,
    metalness: 0.04,
  })),
  grassTerrain: () => getMat('grassTerrain', () => new THREE.MeshStandardMaterial({
    color: 0x22543d,
    roughness: 0.9,
    metalness: 0.05,
  })),
};

/**
 * Ensure every mesh casts and receives crisp shadows
 */
function enableShadows(mesh: THREE.Mesh): THREE.Mesh {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Helper to merge multiple BufferGeometries cleanly with normalized non-indexed attributes
 * for high-performance micro-details (nails, rivets, hollow shells, blades).
 */
function mergeParts(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = geometries.map((g) => {
    const nonIdx = g.index ? g.toNonIndexed() : g.clone();
    if (!nonIdx.attributes.normal) {
      nonIdx.computeVertexNormals();
    }
    // Strip uv if inconsistent across primitives, or keep matching attributes
    const pos = nonIdx.getAttribute('position');
    if (!nonIdx.getAttribute('uv') && pos) {
      nonIdx.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
    }
    return nonIdx;
  });

  const merged = mergeGeometries(normalized, false);
  geometries.forEach((g) => g.dispose());
  normalized.forEach((g) => g.dispose());
  return merged || new THREE.BoxGeometry(0.1, 0.1, 0.1);
}

/**
 * Helper to create an extruded 3D arch portal geometry
 */
function createArchExtrudeGeometry(outerW: number, outerH: number, innerW: number, innerH: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = outerW / 2;
  const ihw = innerW / 2;
  shape.moveTo(-hw, 0);
  shape.lineTo(-hw, outerH * 0.55);
  shape.absarc(0, outerH * 0.55, hw, Math.PI, 0, true);
  shape.lineTo(hw, 0);
  shape.lineTo(ihw, 0);
  shape.lineTo(ihw, innerH * 0.55);
  shape.absarc(0, innerH * 0.55, ihw, 0, Math.PI, false);
  shape.lineTo(-ihw, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.center();
  return geo;
}

/**
 * Helper to create an extruded royal shield crest geometry
 */
function createShieldCrestGeometry(w: number, h: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, h / 2);
  shape.lineTo(w / 2, h / 2);
  shape.lineTo(w / 2, -h * 0.1);
  shape.quadraticCurveTo(w * 0.35, -h * 0.45, 0, -h / 2);
  shape.quadraticCurveTo(-w * 0.35, -h * 0.45, -w / 2, -h * 0.1);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

// ============================================================================
// 🏛️ 1. ARCHITECTURAL CORE BUILDINGS (40 to 65+ Part Multi-Meshes)
// ============================================================================

/**
 * 👑 قاعة القيادة (Town Hall) - 62+ Precision Pieces
 * - 5 stacked grey stone foundation plinths
 * - 16 horizontal timber wall planks (4 walls x 4 planks)
 * - 8 dark corner & portal timber beams
 * - 6 stepped red pyramid roof tiers + 4 protruding edge beams (10 roof pieces)
 * - 4 detailed windows x 3 pieces (wood frame + glowing yellow glass + stone/wood sill = 12)
 * - 4 door pieces (extruded stone arch + 2 oak door leaves + brass handle)
 * - 4 flag pieces (pole + gold top sphere + silk wavingFlag + hanging cord)
 * - Micro-details: merged corner iron rivets, steps, royal extruded crest & level tiers
 */
export function createTownHall(level: number = 1): THREE.Group {
  const group = new THREE.Group();
  group.name = `TownHall_Lvl${level}`;

  // --- 1. الأساسات الحجرية: 5 مكعبات متراصة بتدرج رمادي (5 Meshes) ---
  const plinthSpecs: [number, number, number, number, THREE.Material][] = [
    [4.6, 0.16, 4.6, 0.08, GameMaterials.stoneDark()],
    [4.35, 0.16, 4.35, 0.24, GameMaterials.stoneBase()],
    [4.1, 0.16, 4.1, 0.40, GameMaterials.stoneCarved()],
    [3.88, 0.14, 3.88, 0.55, GameMaterials.stoneBase()],
    [3.68, 0.12, 3.68, 0.68, GameMaterials.stoneLight()],
  ];
  plinthSpecs.forEach(([w, h, d, y, mat]) => {
    const step = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));
    step.position.y = y;
    group.add(step);
  });

  // --- 2. الجدران الخشبية: 4 جدران × 4 ألواح أفقية (16 Meshes) ---
  const wallBaseY = 0.74;
  const plankH = 0.42;
  const plankGeoLong = new THREE.BoxGeometry(3.26, plankH - 0.03, 0.16);
  const plankGeoSide = new THREE.BoxGeometry(0.16, plankH - 0.03, 3.26);
  const plankMaterials = [
    GameMaterials.woodPlanks(),
    GameMaterials.woodLight(),
    GameMaterials.woodPlanks(),
    GameMaterials.woodTrim(),
  ];

  for (let row = 0; row < 4; row++) {
    const py = wallBaseY + row * plankH + plankH / 2;
    const mat = plankMaterials[row % plankMaterials.length];

    // Front wall plank
    const pFront = enableShadows(new THREE.Mesh(plankGeoLong, mat));
    pFront.position.set(0, py, 1.58);
    group.add(pFront);

    // Back wall plank
    const pBack = enableShadows(new THREE.Mesh(plankGeoLong, mat));
    pBack.position.set(0, py, -1.58);
    group.add(pBack);

    // Left wall plank
    const pLeft = enableShadows(new THREE.Mesh(plankGeoSide, mat));
    pLeft.position.set(-1.58, py, 0);
    group.add(pLeft);

    // Right wall plank
    const pRight = enableShadows(new THREE.Mesh(plankGeoSide, mat));
    pRight.position.set(1.58, py, 0);
    group.add(pRight);
  }

  // --- 3. 8 عوارض خشبية داكنة للزوايا والباب (8 Meshes) ---
  const cornerBeamGeo = new THREE.BoxGeometry(0.26, 1.78, 0.26);
  const darkWood = GameMaterials.woodDark();
  const cornerCoords: [number, number][] = [
    [-1.62, -1.62],
    [1.62, -1.62],
    [-1.62, 1.62],
    [1.62, 1.62],
  ];
  cornerCoords.forEach(([cx, cz]) => {
    const beam = enableShadows(new THREE.Mesh(cornerBeamGeo, darkWood));
    beam.position.set(cx, 1.63, cz);
    group.add(beam);
  });

  // 2 doorway vertical jamb beams + 2 structural wall mid-beams
  const doorBeamGeo = new THREE.BoxGeometry(0.16, 1.48, 0.22);
  const doorBeamL = enableShadows(new THREE.Mesh(doorBeamGeo, darkWood));
  doorBeamL.position.set(-0.56, 1.48, 1.66);
  group.add(doorBeamL);

  const doorBeamR = enableShadows(new THREE.Mesh(doorBeamGeo, darkWood));
  doorBeamR.position.set(0.56, 1.48, 1.66);
  group.add(doorBeamR);

  const sideMidBeamGeo = new THREE.BoxGeometry(0.18, 1.76, 0.18);
  const sideBeamL = enableShadows(new THREE.Mesh(sideMidBeamGeo, darkWood));
  sideBeamL.position.set(-1.66, 1.62, -0.75);
  group.add(sideBeamL);

  const sideBeamR = enableShadows(new THREE.Mesh(sideMidBeamGeo, darkWood));
  sideBeamR.position.set(1.66, 1.62, -0.75);
  group.add(sideBeamR);

  // --- 4. النوافذ (4 نوافذ × 3 قطع: إطار + زجاج متوهج + عتبة = 12 Meshes) ---
  const windowConfigs: [number, number, number, number][] = [
    [-1.1, 1.85, 1.68, 0],
    [1.1, 1.85, 1.68, 0],
    [-1.68, 1.85, 0.45, Math.PI / 2],
    [1.68, 1.85, 0.45, Math.PI / 2],
  ];

  // Build reusable merged window frame geometry (4 border bars merged)
  const fTop = new THREE.BoxGeometry(0.58, 0.07, 0.12).translate(0, 0.31, 0);
  const fBot = new THREE.BoxGeometry(0.58, 0.07, 0.12).translate(0, -0.31, 0);
  const fLeft = new THREE.BoxGeometry(0.07, 0.56, 0.12).translate(-0.255, 0, 0);
  const fRight = new THREE.BoxGeometry(0.07, 0.56, 0.12).translate(0.255, 0, 0);
  const winFrameGeo = mergeParts([fTop, fBot, fLeft, fRight]);
  const winGlassGeo = new THREE.BoxGeometry(0.44, 0.55, 0.06);
  const winSillGeo = new THREE.BoxGeometry(0.68, 0.09, 0.22);

  windowConfigs.forEach(([wx, wy, wz, ry]) => {
    // 1. Frame
    const frame = enableShadows(new THREE.Mesh(winFrameGeo, GameMaterials.woodDark()));
    frame.position.set(wx, wy, wz);
    frame.rotation.y = ry;
    group.add(frame);

    // 2. Glowing Yellow Glass
    const glass = enableShadows(new THREE.Mesh(winGlassGeo, GameMaterials.windowGlow()));
    glass.position.set(wx, wy, wz);
    glass.rotation.y = ry;
    group.add(glass);

    // 3. Protruding Sill
    const sill = enableShadows(new THREE.Mesh(winSillGeo, GameMaterials.stoneLight()));
    sill.position.set(
      wx + Math.sin(ry) * 0.05,
      wy - 0.37,
      wz + Math.cos(ry) * 0.05
    );
    sill.rotation.y = ry;
    group.add(sill);
  });

  // --- 5. الباب الملكي (4 Meshes: قوس علوي Extrude + دفتان خشبيتان + مقبض نحاسي) ---
  const doorArchGeo = createArchExtrudeGeometry(1.18, 1.38, 0.84, 1.15, 0.16);
  const doorArch = enableShadows(new THREE.Mesh(doorArchGeo, GameMaterials.stoneCarved()));
  doorArch.position.set(0, 1.42, 1.72);
  group.add(doorArch);

  const doorLeafGeo = new THREE.BoxGeometry(0.4, 1.22, 0.1);
  const doorLeafL = enableShadows(new THREE.Mesh(doorLeafGeo, GameMaterials.woodDark()));
  doorLeafL.position.set(-0.21, 1.35, 1.69);
  group.add(doorLeafL);

  const doorLeafR = enableShadows(new THREE.Mesh(doorLeafGeo, GameMaterials.woodDark()));
  doorLeafR.position.set(0.21, 1.35, 1.69);
  group.add(doorLeafR);

  const doorHandle = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 12), GameMaterials.goldShine()));
  doorHandle.position.set(0.11, 1.32, 1.77);
  group.add(doorHandle);

  // --- 6. السقف الهرمي المتدرج: 6 طبقات هرمية حمراء + 4 عوارض خشبية بارزة (10 Meshes) ---
  const roofTierSpecs: [number, number, number, THREE.Material][] = [
    [4.15, 0.24, 2.62, GameMaterials.roofCrimson()],
    [3.65, 0.24, 2.86, GameMaterials.roofRed()],
    [3.12, 0.24, 3.10, GameMaterials.roofCrimson()],
    [2.56, 0.24, 3.34, GameMaterials.roofRed()],
    [1.96, 0.24, 3.58, GameMaterials.roofCrimson()],
    [1.32, 0.34, 3.86, GameMaterials.roofRed()],
  ];
  roofTierSpecs.forEach(([w, h, y, mat]) => {
    const tier = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat));
    tier.position.y = y;
    group.add(tier);
  });

  // 4 Protruding Roof Corner Rafter Beams
  const rafterGeo = new THREE.BoxGeometry(0.18, 0.18, 2.95);
  const rafterAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
  rafterAngles.forEach((ang) => {
    const rafter = enableShadows(new THREE.Mesh(rafterGeo, GameMaterials.woodDark()));
    rafter.position.set(Math.sin(ang) * 1.15, 3.22, Math.cos(ang) * 1.15);
    rafter.rotation.y = ang;
    rafter.rotation.x = -0.58;
    group.add(rafter);
  });

  // --- 7. العلم والزخرفة: سارية + كرة ذهبية + قماش + حبل متدلي (4 Meshes) ---
  const poleBaseY = level >= 3 ? 5.15 : 4.05;

  const flagPole = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.85, 10), GameMaterials.brassPolish()));
  flagPole.position.set(0, poleBaseY + 0.85, 0);
  group.add(flagPole);

  const goldOrb = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), GameMaterials.goldShine()));
  goldOrb.position.set(0, poleBaseY + 1.82, 0);
  group.add(goldOrb);

  const flagBanner = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.04), GameMaterials.bannerBlue()));
  flagBanner.position.set(0.6, poleBaseY + 1.38, 0);
  flagBanner.name = 'wavingFlag';
  group.add(flagBanner);

  const hangingCord = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.85, 6), GameMaterials.ropeTan()));
  hangingCord.position.set(0.12, poleBaseY + 0.92, 0.05);
  hangingCord.rotation.z = 0.14;
  group.add(hangingCord);

  // --- 8. تفاصيل مجهرية إضافية: مسامير، درع الواجهة الملكي، درجات، وترقيات ---
  // Merged iron stud rivets along doorway beams & corners (1 merged mesh)
  const rivetParts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 4; i++) {
    const ry = 0.95 + i * 0.42;
    rivetParts.push(new THREE.SphereGeometry(0.04, 6, 6).translate(-1.62, ry, 1.76));
    rivetParts.push(new THREE.SphereGeometry(0.04, 6, 6).translate(1.62, ry, 1.76));
  }
  const mergedRivets = enableShadows(new THREE.Mesh(mergeParts(rivetParts), GameMaterials.brassPolish()));
  group.add(mergedRivets);

  // Extruded Royal Crest Shield above door
  const crestMesh = enableShadows(new THREE.Mesh(createShieldCrestGeometry(0.56, 0.68, 0.09), GameMaterials.goldShine()));
  crestMesh.position.set(0, 2.24, 1.74);
  group.add(crestMesh);

  // Front stone stairs (2 meshes)
  const stair1 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.18, 0.65), GameMaterials.stoneBase()));
  stair1.position.set(0, 0.09, 2.48);
  group.add(stair1);

  const stair2 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.18, 0.45), GameMaterials.stoneLight()));
  stair2.position.set(0, 0.27, 2.32);
  group.add(stair2);

  // Level 3+ Secondary Citadel Tower & Battlements
  if (level >= 3) {
    const upperKeep = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 1.5), GameMaterials.stoneCarved()));
    upperKeep.position.y = 4.35;
    group.add(upperKeep);

    const upperRoof = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.85, 4), GameMaterials.roofCrimson()));
    upperRoof.position.y = 5.25;
    upperRoof.rotation.y = Math.PI / 4;
    group.add(upperRoof);
  }

  // Level 7+ Royal Golden Corner Braziers
  if (level >= 7) {
    [[-1.95, -1.95], [1.95, -1.95], [-1.95, 1.95], [1.95, 1.95]].forEach(([bx, bz]) => {
      const brazier = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.45, 8), GameMaterials.goldShine()));
      brazier.position.set(bx, 0.92, bz);
      group.add(brazier);
    });
  }

  return group;
}

/**
 * ⛏️ منجم الذهب (Gold Mine) - 52+ Precision Pieces
 * - الكهف الصخري: نصف كرة + 10 صخور صغيرة متناثرة حول المدخل (11 قطعة)
 * - السكة الحديدية: 10 عوارض خشبية + 4 قضبان حديدية طويلة (14 قطعة)
 * - عربة المنجم: هيكل مفتوح (merged open hopper) + 4 عجلات دائرية + محورين حديديين + مقبض دفع (8 قطع)
 * - الذهب: 12 قطعة ذهب (كرات ومكعبات لامعة بخصائص metalness: 1.0) داخل العربة (12 قطعة)
 * - الأعمدة الخشبية الداعمة لسقف المنجم (4 أعمدة) + عارضة ومصباح (6+ قطع)
 */
export function createGoldMine(level: number = 1): THREE.Group {
  const mine = new THREE.Group();
  mine.name = `GoldMine_Lvl${level}`;

  // --- 1. الكهف الصخري: نصف كرة + 10 صخور صغيرة متناثرة حول المدخل (11 Meshes) ---
  const caveDome = enableShadows(
    new THREE.Mesh(
      new THREE.SphereGeometry(2.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      GameMaterials.stoneDark()
    )
  );
  caveDome.position.set(0, 0, -0.75);
  caveDome.scale.set(1.28, 1.12, 1.05);
  mine.add(caveDome);

  // Dark cave interior tunnel shadow plate
  const caveTunnel = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.45, 0.5), GameMaterials.obsidian()));
  caveTunnel.position.set(0, 0.72, -0.35);
  mine.add(caveTunnel);

  const scatteredRockCoords: [number, number, number, number][] = [
    [-1.65, 0.35, 0.25, 0.42],
    [-1.95, 0.28, 0.85, 0.34],
    [-1.45, 0.24, 1.35, 0.28],
    [-1.85, 0.42, -0.45, 0.46],
    [1.65, 0.38, 0.25, 0.44],
    [1.92, 0.26, 0.85, 0.32],
    [1.48, 0.24, 1.42, 0.28],
    [1.82, 0.44, -0.5, 0.45],
    [-0.95, 1.85, -0.2, 0.38],
    [0.95, 1.82, -0.25, 0.36],
  ];
  scatteredRockCoords.forEach(([rx, ry, rz, rad], idx) => {
    const rockGeo = idx % 2 === 0 ? new THREE.DodecahedronGeometry(rad, 0) : new THREE.SphereGeometry(rad, 7, 6);
    const rockMat = idx % 3 === 0 ? GameMaterials.stoneLight() : GameMaterials.stoneBase();
    const rock = enableShadows(new THREE.Mesh(rockGeo, rockMat));
    rock.position.set(rx, ry, rz);
    rock.scale.set(1.15, 0.82, 1.05);
    mine.add(rock);
  });

  // --- 2. الأعمدة الخشبية الداعمة لسقف المنجم (4 Meshes + 1 lintel beam) ---
  const pillarGeo = new THREE.BoxGeometry(0.24, 1.85, 0.24);
  const pillarPositions: [number, number][] = [
    [-0.92, -0.15],
    [0.92, -0.15],
    [-1.08, 0.55],
    [1.08, 0.55],
  ];
  pillarPositions.forEach(([px, pz]) => {
    const pillar = enableShadows(new THREE.Mesh(pillarGeo, GameMaterials.woodDark()));
    pillar.position.set(px, 0.92, pz);
    mine.add(pillar);
  });

  const roofLintel = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.24, 0.36), GameMaterials.woodTrim()));
  roofLintel.position.set(0, 1.86, 0.2);
  mine.add(roofLintel);

  // --- 3. السكة الحديدية: 10 عوارض خشبية + 4 قضبان حديدية طويلة (14 Meshes) ---
  const sleeperGeo = new THREE.BoxGeometry(1.24, 0.08, 0.16);
  for (let i = 0; i < 10; i++) {
    const sz = -0.35 + i * 0.27;
    const sleeper = enableShadows(new THREE.Mesh(sleeperGeo, GameMaterials.woodPlanks()));
    sleeper.position.set(0, 0.04, sz);
    mine.add(sleeper);
  }

  const mainRailGeo = new THREE.BoxGeometry(0.08, 0.1, 2.75);
  const guardRailGeo = new THREE.BoxGeometry(0.05, 0.06, 2.75);

  const railLeft = enableShadows(new THREE.Mesh(mainRailGeo, GameMaterials.ironSteel()));
  railLeft.position.set(-0.44, 0.12, 0.88);
  mine.add(railLeft);

  const railRight = enableShadows(new THREE.Mesh(mainRailGeo, GameMaterials.ironSteel()));
  railRight.position.set(0.44, 0.12, 0.88);
  mine.add(railRight);

  const guardLeft = enableShadows(new THREE.Mesh(guardRailGeo, GameMaterials.ironDark()));
  guardLeft.position.set(-0.56, 0.1, 0.88);
  mine.add(guardLeft);

  const guardRight = enableShadows(new THREE.Mesh(guardRailGeo, GameMaterials.ironDark()));
  guardRight.position.set(0.56, 0.1, 0.88);
  mine.add(guardRight);

  // --- 4. عربة المنجم: هيكل مفتوح + 4 عجلات + محورين + مقبض دفع (8 Meshes) ---
  const cartZ = 1.25;
  // Open-top hollow minecart hopper built via mergeParts so gold chunks nestle inside
  const cBottom = new THREE.BoxGeometry(0.96, 0.08, 1.12).translate(0, 0.04, 0);
  const cFront = new THREE.BoxGeometry(0.96, 0.48, 0.08).translate(0, 0.28, 0.52);
  const cBack = new THREE.BoxGeometry(0.96, 0.48, 0.08).translate(0, 0.28, -0.52);
  const cWallL = new THREE.BoxGeometry(0.08, 0.48, 0.96).translate(-0.44, 0.28, 0);
  const cWallR = new THREE.BoxGeometry(0.08, 0.48, 0.96).translate(0.44, 0.28, 0);
  const openCartGeo = mergeParts([cBottom, cFront, cBack, cWallL, cWallR]);

  const cartHopper = enableShadows(new THREE.Mesh(openCartGeo, GameMaterials.woodPlanks()));
  cartHopper.position.set(0, 0.28, cartZ);
  mine.add(cartHopper);

  // 4 circular iron wheels
  const wheelGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.09, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelCoords: [number, number][] = [
    [-0.48, cartZ - 0.34],
    [0.48, cartZ - 0.34],
    [-0.48, cartZ + 0.34],
    [0.48, cartZ + 0.34],
  ];
  wheelCoords.forEach(([wx, wz]) => {
    const wheel = enableShadows(new THREE.Mesh(wheelGeo, GameMaterials.ironDark()));
    wheel.position.set(wx, 0.22, wz);
    mine.add(wheel);
  });

  // 2 iron axles
  const axleGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.06, 8);
  axleGeo.rotateZ(Math.PI / 2);
  const axleF = enableShadows(new THREE.Mesh(axleGeo, GameMaterials.ironSteel()));
  axleF.position.set(0, 0.22, cartZ + 0.34);
  mine.add(axleF);

  const axleB = enableShadows(new THREE.Mesh(axleGeo, GameMaterials.ironSteel()));
  axleB.position.set(0, 0.22, cartZ - 0.34);
  mine.add(axleB);

  // Push handle bar at front/back of cart
  const pushHandle = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 6, 12, Math.PI), GameMaterials.ironSteel()));
  pushHandle.position.set(0, 0.72, cartZ + 0.56);
  pushHandle.rotation.x = Math.PI / 6;
  mine.add(pushHandle);

  // --- 5. الذهب: 12 قطعة ذهب (كرات ومكعبات metalness: 1.0) داخل العربة (12 Meshes) ---
  const goldMat = GameMaterials.goldOre();
  const sphereOreGeo = new THREE.SphereGeometry(0.14, 8, 8);
  const cubeOreGeo = new THREE.BoxGeometry(0.21, 0.19, 0.21);
  const goldPositions: [number, number, number, boolean][] = [
    [-0.22, 0.52, cartZ - 0.25, true],
    [0.0, 0.54, cartZ - 0.28, false],
    [0.22, 0.52, cartZ - 0.22, true],
    [-0.24, 0.54, cartZ + 0.02, false],
    [0.0, 0.58, cartZ + 0.0, true],
    [0.24, 0.54, cartZ + 0.04, false],
    [-0.2, 0.52, cartZ + 0.26, true],
    [0.02, 0.54, cartZ + 0.28, false],
    [0.22, 0.52, cartZ + 0.24, true],
    [-0.1, 0.72, cartZ - 0.08, false],
    [0.12, 0.74, cartZ + 0.08, true],
    [0.0, 0.82, cartZ + 0.0, false],
  ];
  goldPositions.forEach(([gx, gy, gz, isSphere], idx) => {
    const nugget = enableShadows(new THREE.Mesh(isSphere ? sphereOreGeo : cubeOreGeo, goldMat));
    nugget.position.set(gx, gy, gz);
    nugget.rotation.set(idx * 0.4, idx * 0.7, idx * 0.2);
    mine.add(nugget);
  });

  // Glowing Miner Lantern hanging on left beam
  const lantern = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), GameMaterials.windowGlow()));
  lantern.position.set(-1.08, 1.52, 0.72);
  mine.add(lantern);

  return mine;
}

/**
 * 📦 مخزن الموارد (Resource Storage / Granary)
 */
export function createStorage(level: number = 1): THREE.Group {
  const storage = new THREE.Group();
  storage.name = `Storage_Lvl${level}`;

  const base1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.35, 12), GameMaterials.stoneDark()));
  base1.position.y = 0.175;
  storage.add(base1);

  const base2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.25, 12), GameMaterials.stoneBase()));
  base2.position.y = 0.45;
  storage.add(base2);

  const siloBody = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.2, 16), GameMaterials.woodPlanks()));
  siloBody.position.y = 1.65;
  storage.add(siloBody);

  const hoopGeo = new THREE.TorusGeometry(1.64, 0.06, 6, 20);
  hoopGeo.rotateX(Math.PI / 2);
  const hoopMat = GameMaterials.ironSteel();
  [0.85, 1.65, 2.45].forEach((hy) => {
    const hoop = enableShadows(new THREE.Mesh(hoopGeo, hoopMat));
    hoop.position.y = hy;
    storage.add(hoop);
  });

  const roof = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 16), GameMaterials.brassPolish()));
  roof.position.y = 3.3;
  storage.add(roof);

  const spire = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.6, 8), GameMaterials.goldShine()));
  spire.position.y = 4.0;
  storage.add(spire);

  const hatch = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.15), GameMaterials.ironDark()));
  hatch.position.set(0, 0.95, 1.62);
  storage.add(hatch);

  const wheelHatch = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 4, 8), GameMaterials.goldShine()));
  wheelHatch.position.set(0, 0.95, 1.72);
  storage.add(wheelHatch);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const brace = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.4, 0.3), GameMaterials.woodDark()));
    brace.position.set(Math.cos(ang) * 1.7, 1.1, Math.sin(ang) * 1.7);
    brace.rotation.y = -ang;
    storage.add(brace);
  }

  const gauge = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8), GameMaterials.goldShine()));
  gauge.position.set(1.4, 1.65, 0.85);
  storage.add(gauge);

  return storage;
}

/**
 * 🧪 مضخة الإكسير (Elixir Pump)
 */
export function createElixirPump(level: number = 1): THREE.Group {
  const pump = new THREE.Group();
  pump.name = `ElixirPump_Lvl${level}`;

  const base1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.35, 12), GameMaterials.stoneDark()));
  base1.position.y = 0.175;
  pump.add(base1);

  const base2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.25, 12), GameMaterials.stoneBase()));
  base2.position.y = 0.45;
  pump.add(base2);

  const glassVat = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1.9, 16), GameMaterials.elixirGlow()));
  glassVat.position.y = 1.45;
  pump.add(glassVat);

  const innerCore = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.7, 12), GameMaterials.elixirGlow()));
  innerCore.position.y = 1.45;
  pump.add(innerCore);

  const ringGeo = new THREE.TorusGeometry(1.16, 0.06, 6, 16);
  ringGeo.rotateX(Math.PI / 2);
  const ringMat = GameMaterials.bronzeArmor();
  [0.6, 2.3].forEach((ry) => {
    const ring = enableShadows(new THREE.Mesh(ringGeo, ringMat));
    ring.position.y = ry;
    pump.add(ring);
  });

  const strutGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.9, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const strut = enableShadows(new THREE.Mesh(strutGeo, ringMat));
    strut.position.set(Math.cos(ang) * 1.15, 1.45, Math.sin(ang) * 1.15);
    pump.add(strut);
  }

  const dome = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), GameMaterials.bronzeArmor()));
  dome.position.y = 2.4;
  pump.add(dome);

  const pipe = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 6, 12, Math.PI), GameMaterials.bronzeArmor()));
  pipe.position.set(0.9, 1.6, 0);
  pipe.rotation.y = Math.PI / 2;
  pump.add(pipe);

  const valve = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 6), GameMaterials.ironSteel()));
  valve.position.set(1.48, 1.6, 0);
  valve.rotation.z = Math.PI / 2;
  valve.name = 'elixirValve';
  pump.add(valve);

  const dial = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 8), GameMaterials.brassPolish()));
  dial.position.set(0, 2.85, 0);
  pump.add(dial);

  const needle = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.04), GameMaterials.roofRed()));
  needle.position.set(0, 3.0, 0);
  pump.add(needle);

  return pump;
}

/**
 * 🪓 مخيم الحطابين (Wood Camp / Lumber Mill)
 */
export function createWoodCamp(level: number = 1): THREE.Group {
  const camp = new THREE.Group();
  camp.name = `WoodCamp_Lvl${level}`;

  const base = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 3.4), GameMaterials.stoneDark()));
  base.position.y = 0.125;
  camp.add(base);

  const logGeo = new THREE.CylinderGeometry(0.22, 0.22, 2.6, 8);
  logGeo.rotateZ(Math.PI / 2);
  const logMat = GameMaterials.woodPlanks();
  const logCoords: [number, number, number][] = [
    [0, 0.35, -0.75],
    [0, 0.35, -0.25],
    [0, 0.35, 0.25],
    [0, 0.75, -0.5],
    [0, 0.75, 0.0],
    [0, 1.15, -0.25],
  ];
  logCoords.forEach(([lx, ly, lz]) => {
    const log = enableShadows(new THREE.Mesh(logGeo, logMat));
    log.position.set(lx, ly, lz);
    camp.add(log);
  });

  const bench = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.0), GameMaterials.woodDark()));
  bench.position.set(0.65, 0.45, 0.95);
  camp.add(bench);

  const sawBlade = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 16), GameMaterials.ironSteel()));
  sawBlade.position.set(0.65, 0.82, 0.95);
  sawBlade.rotation.x = Math.PI / 2;
  camp.add(sawBlade);

  const guide1 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.08), GameMaterials.woodLight()));
  guide1.position.set(0.65, 0.75, 0.7);
  camp.add(guide1);

  const guide2 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.08), GameMaterials.woodLight()));
  guide2.position.set(0.65, 0.75, 1.2);
  camp.add(guide2);

  const block = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.5, 8), GameMaterials.woodDark()));
  block.position.set(-1.0, 0.45, 0.9);
  camp.add(block);

  const axeBlade = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.2), GameMaterials.ironSteel()));
  axeBlade.position.set(-1.0, 0.8, 0.9);
  camp.add(axeBlade);

  const axeHandle = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), GameMaterials.woodLight()));
  axeHandle.position.set(-1.0, 0.95, 0.8);
  axeHandle.rotation.x = Math.PI / 6;
  camp.add(axeHandle);

  return camp;
}

/**
 * ⛓️ منجم الحديد والمسبك (Iron Mine / Blacksmith Forge)
 */
export function createIronMine(level: number = 1): THREE.Group {
  const iron = new THREE.Group();
  iron.name = `IronMine_Lvl${level}`;

  const base1 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 3.4), GameMaterials.stoneDark()));
  base1.position.y = 0.125;
  iron.add(base1);

  const forge = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.35, 1.8, 10), GameMaterials.stoneBase()));
  forge.position.set(-0.6, 1.05, -0.4);
  iron.add(forge);

  const chimney = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 1.6, 8), GameMaterials.stoneDark()));
  chimney.position.set(-0.6, 2.7, -0.4);
  iron.add(chimney);

  const opening = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.3), GameMaterials.ironDark()));
  opening.position.set(-0.6, 0.7, 0.45);
  iron.add(opening);

  const fire = enableShadows(new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), GameMaterials.fireGlow()));
  fire.position.set(-0.6, 0.7, 0.4);
  iron.add(fire);

  const anvilBase = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.7), GameMaterials.ironDark()));
  anvilBase.position.set(0.85, 0.35, 0.5);
  iron.add(anvilBase);

  const anvilWaist = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.5), GameMaterials.ironSteel()));
  anvilWaist.position.set(0.85, 0.65, 0.5);
  iron.add(anvilWaist);

  const anvilHorn = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 6), GameMaterials.ironSteel()));
  anvilHorn.position.set(0.85, 0.75, 0.9);
  anvilHorn.rotation.x = Math.PI / 2;
  iron.add(anvilHorn);

  const trough = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 1.2), GameMaterials.woodDark()));
  trough.position.set(0.9, 0.35, -0.85);
  iron.add(trough);

  const water = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 1.08), GameMaterials.iceCrystal()));
  water.position.set(0.9, 0.5, -0.85);
  iron.add(water);

  const ingotGeo = new THREE.BoxGeometry(0.35, 0.12, 0.18);
  const ingotMat = GameMaterials.ironSteel();
  [
    [-0.5, 0.25, 1.0],
    [-0.1, 0.25, 1.0],
    [-0.3, 0.37, 1.0],
    [-0.2, 0.25, 1.25],
  ].forEach(([ix, iy, iz]) => {
    const ingot = enableShadows(new THREE.Mesh(ingotGeo, ingotMat));
    ingot.position.set(ix, iy, iz);
    iron.add(ingot);
  });

  return iron;
}

// ============================================================================
// 🏹 2. DEFENSIVE BATTLEMENTS & ARTILLERY (Multi-Meshes)
// ============================================================================

/**
 * 🏹 برج الرماة (Archer Tower)
 */
export function createArcherTower(level: number = 1): THREE.Group {
  const tower = new THREE.Group();
  tower.name = `ArcherTower_Lvl${level}`;

  const plinth1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.7, 0.45, 10), GameMaterials.stoneDark()));
  plinth1.position.y = 0.225;
  tower.add(plinth1);

  const plinth2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.35, 10), GameMaterials.stoneBase()));
  plinth2.position.y = 0.6;
  tower.add(plinth2);

  const stiltMat = GameMaterials.woodDark();
  const stiltGeo = new THREE.CylinderGeometry(0.13, 0.15, 3.8, 6);
  const stiltCoords: [number, number][] = [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]];
  stiltCoords.forEach(([x, z]) => {
    const s = enableShadows(new THREE.Mesh(stiltGeo, stiltMat));
    s.position.set(x, 2.5, z);
    tower.add(s);
  });

  const braceMat = GameMaterials.woodPlanks();
  const braceGeo = new THREE.BoxGeometry(1.9, 0.09, 0.09);
  [
    [0, 1.8, 0.85, 0.35, 0],
    [0, 1.8, -0.85, -0.35, 0],
    [0.85, 1.8, 0, 0.35, Math.PI / 2],
    [-0.85, 1.8, 0, -0.35, Math.PI / 2],
  ].forEach(([bx, by, bz, rotz, roty]) => {
    const brace = enableShadows(new THREE.Mesh(braceGeo, braceMat));
    brace.position.set(bx, by, bz);
    brace.rotation.z = rotz;
    brace.rotation.y = roty;
    tower.add(brace);
  });

  const deck = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.5, 0.38, 8), GameMaterials.woodPlanks()));
  deck.position.y = 4.4;
  tower.add(deck);

  const railGeo = new THREE.BoxGeometry(0.28, 0.65, 0.12);
  const railMat = GameMaterials.woodDark();
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
    const r = enableShadows(new THREE.Mesh(railGeo, railMat));
    r.position.set(Math.cos(a) * 1.55, 4.85, Math.sin(a) * 1.55);
    r.rotation.y = -a;
    tower.add(r);
  }

  const archerBody = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.75, 6), GameMaterials.bannerBlue()));
  archerBody.position.set(0, 5.0, 0);
  tower.add(archerBody);

  const archerHead = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), GameMaterials.skinLight()));
  archerHead.position.set(0, 5.5, 0);
  tower.add(archerHead);

  const hood = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.28, 6), GameMaterials.roofNavy()));
  hood.position.set(0, 5.68, 0);
  tower.add(hood);

  const bow = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 4, 10, Math.PI), GameMaterials.woodDark()));
  bow.position.set(0.35, 5.15, 0.2);
  bow.rotation.y = Math.PI / 4;
  tower.add(bow);

  const quiver = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.5, 6), GameMaterials.leatherBrown()));
  quiver.position.set(-0.15, 5.1, -0.2);
  quiver.rotation.z = -0.3;
  tower.add(quiver);

  const torch = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.12), GameMaterials.windowGlow()));
  torch.position.set(-1.1, 4.8, 1.1);
  tower.add(torch);

  return tower;
}

/**
 * 💣 المدفع الأرضي (Cannon)
 */
export function createCannon(level: number = 1): THREE.Group {
  const cannon = new THREE.Group();
  cannon.name = `Cannon_Lvl${level}`;

  const plinth1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.35, 14), GameMaterials.stoneDark()));
  plinth1.position.y = 0.175;
  cannon.add(plinth1);

  const plinth2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.45, 0.2, 14), GameMaterials.stoneCarved()));
  plinth2.position.y = 0.42;
  cannon.add(plinth2);

  const pivot = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.15, 10), GameMaterials.ironDark()));
  pivot.position.y = 0.55;
  cannon.add(pivot);

  const carriage = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.55, 1.6), GameMaterials.woodDark()));
  carriage.position.y = 0.75;
  cannon.add(carriage);

  const cheekL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.65, 1.2), GameMaterials.ironDark()));
  cheekL.position.set(-0.55, 1.15, 0.1);
  cannon.add(cheekL);

  const cheekR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.65, 1.2), GameMaterials.ironDark()));
  cheekR.position.set(0.55, 1.15, 0.1);
  cannon.add(cheekR);

  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.14, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = GameMaterials.ironSteel();
  const wheelCoords: [number, number][] = [[-0.72, -0.55], [0.72, -0.55], [-0.72, 0.55], [0.72, 0.55]];
  wheelCoords.forEach(([x, z]) => {
    const w = enableShadows(new THREE.Mesh(wheelGeo, wheelMat));
    w.position.set(x, 0.36, z);
    cannon.add(w);
  });

  const axleGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8);
  axleGeo.rotateZ(Math.PI / 2);
  const axle1 = enableShadows(new THREE.Mesh(axleGeo, GameMaterials.ironDark()));
  axle1.position.set(0, 0.36, -0.55);
  cannon.add(axle1);

  const axle2 = enableShadows(new THREE.Mesh(axleGeo, GameMaterials.ironDark()));
  axle2.position.set(0, 0.36, 0.55);
  cannon.add(axle2);

  const barrel = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 1.9, 14), GameMaterials.ironSteel()));
  barrel.position.set(0, 1.18, 0.1);
  barrel.rotation.x = -Math.PI / 6;
  cannon.add(barrel);

  const muzzleRing = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 14), GameMaterials.brassPolish()));
  muzzleRing.position.set(0, 1.76, 0.98);
  muzzleRing.rotation.x = -Math.PI / 6;
  cannon.add(muzzleRing);

  const knob = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), GameMaterials.ironDark()));
  knob.position.set(0, 0.6, -0.78);
  cannon.add(knob);

  const ballGeo = new THREE.SphereGeometry(0.16, 8, 8);
  const ballMat = GameMaterials.ironDark();
  [[-0.95, 0.22, 0.3], [-0.95, 0.22, 0.65], [-0.95, 0.48, 0.48]].forEach(([bx, by, bz]) => {
    const ball = enableShadows(new THREE.Mesh(ballGeo, ballMat));
    ball.position.set(bx, by, bz);
    cannon.add(ball);
  });

  return cannon;
}

/**
 * 💥 الهاون الدفاعي (Mortar)
 */
export function createMortar(level: number = 1): THREE.Group {
  const mortar = new THREE.Group();
  mortar.name = `Mortar_Lvl${level}`;

  const dais1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.9, 0.35, 12), GameMaterials.stoneDark()));
  dais1.position.y = 0.175;
  mortar.add(dais1);

  const dais2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.25, 12), GameMaterials.stoneBase()));
  dais2.position.y = 0.42;
  mortar.add(dais2);

  const mount = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 1.3), GameMaterials.ironDark()));
  mount.position.y = 0.72;
  mortar.add(mount);

  const bowl = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.38, 1.3, 12), GameMaterials.ironSteel()));
  bowl.position.set(0, 1.25, 0);
  bowl.rotation.x = -Math.PI / 4;
  mortar.add(bowl);

  const bowlRim = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 6, 12), GameMaterials.brassPolish()));
  bowlRim.position.set(0, 1.75, 0.5);
  bowlRim.rotation.x = -Math.PI / 4;
  mortar.add(bowlRim);

  const bore = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), GameMaterials.obsidian()));
  bore.position.set(0, 1.7, 0.45);
  bore.rotation.x = -Math.PI / 4;
  mortar.add(bore);

  const shellGeo = new THREE.SphereGeometry(0.19, 8, 8);
  const shellMat = GameMaterials.ironSteel();
  [
    [-0.85, 0.45, -0.45],
    [-0.55, 0.45, -0.45],
    [-0.25, 0.45, -0.45],
    [-0.7, 0.75, -0.45],
    [-0.4, 0.75, -0.45],
    [-0.55, 1.05, -0.45],
  ].forEach(([sx, sy, sz]) => {
    const shell = enableShadows(new THREE.Mesh(shellGeo, shellMat));
    shell.position.set(sx, sy, sz);
    mortar.add(shell);
  });

  const crate = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.55), GameMaterials.woodPlanks()));
  crate.position.set(0.85, 0.5, -0.45);
  mortar.add(crate);

  const hinge = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.67, 0.06, 0.08), GameMaterials.brassPolish()));
  hinge.position.set(0.85, 0.72, -0.45);
  mortar.add(hinge);

  return mortar;
}

/**
 * 🔥 برج الجحيم (Inferno Tower)
 */
export function createInfernoTower(level: number = 1): THREE.Group {
  const tower = new THREE.Group();
  tower.name = `InfernoTower_Lvl${level}`;

  const base1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 0.45, 8), GameMaterials.stoneDark()));
  base1.position.y = 0.225;
  tower.add(base1);

  const base2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.45, 0.35, 8), GameMaterials.obsidian()));
  base2.position.y = 0.55;
  tower.add(base2);

  const shaft = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.15, 3.2, 8), GameMaterials.obsidian()));
  shaft.position.y = 2.15;
  tower.add(shaft);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const rib = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.2, 0.3), GameMaterials.stoneDark()));
    rib.position.set(Math.cos(ang) * 0.95, 2.15, Math.sin(ang) * 0.95);
    rib.rotation.y = -ang;
    tower.add(rib);
  }

  const lavaCore = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 14), GameMaterials.fireGlow()));
  lavaCore.position.y = 4.1;
  tower.add(lavaCore);

  const corona = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 6, 16), GameMaterials.fireGlow()));
  corona.position.y = 4.1;
  corona.rotation.x = Math.PI / 2;
  tower.add(corona);

  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const horn = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.4, 6), GameMaterials.goldShine()));
    horn.position.set(Math.cos(angle) * 0.85, 3.9, Math.sin(angle) * 0.85);
    horn.rotation.x = Math.sin(angle) * 0.45;
    horn.rotation.z = -Math.cos(angle) * 0.45;
    tower.add(horn);
  }

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.5;
    const vent = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.4), GameMaterials.fireGlow()));
    vent.position.set(Math.cos(ang) * 1.3, 0.4, Math.sin(ang) * 1.3);
    vent.rotation.y = -ang;
    tower.add(vent);
  }

  return tower;
}

/**
 * 🧱 السور الدفاعي (Fortress Wall)
 */
export function createWall(level: number = 1): THREE.Group {
  const wall = new THREE.Group();
  wall.name = `Wall_Lvl${level}`;

  const wallHeight = 1.2 + level * 0.08;

  const stone = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.6, wallHeight, 0.65), GameMaterials.stoneBase()));
  stone.position.y = wallHeight / 2;
  wall.add(stone);

  const capstone = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 0.75), GameMaterials.stoneLight()));
  capstone.position.y = wallHeight + 0.08;
  wall.add(capstone);

  const toothL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.7), GameMaterials.stoneCarved()));
  toothL.position.set(-0.55, wallHeight + 0.28, 0);
  wall.add(toothL);

  const toothR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.7), GameMaterials.stoneCarved()));
  toothR.position.set(0.55, wallHeight + 0.28, 0);
  wall.add(toothR);

  if (level >= 4) {
    [-0.55, 0, 0.55].forEach((sx) => {
      const spike = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 4), GameMaterials.ironSteel()));
      spike.position.set(sx, wallHeight + 0.5, 0);
      wall.add(spike);
    });
  }

  return wall;
}

/**
 * 🏰 قلعة الكتيبة (Clan Castle)
 */
export function createClanCastle(level: number = 1): THREE.Group {
  const castle = new THREE.Group();
  castle.name = `ClanCastle_Lvl${level}`;

  const plinth1 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.4, 3.8), GameMaterials.stoneDark()));
  plinth1.position.y = 0.2;
  castle.add(plinth1);

  const plinth2 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 3.4), GameMaterials.stoneBase()));
  plinth2.position.y = 0.55;
  castle.add(plinth2);

  const keep = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 2.6), GameMaterials.stoneCarved()));
  keep.position.y = 1.7;
  castle.add(keep);

  const turretGeo = new THREE.CylinderGeometry(0.45, 0.5, 3.0, 8);
  const turretRoofGeo = new THREE.ConeGeometry(0.58, 0.9, 8);
  const turretCoords: [number, number][] = [[-1.35, -1.35], [1.35, -1.35], [-1.35, 1.35], [1.35, 1.35]];
  turretCoords.forEach(([tx, tz]) => {
    const t = enableShadows(new THREE.Mesh(turretGeo, GameMaterials.stoneDark()));
    t.position.set(tx, 1.85, tz);
    castle.add(t);

    const r = enableShadows(new THREE.Mesh(turretRoofGeo, GameMaterials.roofCrimson()));
    r.position.set(tx, 3.75, tz);
    castle.add(r);
  });

  const gate = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 0.15), GameMaterials.ironDark()));
  gate.position.set(0, 1.25, 1.32);
  castle.add(gate);

  const crest = enableShadows(new THREE.Mesh(createShieldCrestGeometry(0.7, 0.9, 0.12), GameMaterials.goldShine()));
  crest.position.set(0, 2.2, 1.36);
  castle.add(crest);

  const flagpole = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.8, 6), GameMaterials.brassPolish()));
  flagpole.position.set(0, 3.7, 0);
  castle.add(flagpole);

  const banner = enableShadows(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.65), GameMaterials.bannerGold()));
  banner.position.set(0.55, 4.2, 0);
  banner.name = 'wavingFlag';
  castle.add(banner);

  return castle;
}

/**
 * 🔮 مختبر الأبحاث ومصنع التعويذات (Arcane Lab / Spell Factory)
 * Preserves 'arcaneCrystal' & 'arcaneRing' names for VillageScene animations.
 */
function createArcaneBuilding(level: number = 1): THREE.Group {
  const lab = new THREE.Group();
  lab.name = `ArcaneBuilding_Lvl${level}`;

  const base = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.25, 0.4, 8), GameMaterials.stoneDark()));
  base.position.y = 0.2;
  lab.add(base);

  const body = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.65, 1.8, 8), GameMaterials.stoneCarved()));
  body.position.y = 1.3;
  lab.add(body);

  const dome = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.15, 8), GameMaterials.roofNavy()));
  dome.position.y = 2.75;
  lab.add(dome);

  const crystal = enableShadows(new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), GameMaterials.iceCrystal()));
  crystal.position.y = 4.05;
  crystal.name = 'arcaneCrystal';
  lab.add(crystal);

  const ring = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.06, 6, 20), GameMaterials.goldShine()));
  ring.position.y = 4.05;
  ring.rotation.x = Math.PI / 2;
  ring.name = 'arcaneRing';
  lab.add(ring);

  return lab;
}

/**
 * 🏛️ معبد الأبطال (Hero Temple)
 * Preserves 'templeFlame' name for VillageScene animations.
 */
function createHeroTemple(level: number = 1): THREE.Group {
  const temple = new THREE.Group();
  temple.name = `HeroTemple_Lvl${level}`;

  const step1 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.35, 4.0), GameMaterials.stoneDark()));
  step1.position.y = 0.175;
  temple.add(step1);

  const step2 = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 3.4), GameMaterials.marbleWhite()));
  step2.position.y = 0.525;
  temple.add(step2);

  const pillarGeo = new THREE.CylinderGeometry(0.18, 0.22, 2.2, 10);
  [[-1.35, -1.35], [1.35, -1.35], [-1.35, 1.35], [1.35, 1.35]].forEach(([px, pz]) => {
    const col = enableShadows(new THREE.Mesh(pillarGeo, GameMaterials.marbleWhite()));
    col.position.set(px, 1.8, pz);
    temple.add(col);
  });

  const pedestal = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.9, 8), GameMaterials.goldShine()));
  pedestal.position.y = 1.15;
  temple.add(pedestal);

  const flame = enableShadows(new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), GameMaterials.fireGlow()));
  flame.position.y = 2.15;
  flame.name = 'templeFlame';
  temple.add(flame);

  const roofRing = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.14, 6, 16), GameMaterials.goldShine()));
  roofRing.position.y = 2.95;
  roofRing.rotation.x = Math.PI / 2;
  temple.add(roofRing);

  return temple;
}

// ============================================================================
// 🌲 3. DETAILED ENVIRONMENT (Pine Trees & Granite Rocks)
// ============================================================================

/**
 * 🌲 شجرة الصنوبر الجبلية (Alpine Pine Tree) - 14+ Precision Pieces
 * - الجذع: أسطوانة رئيسية (1) + 4 جذور بارزة (4) + 3 عقد خشبية (3) = 8 قطع
 * - الأوراق: 6 مخاريط خضراء متدرجة الحجم ومائلة بزوايا عشوائية طفيفة = 6 قطع
 */
export function createPineTree(): THREE.Group {
  const tree = new THREE.Group();
  tree.name = 'AlpinePineTree';

  // 1: Main Cylindrical Bark Trunk
  const trunk = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 2.35, 10), GameMaterials.woodDark()));
  trunk.position.y = 1.175;
  tree.add(trunk);

  // 2 to 5: 4 Protruding Root Buttresses
  const rootGeo = new THREE.ConeGeometry(0.14, 0.65, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + 0.35;
    const root = enableShadows(new THREE.Mesh(rootGeo, GameMaterials.woodDark()));
    root.position.set(Math.cos(ang) * 0.34, 0.18, Math.sin(ang) * 0.34);
    root.rotation.x = Math.sin(ang) * 0.62;
    root.rotation.z = -Math.cos(ang) * 0.62;
    tree.add(root);
  }

  // 6 to 8: 3 Bark Knots on Trunk
  const knotGeo = new THREE.SphereGeometry(0.11, 7, 6);
  const knotConfigs: [number, number, number, number][] = [
    [0.24, 0.72, 0.08, 1.3],
    [-0.2, 1.18, 0.14, 1.1],
    [0.05, 1.56, -0.22, 1.0],
  ];
  knotConfigs.forEach(([kx, ky, kz, ks]) => {
    const knot = enableShadows(new THREE.Mesh(knotGeo, GameMaterials.woodTrim()));
    knot.position.set(kx, ky, kz);
    knot.scale.set(ks, 0.85, ks);
    tree.add(knot);
  });

  // 9 to 14: 6 Graduated Green Foliage Cones tilted at slight organic angles
  const coneTiers: [number, number, number, THREE.Material, number, number][] = [
    [1.68, 1.25, 1.95, GameMaterials.foliageDark(), 0.04, -0.03],
    [1.42, 1.15, 2.48, GameMaterials.foliagePine(), -0.05, 0.04],
    [1.18, 1.05, 2.98, GameMaterials.foliageDark(), 0.03, 0.05],
    [0.95, 0.95, 3.45, GameMaterials.foliageMid(), -0.04, -0.04],
    [0.72, 0.85, 3.9, GameMaterials.foliagePine(), 0.05, -0.02],
    [0.48, 0.78, 4.35, GameMaterials.foliageMid(), -0.03, 0.03],
  ];
  coneTiers.forEach(([radius, height, yPos, mat, rx, rz]) => {
    const cone = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(radius, height, 9), mat));
    cone.position.y = yPos;
    cone.rotation.x = rx + (Math.random() - 0.5) * 0.04;
    cone.rotation.z = rz + (Math.random() - 0.5) * 0.04;
    tree.add(cone);
  });

  return tree;
}

export function createTree(): THREE.Group {
  return createPineTree();
}

/**
 * 🪨 صخرة الجرانيت المنحوتة (Chiseled Granite Rock)
 */
export function createRock(): THREE.Group {
  const rock = new THREE.Group();
  rock.name = 'ChiseledRock';

  const r1 = enableShadows(new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), GameMaterials.stoneDark()));
  r1.position.set(0, 0.55, 0);
  r1.scale.set(1.35, 0.85, 1.15);
  rock.add(r1);

  const r2 = enableShadows(new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 0), GameMaterials.stoneLight()));
  r2.position.set(0.5, 0.35, 0.35);
  r2.scale.set(1.1, 0.9, 0.8);
  rock.add(r2);

  const r3 = enableShadows(new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 0), GameMaterials.stoneCarved()));
  r3.position.set(-0.45, 0.22, 0.4);
  rock.add(r3);

  return rock;
}

/**
 * 🌿 أرضية المعركة (Ground Terrain Tile)
 */
export function createGround(): THREE.Group {
  const ground = new THREE.Group();
  ground.name = 'ProceduralGround';

  const plane = enableShadows(new THREE.Mesh(new THREE.PlaneGeometry(60, 60), GameMaterials.grassTerrain()));
  plane.rotation.x = -Math.PI / 2;
  ground.add(plane);

  return ground;
}

// ============================================================================
// 🐾 4. HERO PET COMPANIONS
// ============================================================================

export function createPetModel(petType: string = 'hound'): THREE.Group {
  const pet = new THREE.Group();
  pet.name = `Pet_${petType}`;

  if (petType === 'dragonling' || petType === 'لهيب') {
    const body = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.65, 6), GameMaterials.roofRed()));
    body.position.y = 0.5;
    body.rotation.x = Math.PI / 4;
    pet.add(body);

    const head = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.38, 5), GameMaterials.roofCrimson()));
    head.position.set(0, 0.82, 0.28);
    head.rotation.x = Math.PI / 2;
    pet.add(head);

    const eyeL = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 4), GameMaterials.fireGlow()));
    eyeL.position.set(-0.12, 0.86, 0.32);
    pet.add(eyeL);

    const eyeR = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 4), GameMaterials.fireGlow()));
    eyeR.position.set(0.12, 0.86, 0.32);
    pet.add(eyeR);

    const wingGeom = new THREE.PlaneGeometry(0.65, 0.45);
    const wingL = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.fireGlow()));
    wingL.position.set(-0.38, 0.65, 0);
    wingL.rotation.y = -Math.PI / 4;
    pet.add(wingL);

    const wingR = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.fireGlow()));
    wingR.position.set(0.38, 0.65, 0);
    wingR.rotation.y = Math.PI / 4;
    pet.add(wingR);
  } else {
    const body = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.75), GameMaterials.woodDark()));
    body.position.y = 0.42;
    pet.add(body);

    const head = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.36), GameMaterials.woodPlanks()));
    head.position.set(0, 0.68, 0.4);
    pet.add(head);

    const snout = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.16, 0.26), GameMaterials.stoneDark()));
    snout.position.set(0, 0.6, 0.62);
    pet.add(snout);

    const earL = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), GameMaterials.woodDark()));
    earL.position.set(-0.13, 0.88, 0.34);
    pet.add(earL);

    const earR = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 4), GameMaterials.woodDark()));
    earR.position.set(0.13, 0.88, 0.34);
    pet.add(earR);

    const collar = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 8), GameMaterials.goldShine()));
    collar.position.set(0, 0.56, 0.3);
    pet.add(collar);

    const legGeo = new THREE.BoxGeometry(0.11, 0.38, 0.11);
    const legMat = GameMaterials.woodDark();
    [[-0.15, 0.2, -0.24], [0.15, 0.2, -0.24], [-0.15, 0.2, 0.24], [0.15, 0.2, 0.24]].forEach(([lx, ly, lz]) => {
      const leg = enableShadows(new THREE.Mesh(legGeo, legMat));
      leg.position.set(lx, ly, lz);
      pet.add(leg);
    });

    const tail = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.42, 4), GameMaterials.woodDark()));
    tail.position.set(0, 0.58, -0.45);
    tail.rotation.x = -Math.PI / 4;
    pet.add(tail);
  }

  pet.scale.set(0.9, 0.9, 0.9);
  return pet;
}

// ============================================================================
// 🚜 5. SIEGE ENGINES (Catapult & Battering Ram)
// ============================================================================

export function createSiegeModel(siegeType: string): THREE.Group {
  const siege = new THREE.Group();
  siege.name = `Siege_${siegeType}`;

  const chassis = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 1.4), GameMaterials.woodDark()));
  chassis.position.y = 0.58;
  siege.add(chassis);

  const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.22, 10);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = GameMaterials.ironSteel();
  [[-0.95, -0.7], [0.95, -0.7], [-0.95, 0.7], [0.95, 0.7]].forEach(([x, z]) => {
    const w = enableShadows(new THREE.Mesh(wheelGeo, wheelMat));
    w.position.set(x, 0.4, z);
    siege.add(w);
  });

  if (siegeType === 'siege_ram' || siegeType === 'كبش الحصار' || siegeType === 'ram') {
    const roofL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 1.3), GameMaterials.woodPlanks()));
    roofL.position.set(-0.42, 1.55, 0);
    roofL.rotation.z = Math.PI / 6;
    siege.add(roofL);

    const roofR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 1.3), GameMaterials.woodPlanks()));
    roofR.position.set(0.42, 1.55, 0);
    roofR.rotation.z = -Math.PI / 6;
    siege.add(roofR);

    const ramTrunk = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 2.3, 8), GameMaterials.woodDark()));
    ramTrunk.position.set(0, 0.95, 0.45);
    ramTrunk.rotation.x = Math.PI / 2;
    siege.add(ramTrunk);

    const ramHead = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.65, 6), GameMaterials.bronzeArmor()));
    ramHead.position.set(0, 0.95, 1.7);
    ramHead.rotation.x = Math.PI / 2;
    siege.add(ramHead);
  } else {
    const frameL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.3, 0.18), GameMaterials.woodPlanks()));
    frameL.position.set(-0.6, 1.25, 0);
    siege.add(frameL);

    const frameR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.3, 0.18), GameMaterials.woodPlanks()));
    frameR.position.set(0.6, 1.25, 0);
    siege.add(frameR);

    const axle = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.4, 8), GameMaterials.ironSteel()));
    axle.position.set(0, 1.6, 0);
    axle.rotation.z = Math.PI / 2;
    siege.add(axle);

    const arm = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.9, 0.18), GameMaterials.woodDark()));
    arm.position.set(0, 1.6, -0.4);
    arm.rotation.x = -0.55;
    siege.add(arm);

    const boulder = enableShadows(new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), GameMaterials.stoneBase()));
    boulder.position.set(0, 2.35, -0.85);
    siege.add(boulder);
  }

  siege.scale.set(1.2, 1.2, 1.2);
  return siege;
}

// ============================================================================
// 🦸‍♂️ 6. HERO LEGENDS (AAA 28+ Part Sculpted Anatomy)
// ============================================================================

/**
 * 🧭 البطل "الملاح الأعظم" (Grand Navigator Hero) - 31 Precision Pieces
 * - الجسم: رأس + عينان + لحية + جذع + ذراعان + ساقان (9 قطع)
 * - الملابس: معطف بحري بقطعتين + حزام بقطعتين + 3 أزرار ذهبية (7 قطع)
 * - القبعة البحرية: قاعدة سوداء + قمة بيضاء + شعار ذهبي + ريشة (4 قطع)
 * - السلاح: مقبض نحاسي + نصل معدني منحني (Extrude) + قبضة جلدية + حلقة حماية (4 قطع)
 * - الإكسسوارات: منظار من 3 قطع متدرجة + خريطة ملفوفة + حقيبة/جعبة جلدية (5 قطع)
 */
export function createHero_Navigator(): THREE.Group {
  const hero = new THREE.Group();
  hero.name = 'Hero_Navigator';

  // --- 1. الجسم: رأس + عينان + لحية + جذع + ذراعان + ساقان (9 Meshes) ---
  const head = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), GameMaterials.skinLight()));
  head.position.set(0, 1.66, 0);
  hero.add(head);

  const eyeL = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), GameMaterials.eyeDark()));
  eyeL.position.set(-0.085, 1.7, 0.22);
  hero.add(eyeL);

  const eyeR = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), GameMaterials.eyeDark()));
  eyeR.position.set(0.085, 1.7, 0.22);
  hero.add(eyeR);

  const beard = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.34, 7), GameMaterials.beardDark()));
  beard.position.set(0, 1.44, 0.16);
  beard.rotation.x = Math.PI;
  hero.add(beard);

  const torso = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.38), GameMaterials.coatNavy()));
  torso.position.set(0, 1.12, 0);
  hero.add(torso);

  const armGeo = new THREE.CylinderGeometry(0.1, 0.09, 0.64, 8);
  const armL = enableShadows(new THREE.Mesh(armGeo, GameMaterials.coatNavy()));
  armL.position.set(-0.4, 1.12, 0.06);
  armL.rotation.z = 0.18;
  hero.add(armL);

  const armR = enableShadows(new THREE.Mesh(armGeo, GameMaterials.coatNavy()));
  armR.position.set(0.4, 1.12, 0.12);
  armR.rotation.z = -0.22;
  armR.rotation.x = -0.35;
  hero.add(armR);

  const legGeo = new THREE.CylinderGeometry(0.12, 0.11, 0.74, 8);
  const legL = enableShadows(new THREE.Mesh(legGeo, GameMaterials.roofNavy()));
  legL.position.set(-0.16, 0.37, 0);
  hero.add(legL);

  const legR = enableShadows(new THREE.Mesh(legGeo, GameMaterials.roofNavy()));
  legR.position.set(0.16, 0.37, 0);
  hero.add(legR);

  // --- 2. الملابس: معطف بحري بقطعتين + حزام بقطعتين + 3 أزرار ذهبية (7 Meshes) ---
  const coatUpperLapels = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.42, 0.43), GameMaterials.coatNavy()));
  coatUpperLapels.position.set(0, 1.24, -0.01);
  hero.add(coatUpperLapels);

  const coatLowerSkirt = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.46, 10), GameMaterials.coatNavy()));
  coatLowerSkirt.position.set(0, 0.66, -0.02);
  hero.add(coatLowerSkirt);

  const beltStrap = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.46), GameMaterials.leatherBrown()));
  beltStrap.position.set(0, 0.84, 0);
  hero.add(beltStrap);

  const beltBuckle = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.08), GameMaterials.goldShine()));
  beltBuckle.position.set(0, 0.84, 0.24);
  hero.add(beltBuckle);

  const buttonGeo = new THREE.SphereGeometry(0.038, 6, 6);
  [1.36, 1.18, 1.02].forEach((by) => {
    const btn = enableShadows(new THREE.Mesh(buttonGeo, GameMaterials.goldShine()));
    btn.position.set(0, by, 0.22);
    hero.add(btn);
  });

  // --- 3. القبعة البحرية: قاعدة سوداء + قمة بيضاء + شعار ذهبي + ريشة (4 Meshes) ---
  const hatBlackBase = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.14, 12), GameMaterials.hatBlack()));
  hatBlackBase.position.set(0, 1.88, 0);
  hatBlackBase.scale.set(1.2, 1, 0.85);
  hero.add(hatBlackBase);

  const hatWhiteTop = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.22, 12), GameMaterials.hatWhite()));
  hatWhiteTop.position.set(0, 2.04, 0);
  hatWhiteTop.scale.set(1.12, 1, 0.82);
  hero.add(hatWhiteTop);

  const hatGoldEmblem = enableShadows(new THREE.Mesh(createShieldCrestGeometry(0.14, 0.16, 0.04), GameMaterials.goldShine()));
  hatGoldEmblem.position.set(0, 1.98, 0.29);
  hero.add(hatGoldEmblem);

  const hatFeather = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.44, 6), GameMaterials.roofRed()));
  hatFeather.position.set(-0.26, 2.22, -0.02);
  hatFeather.rotation.z = 0.45;
  hero.add(hatFeather);

  // --- 4. السلاح (السيف البحري): مقبض نحاسي + نصل معدني + قبضة جلدية + حلقة حماية (4 Meshes) ---
  const swordGroupX = 0.48;
  const swordGroupY = 0.96;
  const swordGroupZ = 0.36;

  const hiltBrass = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), GameMaterials.brassPolish()));
  hiltBrass.position.set(swordGroupX, swordGroupY - 0.14, swordGroupZ - 0.08);
  hero.add(hiltBrass);

  const gripLeather = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.22, 8), GameMaterials.leatherBrown()));
  gripLeather.position.set(swordGroupX, swordGroupY - 0.02, swordGroupZ);
  gripLeather.rotation.x = Math.PI / 5;
  hero.add(gripLeather);

  const guardRing = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 6, 12, Math.PI * 1.25), GameMaterials.goldShine()));
  guardRing.position.set(swordGroupX, swordGroupY + 0.06, swordGroupZ + 0.06);
  guardRing.rotation.y = Math.PI / 2;
  hero.add(guardRing);

  // Extruded curved saber blade
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0);
  bladeShape.lineTo(0.055, 0);
  bladeShape.quadraticCurveTo(0.1, 0.5, 0.02, 0.98);
  bladeShape.lineTo(-0.02, 0.92);
  bladeShape.quadraticCurveTo(0.04, 0.45, 0, 0);
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.024, bevelEnabled: false });
  bladeGeo.center();

  const metalBlade = enableShadows(new THREE.Mesh(bladeGeo, GameMaterials.ironSteel()));
  metalBlade.position.set(swordGroupX, swordGroupY + 0.48, swordGroupZ + 0.32);
  metalBlade.rotation.y = Math.PI / 2;
  metalBlade.rotation.x = Math.PI / 5;
  hero.add(metalBlade);

  // --- 5. الإكسسوارات: منظار 3 قطع + خريطة صغيرة + حقيبة (5 Meshes) ---
  // Telescope segmented into 3 stepped brass/leather tubes
  const tele1 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 10), GameMaterials.leatherBrown()));
  tele1.position.set(-0.46, 1.02, 0.22);
  tele1.rotation.x = Math.PI / 3;
  hero.add(tele1);

  const tele2 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 10), GameMaterials.brassPolish()));
  tele2.position.set(-0.46, 1.12, 0.39);
  tele2.rotation.x = Math.PI / 3;
  hero.add(tele2);

  const tele3 = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.18, 10), GameMaterials.goldShine()));
  tele3.position.set(-0.46, 1.2, 0.53);
  tele3.rotation.x = Math.PI / 3;
  hero.add(tele3);

  // Small Rolled Treasure Map Scroll
  const mapScroll = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.36, 10), GameMaterials.parchment()));
  mapScroll.position.set(-0.24, 0.86, 0.22);
  mapScroll.rotation.z = Math.PI / 3;
  hero.add(mapScroll);

  // Leather Satchel / Bag on hip
  const satchel = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.14), GameMaterials.leatherBrown()));
  satchel.position.set(-0.34, 0.72, -0.14);
  satchel.rotation.y = -0.35;
  hero.add(satchel);

  // Extra Naval Epaulet Pauldrons (2 Meshes)
  const epauletGeo = new THREE.BoxGeometry(0.22, 0.07, 0.18);
  const epL = enableShadows(new THREE.Mesh(epauletGeo, GameMaterials.goldShine()));
  epL.position.set(-0.36, 1.48, 0);
  hero.add(epL);

  const epR = enableShadows(new THREE.Mesh(epauletGeo, GameMaterials.goldShine()));
  epR.position.set(0.36, 1.48, 0);
  hero.add(epR);

  hero.scale.set(1.35, 1.35, 1.35);
  return hero;
}

/**
 * 👑 أبطال حرب الكتائب (Legendary Heroes Router)
 */
export function createHeroModel(heroType: string): THREE.Group {
  if (heroType === 'navigator' || heroType === 'الملاح الأعظم' || heroType === 'hero_navigator') {
    return createHero_Navigator();
  }

  const hero = new THREE.Group();
  hero.name = `Hero_${heroType}`;

  const legL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.75, 0.28), GameMaterials.stoneDark()));
  legL.position.set(-0.18, 0.38, 0);
  hero.add(legL);

  const legR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.75, 0.28), GameMaterials.stoneDark()));
  legR.position.set(0.18, 0.38, 0);
  hero.add(legR);

  const torso = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.85, 0.48), GameMaterials.ironSteel()));
  torso.position.y = 1.05;
  hero.add(torso);

  const head = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), GameMaterials.skinLight()));
  head.position.y = 1.62;
  hero.add(head);

  const pauldronGeo = new THREE.DodecahedronGeometry(0.22, 0);
  const pL = enableShadows(new THREE.Mesh(pauldronGeo, GameMaterials.brassPolish()));
  pL.position.set(-0.48, 1.4, 0);
  hero.add(pL);

  const pR = enableShadows(new THREE.Mesh(pauldronGeo, GameMaterials.brassPolish()));
  pR.position.set(0.48, 1.4, 0);
  hero.add(pR);

  if (heroType === 'desert_master' || heroType === 'سيد الصحراء' || heroType === 'hero_desert_master') {
    torso.material = GameMaterials.bronzeArmor();
    head.material = GameMaterials.skinTan();

    const turban = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.12, 6, 12), GameMaterials.goldShine()));
    turban.position.y = 1.78;
    turban.rotation.x = Math.PI / 2;
    hero.add(turban);

    const scimitarL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.04), GameMaterials.goldShine()));
    scimitarL.position.set(-0.55, 1.0, 0.32);
    scimitarL.rotation.z = 0.35;
    hero.add(scimitarL);

    const scimitarR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.04), GameMaterials.goldShine()));
    scimitarR.position.set(0.55, 1.0, 0.32);
    scimitarR.rotation.z = -0.35;
    hero.add(scimitarR);
  } else if (heroType === 'frost_monarch' || heroType === 'عاهل الصقيع' || heroType === 'hero_frost_monarch') {
    torso.material = GameMaterials.iceCrystal();
    legL.material = GameMaterials.iceCrystal();
    legR.material = GameMaterials.iceCrystal();

    const iceCrown = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.48, 6), GameMaterials.iceCrystal()));
    iceCrown.position.y = 1.95;
    hero.add(iceCrown);

    const staff = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 6), GameMaterials.iceCrystal()));
    staff.position.set(0.58, 1.15, 0.22);
    hero.add(staff);

    const staffOrb = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), GameMaterials.iceCrystal()));
    staffOrb.position.set(0.58, 2.15, 0.22);
    hero.add(staffOrb);
  } else {
    torso.material = GameMaterials.goldShine();
    legL.material = GameMaterials.goldShine();
    legR.material = GameMaterials.goldShine();

    const helm = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.48, 8), GameMaterials.goldShine()));
    helm.position.y = 1.72;
    hero.add(helm);

    const broadsword = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 0.05), GameMaterials.ironSteel()));
    broadsword.position.set(0.58, 1.05, 0.28);
    hero.add(broadsword);

    const crossguard = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.1), GameMaterials.goldShine()));
    crossguard.position.set(0.58, 0.7, 0.28);
    hero.add(crossguard);
  }

  hero.scale.set(1.35, 1.35, 1.35);
  return hero;
}

// ============================================================================
// ⚔️ 7. COMBAT TROOP REPERTOIRE (AAA Multi-Part Characters)
// ============================================================================

export function createBarbarian(): THREE.Group {
  const troop = new THREE.Group();
  troop.name = 'Troop_Barbarian';

  const legL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.2), GameMaterials.leatherBrown()));
  legL.position.set(-0.14, 0.275, 0);
  troop.add(legL);

  const legR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.2), GameMaterials.leatherBrown()));
  legR.position.set(0.14, 0.275, 0);
  troop.add(legR);

  const torso = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.65, 0.36), GameMaterials.skinLight()));
  torso.position.y = 0.85;
  troop.add(torso);

  const strap = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.38), GameMaterials.leatherBrown()));
  strap.position.y = 0.85;
  strap.rotation.z = 0.5;
  troop.add(strap);

  const head = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), GameMaterials.skinLight()));
  head.position.y = 1.32;
  troop.add(head);

  const helm = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.22, 8), GameMaterials.ironSteel()));
  helm.position.y = 1.45;
  troop.add(helm);

  const hornL = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 5), GameMaterials.goldShine()));
  hornL.position.set(-0.28, 1.58, 0);
  hornL.rotation.z = -0.55;
  troop.add(hornL);

  const hornR = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 5), GameMaterials.goldShine()));
  hornR.position.set(0.28, 1.58, 0);
  hornR.rotation.z = 0.55;
  troop.add(hornR);

  const sword = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.04), GameMaterials.ironSteel()));
  sword.position.set(0.38, 0.75, 0.22);
  troop.add(sword);

  const hilt = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.08), GameMaterials.brassPolish()));
  hilt.position.set(0.38, 0.45, 0.22);
  troop.add(hilt);

  const shield = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 10), GameMaterials.woodDark()));
  shield.position.set(-0.35, 0.75, 0.2);
  shield.rotation.x = Math.PI / 2;
  troop.add(shield);

  const boss = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), GameMaterials.goldShine()));
  boss.position.set(-0.35, 0.75, 0.26);
  troop.add(boss);

  return troop;
}

export function createGiant(): THREE.Group {
  const giant = new THREE.Group();
  giant.name = 'Troop_Giant';

  const legL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.8, 0.45), GameMaterials.stoneDark()));
  legL.position.set(-0.32, 0.4, 0);
  giant.add(legL);

  const legR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.8, 0.45), GameMaterials.stoneDark()));
  legR.position.set(0.32, 0.4, 0);
  giant.add(legR);

  const body = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.55, 1.0), GameMaterials.stoneDark()));
  body.position.y = 1.45;
  giant.add(body);

  const giantHead = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), GameMaterials.stoneBase()));
  giantHead.position.y = 2.45;
  giant.add(giantHead);

  const eyeL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.05), GameMaterials.windowGlow()));
  eyeL.position.set(-0.16, 2.48, 0.32);
  giant.add(eyeL);

  const eyeR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.05), GameMaterials.windowGlow()));
  eyeR.position.set(0.16, 2.48, 0.32);
  giant.add(eyeR);

  const fistGeom = new THREE.DodecahedronGeometry(0.4, 0);
  const fistMat = GameMaterials.stoneLight();
  const leftFist = enableShadows(new THREE.Mesh(fistGeom, fistMat));
  leftFist.position.set(-0.95, 0.95, 0.4);
  giant.add(leftFist);

  const rightFist = enableShadows(new THREE.Mesh(fistGeom, fistMat));
  rightFist.position.set(0.95, 0.95, 0.4);
  giant.add(rightFist);

  const belt = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 1.05), GameMaterials.woodDark()));
  belt.position.y = 0.85;
  giant.add(belt);

  giant.scale.set(1.35, 1.35, 1.35);
  return giant;
}

export function createArcher(): THREE.Group {
  const archer = new THREE.Group();
  archer.name = 'Troop_Archer';

  const legL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.16), GameMaterials.leatherBrown()));
  legL.position.set(-0.1, 0.25, 0);
  archer.add(legL);

  const legR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.16), GameMaterials.leatherBrown()));
  legR.position.set(0.1, 0.25, 0);
  archer.add(legR);

  const body = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.72, 6), GameMaterials.bannerBlue()));
  body.position.y = 0.75;
  archer.add(body);

  const head = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), GameMaterials.skinLight()));
  head.position.y = 1.25;
  archer.add(head);

  const hair = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.35, 6), GameMaterials.roofNavy()));
  hair.position.set(0, 1.45, 0);
  archer.add(hair);

  const bow = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 4, 10, Math.PI), GameMaterials.woodDark()));
  bow.position.set(0.28, 0.85, 0.22);
  bow.rotation.y = Math.PI / 4;
  archer.add(bow);

  const quiver = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.5, 6), GameMaterials.leatherBrown()));
  quiver.position.set(-0.15, 0.85, -0.18);
  quiver.rotation.z = -0.3;
  archer.add(quiver);

  return archer;
}

export function createDragon(): THREE.Group {
  const dragon = new THREE.Group();
  dragon.name = 'Troop_Dragon';

  const dragonMat = GameMaterials.roofRed();

  const body = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.7, 1.7, 8), dragonMat));
  body.position.y = 1.8;
  body.rotation.x = Math.PI / 4;
  dragon.add(body);

  const head = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 6), dragonMat));
  head.position.set(0, 2.55, 0.85);
  head.rotation.x = Math.PI / 2;
  dragon.add(head);

  const eyeL = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), GameMaterials.fireGlow()));
  eyeL.position.set(-0.25, 2.65, 0.9);
  dragon.add(eyeL);

  const eyeR = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), GameMaterials.fireGlow()));
  eyeR.position.set(0.25, 2.65, 0.9);
  dragon.add(eyeR);

  const hornL = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.45, 4), GameMaterials.goldShine()));
  hornL.position.set(-0.25, 2.85, 0.55);
  hornL.rotation.x = -Math.PI / 6;
  dragon.add(hornL);

  const hornR = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.45, 4), GameMaterials.goldShine()));
  hornR.position.set(0.25, 2.85, 0.55);
  hornR.rotation.x = -Math.PI / 6;
  dragon.add(hornR);

  const wingGeom = new THREE.PlaneGeometry(1.9, 1.2);
  const leftWing = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.fireGlow()));
  leftWing.position.set(-1.05, 2.0, 0);
  leftWing.rotation.set(Math.PI / 4, -Math.PI / 6, 0);
  dragon.add(leftWing);

  const rightWing = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.fireGlow()));
  rightWing.position.set(1.05, 2.0, 0);
  rightWing.rotation.set(Math.PI / 4, Math.PI / 6, 0);
  dragon.add(rightWing);

  const tail = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.4, 6), dragonMat));
  tail.position.set(0, 1.1, -0.9);
  tail.rotation.x = -Math.PI / 3;
  dragon.add(tail);

  dragon.scale.set(1.2, 1.2, 1.2);
  return dragon;
}

function createPekka(): THREE.Group {
  const pekka = new THREE.Group();
  pekka.name = 'Troop_PEKKA';

  const armor = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 0.55), GameMaterials.obsidian()));
  armor.position.y = 0.85;
  pekka.add(armor);

  const visor = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.12), GameMaterials.iceCrystal()));
  visor.position.set(0, 1.4, 0.3);
  pekka.add(visor);

  const hornL = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 4), GameMaterials.iceCrystal()));
  hornL.position.set(-0.38, 1.65, 0);
  hornL.rotation.z = -0.4;
  pekka.add(hornL);

  const hornR = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 4), GameMaterials.iceCrystal()));
  hornR.position.set(0.38, 1.65, 0);
  hornR.rotation.z = 0.4;
  pekka.add(hornR);

  const swordL = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.3, 0.04), GameMaterials.iceCrystal()));
  swordL.position.set(-0.6, 0.85, 0.22);
  pekka.add(swordL);

  const swordR = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.3, 0.04), GameMaterials.iceCrystal()));
  swordR.position.set(0.6, 0.85, 0.22);
  pekka.add(swordR);

  return pekka;
}

function createHealer(): THREE.Group {
  const healer = new THREE.Group();
  healer.name = 'Troop_Healer';

  const dress = enableShadows(new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.2, 8), GameMaterials.marbleWhite()));
  dress.position.y = 0.75;
  healer.add(dress);

  const halo = enableShadows(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 12), GameMaterials.goldShine()));
  halo.position.set(0, 1.72, 0);
  halo.rotation.x = Math.PI / 2;
  healer.add(halo);

  const wingGeom = new THREE.PlaneGeometry(0.95, 0.75);
  const wingL = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.marbleWhite()));
  wingL.position.set(-0.55, 1.05, -0.2);
  wingL.rotation.y = -Math.PI / 6;
  healer.add(wingL);

  const wingR = enableShadows(new THREE.Mesh(wingGeom, GameMaterials.marbleWhite()));
  wingR.position.set(0.55, 1.05, -0.2);
  wingR.rotation.y = Math.PI / 6;
  healer.add(wingR);

  return healer;
}

export function createTroopModel(troopType: string): THREE.Group {
  if (troopType === 'giant' || troopType === 'العملاق' || troopType === 'rock_golem' || troopType === 'الجولم') {
    return createGiant();
  }

  if (troopType === 'dragon' || troopType === 'fire_dragon' || troopType === 'التنين') {
    return createDragon();
  }

  if (troopType === 'pekka' || troopType === 'البيكا' || troopType === 'البيكا الحديدي') {
    return createPekka();
  }

  if (troopType === 'healer' || troopType === 'المعالجة') {
    return createHealer();
  }

  if (
    troopType === 'catapult' ||
    troopType === 'منجنيق الصخور' ||
    troopType === 'siege_ram' ||
    troopType === 'دبابة الحصار' ||
    troopType === 'battle_blimp'
  ) {
    return createSiegeModel(troopType);
  }

  if (troopType === 'archer' || troopType === 'رامي السهام') {
    return createArcher();
  }

  return createBarbarian();
}

// ============================================================================
// 🏢 8. BUILDING FACTORY ROUTER
// ============================================================================

export function createBuildingModel(type: BuildingType, level: number = 1): THREE.Group {
  switch (type) {
    case 'townhall':
      return createTownHall(level);
    case 'gold_mine':
      return createGoldMine(level);
    case 'storage':
      return createStorage(level);
    case 'wood_camp':
      return createWoodCamp(level);
    case 'iron_mine':
      return createIronMine(level);
    case 'elixir_pump':
      return createElixirPump(level);
    case 'archer_tower':
      return createArcherTower(level);
    case 'cannon':
      return createCannon(level);
    case 'mortar':
      return createMortar(level);
    case 'inferno_tower':
      return createInfernoTower(level);
    case 'wall':
      return createWall(level);
    case 'clan_castle':
      return createClanCastle(level);
    case 'hero_temple':
      return createHeroTemple(level);
    case 'research_lab':
    case 'spell_factory':
      return createArcaneBuilding(level);
    case 'barracks':
    case 'builder_hut':
    case 'siege_workshop':
    case 'air_defense':
    default:
      return createTownHall(level);
  }
}
