import { BuildingData, PlaceInfo } from '../types/game';

/**
 * Intelligent Fortified Enemy Base Generator (AAA Base Layout Algorithm)
 * Dynamically synthesizes a high-tactical, multi-layer enemy village
 * proportional to the player's Town Hall level:
 *
 * 1. Citadel Core: Heavily fortified Town Hall with scaled HP.
 * 2. Inner Sanctum Defenses: Cross-firing Mortars, Inferno Tower, Clan Castle.
 * 3. Primary Defensive Granite Walls: Continuous reinforced stone perimeter enclosing the core.
 * 4. Middle Defensive Bastions: 4 Corner Archer Towers & 4 Gateway Cannons.
 * 5. Outer Bastion Wall Teeth: L-shaped reinforcement brackets.
 * 6. Outer Economic Ring (Meatshield / Buffer): High-HP Gold & Elixir Storages,
 *    Mines, Pumps, and Barracks placed outside to absorb fire.
 */
export function generateSmartEnemyBase(
  playerThLevel: number = 4,
  placeInfo?: PlaceInfo
): BuildingData[] {
  const lvl = Math.min(15, Math.max(1, placeInfo?.unlockedAtTh || playerThLevel || 4));
  const hpMult = 1 + (lvl - 1) * 0.16;
  const dmgMult = 1 + (lvl - 1) * 0.18;

  const buildings: BuildingData[] = [];

  // 1. Central Core: Fortified Town Hall
  buildings.push({
    id: 'enemy_th',
    type: 'townhall',
    name: 'Fortified Enemy Town Hall',
    nameAr: `قاعة قيادة العدو المحصنة (مستوى ${lvl})`,
    category: 'military',
    gridX: 0,
    gridZ: 0,
    width: 4,
    depth: 4,
    level: lvl,
    maxLevel: 15,
    hp: Math.round(5200 * hpMult),
    maxHp: Math.round(5200 * hpMult),
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  // 2. Core Sanctum Defenses (Inside Inner Walls)
  // Heavy Mortar North-West (Area of Effect Splash)
  buildings.push({
    id: 'enemy_mortar_1',
    type: 'mortar',
    name: 'Heavy Artillery Mortar',
    nameAr: 'مدفع الهاون الثقيل الشمالي',
    category: 'defense',
    gridX: -2.4,
    gridZ: 2.4,
    width: 2,
    depth: 2,
    level: lvl,
    maxLevel: 15,
    hp: Math.round(2100 * hpMult),
    maxHp: Math.round(2100 * hpMult),
    upgradeCost: {},
    upgradeTimeSeconds: 0,
    attackRange: 13.5,
    damage: Math.round(240 * dmgMult),
    attackSpeed: 3.2,
  });

  // Heavy Mortar South-East
  buildings.push({
    id: 'enemy_mortar_2',
    type: 'mortar',
    name: 'Heavy Artillery Mortar',
    nameAr: 'مدفع الهاون الثقيل الجنوبي',
    category: 'defense',
    gridX: 2.4,
    gridZ: -2.4,
    width: 2,
    depth: 2,
    level: lvl,
    maxLevel: 15,
    hp: Math.round(2100 * hpMult),
    maxHp: Math.round(2100 * hpMult),
    upgradeCost: {},
    upgradeTimeSeconds: 0,
    attackRange: 13.5,
    damage: Math.round(240 * dmgMult),
    attackSpeed: 3.2,
  });

  // Inferno Tower South-West (Thermal Beam)
  buildings.push({
    id: 'enemy_inferno_1',
    type: 'inferno_tower',
    name: 'Inferno Tower',
    nameAr: 'برج الحمم الحارق',
    category: 'defense',
    gridX: -2.4,
    gridZ: -2.4,
    width: 2,
    depth: 2,
    level: lvl,
    maxLevel: 15,
    hp: Math.round(2800 * hpMult),
    maxHp: Math.round(2800 * hpMult),
    upgradeCost: {},
    upgradeTimeSeconds: 0,
    attackRange: 9.5,
    damage: Math.round(300 * dmgMult),
    attackSpeed: 0.9,
  });

  // Clan Castle Guard Post North-East
  buildings.push({
    id: 'enemy_clan_castle',
    type: 'clan_castle',
    name: 'Enemy Clan Castle',
    nameAr: 'قلعة حامية العدو',
    category: 'military',
    gridX: 2.4,
    gridZ: 2.4,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 10,
    hp: Math.round(3400 * hpMult),
    maxHp: Math.round(3400 * hpMult),
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  // 3. Inner Wall Perimeter Ring (Surrounding Core)
  const wallHp = Math.round(3200 * hpMult);
  const innerWallSteps = [-4.6, -3.1, -1.6, 0, 1.6, 3.1, 4.6];

  let wallIdx = 1;
  // North & South walls
  innerWallSteps.forEach((x) => {
    buildings.push({
      id: `enemy_wall_${wallIdx++}`,
      type: 'wall',
      name: 'Granite Wall',
      nameAr: 'جدار صوان محصن',
      category: 'defense',
      gridX: x,
      gridZ: 4.6,
      width: 1,
      depth: 1,
      level: lvl,
      maxLevel: 15,
      hp: wallHp,
      maxHp: wallHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
    });
    buildings.push({
      id: `enemy_wall_${wallIdx++}`,
      type: 'wall',
      name: 'Granite Wall',
      nameAr: 'جدار صوان محصن',
      category: 'defense',
      gridX: x,
      gridZ: -4.6,
      width: 1,
      depth: 1,
      level: lvl,
      maxLevel: 15,
      hp: wallHp,
      maxHp: wallHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
    });
  });

  // East & West walls (excluding already placed corners)
  [-3.1, -1.6, 0, 1.6, 3.1].forEach((z) => {
    buildings.push({
      id: `enemy_wall_${wallIdx++}`,
      type: 'wall',
      name: 'Granite Wall',
      nameAr: 'جدار صوان محصن',
      category: 'defense',
      gridX: -4.6,
      gridZ: z,
      width: 1,
      depth: 1,
      level: lvl,
      maxLevel: 15,
      hp: wallHp,
      maxHp: wallHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
    });
    buildings.push({
      id: `enemy_wall_${wallIdx++}`,
      type: 'wall',
      name: 'Granite Wall',
      nameAr: 'جدار صوان محصن',
      category: 'defense',
      gridX: 4.6,
      gridZ: z,
      width: 1,
      depth: 1,
      level: lvl,
      maxLevel: 15,
      hp: wallHp,
      maxHp: wallHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
    });
  });

  // 4. Middle Defensive Ring: 4 Corner Archer Towers & 4 Gateway Cannons
  const archerHp = Math.round(2200 * hpMult);
  const archerDmg = Math.round(140 * dmgMult);
  const archerCoords = [
    { x: 6.2, z: 6.2, id: 'enemy_archer_ne', name: 'برج الرماة الشرقي' },
    { x: -6.2, z: 6.2, id: 'enemy_archer_nw', name: 'برج الرماة الغربي' },
    { x: 6.2, z: -6.2, id: 'enemy_archer_se', name: 'برج الرماة الشمالي' },
    { x: -6.2, z: -6.2, id: 'enemy_archer_sw', name: 'برج الرماة الجنوبي' },
  ];
  archerCoords.forEach((ac) => {
    buildings.push({
      id: ac.id,
      type: 'archer_tower',
      name: 'Archer Tower',
      nameAr: ac.name,
      category: 'defense',
      gridX: ac.x,
      gridZ: ac.z,
      width: 2,
      depth: 2,
      level: lvl,
      maxLevel: 15,
      hp: archerHp,
      maxHp: archerHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
      attackRange: 11.5,
      damage: archerDmg,
      attackSpeed: 0.85,
    });
  });

  const cannonHp = Math.round(2500 * hpMult);
  const cannonDmg = Math.round(210 * dmgMult);
  const cannonCoords = [
    { x: 0, z: 6.8, id: 'enemy_cannon_n', name: 'مدفع البوابة الشمالية' },
    { x: 0, z: -6.8, id: 'enemy_cannon_s', name: 'مدفع البوابة الجنوبية' },
    { x: 6.8, z: 0, id: 'enemy_cannon_e', name: 'مدفع البوابة الشرقية' },
    { x: -6.8, z: 0, id: 'enemy_cannon_w', name: 'مدفع البوابة الغربية' },
  ];
  cannonCoords.forEach((cc) => {
    buildings.push({
      id: cc.id,
      type: 'cannon',
      name: 'Heavy Cannon',
      nameAr: cc.name,
      category: 'defense',
      gridX: cc.x,
      gridZ: cc.z,
      width: 2,
      depth: 2,
      level: lvl,
      maxLevel: 15,
      hp: cannonHp,
      maxHp: cannonHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
      attackRange: 9.0,
      damage: cannonDmg,
      attackSpeed: 1.1,
    });
  });

  // 5. Outer Bastion Wall Teeth (Brackets)
  const bastionBrackets = [
    [7.8, 6.2], [7.8, 7.8], [6.2, 7.8],
    [-7.8, 6.2], [-7.8, 7.8], [-6.2, 7.8],
    [7.8, -6.2], [7.8, -7.8], [6.2, -7.8],
    [-7.8, -6.2], [-7.8, -7.8], [-6.2, -7.8],
  ];
  bastionBrackets.forEach(([bx, bz]) => {
    buildings.push({
      id: `enemy_wall_${wallIdx++}`,
      type: 'wall',
      name: 'Bastion Wall',
      nameAr: 'جدار حصن خارجي',
      category: 'defense',
      gridX: bx,
      gridZ: bz,
      width: 1,
      depth: 1,
      level: lvl,
      maxLevel: 15,
      hp: wallHp,
      maxHp: wallHp,
      upgradeCost: {},
      upgradeTimeSeconds: 0,
    });
  });

  // 6. Outer Economic Ring (Storages, Mines, Pumps, Barracks)
  const storageHp = Math.round(3200 * hpMult);
  buildings.push({
    id: 'enemy_gold_storage_1',
    type: 'storage',
    name: 'Gold Vault',
    nameAr: 'خزينة الذهب الملكية',
    category: 'economy',
    gridX: 9.2,
    gridZ: 2.8,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: storageHp,
    maxHp: storageHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });
  buildings.push({
    id: 'enemy_gold_storage_2',
    type: 'storage',
    name: 'Gold Vault',
    nameAr: 'خزينة الذهب الاحتياطية',
    category: 'economy',
    gridX: -9.2,
    gridZ: -2.8,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: storageHp,
    maxHp: storageHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  buildings.push({
    id: 'enemy_elixir_vault_1',
    type: 'storage',
    name: 'Elixir Vault',
    nameAr: 'مستودع الإكسير الأكبر',
    category: 'economy',
    gridX: -2.8,
    gridZ: 9.2,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: storageHp,
    maxHp: storageHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });
  buildings.push({
    id: 'enemy_elixir_vault_2',
    type: 'storage',
    name: 'Elixir Vault',
    nameAr: 'مستودع الإكسير الشرقي',
    category: 'economy',
    gridX: 2.8,
    gridZ: -9.2,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: storageHp,
    maxHp: storageHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  const mineHp = Math.round(1800 * hpMult);
  buildings.push({
    id: 'enemy_mine_1',
    type: 'gold_mine',
    name: 'Gold Mine',
    nameAr: 'منجم ذهب العدو',
    category: 'economy',
    gridX: 9.5,
    gridZ: -3.5,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: mineHp,
    maxHp: mineHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });
  buildings.push({
    id: 'enemy_pump_1',
    type: 'elixir_pump',
    name: 'Elixir Pump',
    nameAr: 'مضخة إكسير العدو',
    category: 'economy',
    gridX: -9.5,
    gridZ: 3.5,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: mineHp,
    maxHp: mineHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  const barracksHp = Math.round(2200 * hpMult);
  buildings.push({
    id: 'enemy_barracks_1',
    type: 'barracks',
    name: 'Military Barracks',
    nameAr: 'ثكنات طلائع العدو',
    category: 'military',
    gridX: 0,
    gridZ: 10.8,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: barracksHp,
    maxHp: barracksHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });
  buildings.push({
    id: 'enemy_barracks_2',
    type: 'barracks',
    name: 'Military Barracks',
    nameAr: 'ثكنات حرس الحدود',
    category: 'military',
    gridX: 0,
    gridZ: -10.8,
    width: 3,
    depth: 3,
    level: lvl,
    maxLevel: 15,
    hp: barracksHp,
    maxHp: barracksHp,
    upgradeCost: {},
    upgradeTimeSeconds: 0,
  });

  return buildings;
}

// Backwards compatibility alias
export const generateFortifiedEnemyBase = generateSmartEnemyBase;
