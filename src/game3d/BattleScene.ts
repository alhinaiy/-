import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BuildingData, HeroInfo, PlaceInfo } from '../types/game';
import {
  createBuildingModel,
  createHeroModel,
  createTroopModel,
  createDragon,
  createSiegeModel,
  createPetModel,
  createTree,
  createRock,
  GameMaterials,
} from '../utils/Models';
import { sounds } from '../audio/soundEffects';
import { TROOPS, ALL_SIEGE_MACHINES } from '../data/initialData';
import { EffectsManager } from '../utils/EffectsManager';

export interface ActiveTroop {
  id: string;
  type: string;
  isHero?: boolean;
  isSiege?: boolean;
  heroInfo?: HeroInfo;
  mesh: THREE.Group;
  position: THREE.Vector3;
  hp: number;
  maxHp: number;
  damage: number;
  speed: number;
  range: number;
  targetPreference: string;
  targetBuildingId: string | null;
  attackCooldown: number;
  lastAttackTime: number;
  rageMultiplier?: number;
}

export interface ActiveProjectile {
  mesh: THREE.Mesh;
  startPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  progress: number;
  speed: number;
  damage: number;
  isArced: boolean;
  color: number;
  splashRadius?: number;
  targetTroopId?: string;
  sourceType: string;
}

export interface ParticleEffect {
  mesh: THREE.Mesh | THREE.Group;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  type: 'fire' | 'smoke' | 'spark' | 'shockwave' | 'frost' | 'debris' | 'sand' | 'damage_text' | 'laser';
  growthRate?: number;
  drag?: number;
  buoyancy?: number;
}

export interface SpellRing {
  mesh: THREE.Mesh;
  type: 'rage' | 'heal' | 'freeze';
  position: THREE.Vector3;
  radius: number;
  endTime: number;
}

export interface BattleSceneCallbacks {
  onUpdateStats: (
    stars: number,
    destruction: number,
    lootStolen: { gold: number; elixir: number },
    timeRemaining?: number
  ) => void;
  onBattleEnd: (victory: boolean, stars: number, destruction: number) => void;
  onBossDefeated?: (bossNameAr: string) => void;
  onBossHpUpdate?: (currentHp: number, maxHp: number, bossNameAr: string) => void;
  onDeployEntity?: (id: string, isHero: boolean) => boolean;
  onDeploySiege?: (siegeId: string) => boolean;
  onCastSpell?: (spellId: string) => boolean;
}

interface LandmineTrap {
  position: THREE.Vector3;
  triggered: boolean;
  mesh: THREE.Mesh;
}

/**
 * Procedural Generator for a Fortified, High-Tactical Enemy Base
 * Constructs an imposing multi-layered base:
 * - Town Hall protected at center
 * - Heavy Mortars & Inferno Tower in inner sanctum
 * - Continuous Ring of High-HP Stone Walls enclosing the core
 * - 4 Corner Archer Towers & 4 Gateway Cannons
 * - Outer Wall Bastions & teeth
 * - Outer Economy Buffer (Storages, Mines, Pumps, Barracks)
 */
export function generateFortifiedEnemyBase(level: number, placeInfo?: PlaceInfo): BuildingData[] {
  const lvl = Math.min(15, Math.max(1, level));
  const hpMult = 1 + (lvl - 1) * 0.16;
  const dmgMult = 1 + (lvl - 1) * 0.18;

  const buildings: BuildingData[] = [];

  // 1. Central Core: Town Hall (Massive HP)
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
  // Heavy Mortar North-West
  buildings.push({
    id: 'enemy_mortar_1',
    type: 'mortar',
    name: 'Heavy Artillery Mortar',
    nameAr: 'مدفع الهاون الثقيل الشمالي',
    category: 'defense',
    gridX: -2.2,
    gridZ: 2.2,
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
    gridX: 2.2,
    gridZ: -2.2,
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

  // Inferno Tower South-West
  buildings.push({
    id: 'enemy_inferno_1',
    type: 'inferno_tower',
    name: 'Inferno Tower',
    nameAr: 'برج الحمم الحارق',
    category: 'defense',
    gridX: -2.2,
    gridZ: -2.2,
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
    gridX: 2.2,
    gridZ: 2.2,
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
    // North wall line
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
    // South wall line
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
  // 4 Archer Towers (Fast Ranged Deadly Attacks)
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

  // 4 Heavy Cannons (Hard Punching Defense)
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

  // 5. Outer Wall Teeth / Corner Bastion Brackets
  // Protecting the corners around archer towers
  const bastionBrackets = [
    // NE
    [7.8, 6.2], [7.8, 7.8], [6.2, 7.8],
    // NW
    [-7.8, 6.2], [-7.8, 7.8], [-6.2, 7.8],
    // SE
    [7.8, -6.2], [7.8, -7.8], [6.2, -7.8],
    // SW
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

  // 6. Outer Ring: Economy Buffer & Resource Vaults (High HP to absorb fire)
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

  // Mines & Outer Barracks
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

export class BattleScene {
  private container: HTMLDivElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private effectsManager!: EffectsManager;
  private animFrameId: number = 0;
  private isDestroyed: boolean = false;
  private isSoftwareGl: boolean = false;
  private resizeObserver: ResizeObserver | null = null;

  private enemyBuildings: BuildingData[] = [];
  private buildingMeshMap = new Map<string, THREE.Group>();
  private initialTotalBuildingHp: number = 0;

  private activeTroops: ActiveTroop[] = [];
  private activeProjectiles: ActiveProjectile[] = [];
  private particles: ParticleEffect[] = [];
  private activeSpellRings: SpellRing[] = [];
  private warEmbers: THREE.Mesh[] = [];
  private weatherParticles: THREE.Points | null = null;
  private isRain: boolean = false;
  private isFog: boolean = false;

  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();

  // Red exclusion line ring mesh (Strict 15.5 Radius to force outer deployment)
  private redLineMesh: THREE.Mesh | null = null;
  private exclusionRadius: number = 15.2;

  // Battle Countdown Timer (180 Seconds / 3 Minutes)
  private battleStartTime: number = performance.now();
  private battleDurationSeconds: number = 180;
  private timeRemainingSeconds: number = 180;

  // Camera Orbit & Shake
  private cameraAngle: number = Math.PI / 4;
  private cameraRadius: number = 44;
  private cameraHeight: number = 34;
  private isDraggingCamera: boolean = false;
  private lastMouseX: number = 0;
  private cameraShake: number = 0;

  // Boss state
  private bossPlaceInfo: PlaceInfo;
  private bossMesh: THREE.Group | null = null;
  private isDragonBoss: boolean = false;
  private bossCurrentHp: number = 0;
  private bossMaxHp: number = 0;
  private bossLastAttackTime: number = 0;
  private bossDefeated: boolean = false;
  private dragonFlightAngle: number = 0;

  // Landmines & traps
  private landmines: LandmineTrap[] = [];

  // Deployment selection state
  private selectedTroopId: string | null = null;
  private isHeroDeployment: boolean = false;
  private isSpellDeployment: boolean = false;
  private isSiegeDeployment: boolean = false;
  private selectedSpellId: string | null = null;
  private selectedHeroInfo: HeroInfo | null = null;

  // Rapid/Continuous stream deployment
  private isHoldingDeploy: boolean = false;
  private lastDeployWorldPos = new THREE.Vector3();
  private lastStreamDeployTime: number = 0;

  // Battle status
  private townhallDestroyed: boolean = false;
  private starsEarned: number = 0;
  private goldStolen: number = 0;
  private elixirStolen: number = 0;
  private defensesFrozenUntil: number = 0;
  private battleEnded: boolean = false;
  private simulationSpeed: number = 1.0;
  private lastTickTime: number = performance.now();

  // Window event listener references for leak-free cleanup
  private onWindowResize = () => this.handleResize();
  private onWindowPointerMove!: (e: MouseEvent) => void;
  private onWindowPointerUp!: () => void;
  private onWindowTouchEnd!: () => void;

  private callbacks: BattleSceneCallbacks;

  constructor(
    container: HTMLDivElement,
    buildingsOrPlace: BuildingData[] | PlaceInfo,
    placeOrCallbacks?: PlaceInfo | BattleSceneCallbacks,
    _assignedHeroes?: HeroInfo[],
    callbacksArg?: BattleSceneCallbacks
  ) {
    this.container = container;

    if (Array.isArray(buildingsOrPlace)) {
      // If an existing base array was passed, check if it has walls & defenses; if too small, fortify it!
      if (buildingsOrPlace.length >= 20) {
        this.enemyBuildings = JSON.parse(JSON.stringify(buildingsOrPlace));
      } else {
        const pInfo = placeOrCallbacks as PlaceInfo;
        const thLvl = pInfo?.unlockedAtTh || 4;
        this.enemyBuildings = generateFortifiedEnemyBase(thLvl, pInfo);
      }
      this.bossPlaceInfo = placeOrCallbacks as PlaceInfo;
      this.callbacks = callbacksArg || ({} as BattleSceneCallbacks);
    } else {
      this.bossPlaceInfo = buildingsOrPlace as PlaceInfo;
      this.callbacks = (placeOrCallbacks as BattleSceneCallbacks) || ({} as BattleSceneCallbacks);

      const lvl = Math.min(15, Math.max(1, this.bossPlaceInfo.unlockedAtTh || 4));
      this.enemyBuildings = generateFortifiedEnemyBase(lvl, this.bossPlaceInfo);
    }

    this.isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(width, height);
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0e14);
    this.scene.fog = new THREE.Fog(0x0b0e14, 55, 140);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const aspect = width / height;
    const frustumSize = 34; // Expanded view to showcase the wider fortified layout
    this.camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      160
    );
    this.updateCameraOrbit();

    this.effectsManager = new EffectsManager(
      this.renderer,
      this.scene,
      this.camera,
      width,
      height,
      this.isSoftwareGl
    );

    const ambientLight = new THREE.AmbientLight(0x475569, 0.95);
    this.scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.65);
    this.scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffedd5, 1.85);
    dirLight.position.set(28, 38, 22);
    dirLight.castShadow = !this.isSoftwareGl;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.left = -38;
    dirLight.shadow.camera.right = 38;
    dirLight.shadow.camera.top = 38;
    dirLight.shadow.camera.bottom = -38;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 120;
    dirLight.shadow.bias = -0.0003;
    this.scene.add(dirLight);

    const redRim = new THREE.DirectionalLight(0xef4444, 0.6);
    redRim.position.set(-25, 18, -25);
    this.scene.add(redRim);

    this.setupBattleTerrain();
    this.spawnEnemyBuildings();
    this.spawnRedExclusionBoundary();
    this.spawnTraps();
    this.spawnWarEmbers();
    this.spawnWeatherVFX();

    if (this.bossPlaceInfo && this.bossPlaceInfo.boss) {
      this.spawnBoss(this.bossPlaceInfo.boss);
    }

    this.initialTotalBuildingHp = this.enemyBuildings.reduce((sum, b) => sum + b.hp, 0);

    this.battleStartTime = performance.now();
    this.bindEvents();
    this.tick();
  }

  private setupBattleTerrain() {
    // Generous 56x56 arena to host outer deployment perimeter cleanly
    const groundGeo = new THREE.PlaneGeometry(56, 56, 28, 28);
    groundGeo.rotateX(-Math.PI / 2);

    const pos = groundGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const dist = Math.sqrt(vx * vx + vz * vz);
      const height = Math.sin(vx * 0.18) * Math.cos(vz * 0.18) * 0.18 - (dist > 22 ? (dist - 22) * 0.15 : 0);
      pos.setY(i, height);
    }
    groundGeo.computeVertexNormals();

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x272e38,
      roughness: 0.9,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Inner fortified citadel paving patch
    const patch = new THREE.Mesh(
      new THREE.CircleGeometry(16.5, 36),
      new THREE.MeshStandardMaterial({ color: 0x18202c, roughness: 0.95 })
    );
    patch.rotateX(-Math.PI / 2);
    patch.position.y = 0.02;
    patch.receiveShadow = true;
    this.scene.add(patch);

    // Deep outer rim
    const outerGeo = new THREE.BoxGeometry(86, 2.0, 86);
    const outerMat = new THREE.MeshStandardMaterial({ color: 0x090c12, roughness: 0.95 });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    outer.position.y = -1.1;
    outer.receiveShadow = true;
    this.scene.add(outer);

    // Perimeter boulders and rugged trees
    for (let i = 0; i < 18; i++) {
      const angle = (i * Math.PI * 2) / 18;
      const r = 23 + Math.random() * 4;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;

      if (i % 2 === 0) {
        const rock = createRock();
        rock.position.set(x, 0, z);
        this.scene.add(rock);
      } else {
        const tree = createTree();
        tree.position.set(x, 0, z);
        this.scene.add(tree);
      }
    }
  }

  private spawnWarEmbers() {
    for (let i = 0; i < 28; i++) {
      const ember = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.09, 0),
        new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 })
      );
      ember.position.set((Math.random() - 0.5) * 40, 0.4 + Math.random() * 4.0, (Math.random() - 0.5) * 40);
      this.scene.add(ember);
      this.warEmbers.push(ember);
    }
  }

  private spawnWeatherVFX() {
    const pId = this.bossPlaceInfo?.id || '';
    const isRain = pId.includes('swamp') || pId.includes('coast') || pId.includes('rain');
    const isSand = pId.includes('dragon') || pId.includes('desert') || pId.includes('dune');
    const isFog = pId.includes('fog') || pId.includes('mist');

    this.isRain = isRain;
    this.isFog = isFog;

    if (isRain) {
      const count = 380;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 52;
        pos[i * 3 + 1] = Math.random() * 26;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 52;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: 0x93c5fd,
        size: 0.16,
        transparent: true,
        opacity: 0.65,
      });
      this.weatherParticles = new THREE.Points(geo, mat);
      this.scene.add(this.weatherParticles);
    } else if (isSand) {
      this.scene.fog = new THREE.Fog(0x451a03, 24, 65);
      this.scene.background = new THREE.Color(0x1c1917);
    } else if (isFog) {
      this.scene.fog = new THREE.Fog(0x1e293b, 16, 44);
    }
  }

  private spawnEnemyBuildings() {
    this.enemyBuildings.forEach((b) => {
      const mesh = createBuildingModel(b.type, b.level);
      // Coordinate placement in world space
      mesh.position.set(b.gridX * 1.5, 0, b.gridZ * 1.5);
      mesh.userData = { buildingId: b.id };
      this.scene.add(mesh);
      this.buildingMeshMap.set(b.id, mesh);
    });
  }

  private spawnRedExclusionBoundary() {
    const ringGeo = new THREE.RingGeometry(this.exclusionRadius - 0.25, this.exclusionRadius + 0.25, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });
    this.redLineMesh = new THREE.Mesh(ringGeo, ringMat);
    this.redLineMesh.position.y = 0.05;
    this.scene.add(this.redLineMesh);
  }

  private spawnTraps() {
    // Strategic hidden landmines guarding primary gateway paths
    const coords = [
      [-7.5, -4.5], [7.5, -4.5], [-4.5, 7.5], [4.5, 7.5],
      [-10, 0], [10, 0], [0, -10], [0, 10],
      [-8.5, 8.5], [8.5, -8.5]
    ];
    coords.forEach(([x, z]) => {
      const trapMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.4, 0.09, 8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9 })
      );
      trapMesh.position.set(x, 0.04, z);
      this.scene.add(trapMesh);
      this.landmines.push({
        position: new THREE.Vector3(x, 0, z),
        triggered: false,
        mesh: trapMesh,
      });
    });
  }

  private spawnBoss(boss: NonNullable<PlaceInfo['boss']>) {
    this.bossMaxHp = boss.hp;
    this.bossCurrentHp = boss.hp;

    const isDragon = boss.nameAr.includes('تنين') || this.bossPlaceInfo.id === 'place_dragon_cave';
    this.isDragonBoss = isDragon;

    if (isDragon) {
      const dragonModel = createDragon();
      dragonModel.scale.setScalar(2.4);
      dragonModel.position.set(0, 5.5, 0);
      this.scene.add(dragonModel);
      this.bossMesh = dragonModel;
    } else {
      const bossGroup = new THREE.Group();
      bossGroup.position.set(0, 0, -2.5);

      const bossTorso = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 2.8, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.4, metalness: 0.6 })
      );
      bossTorso.position.y = 1.7;
      bossTorso.castShadow = true;
      bossGroup.add(bossTorso);

      const spikeL = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.3, 5), GameMaterials.goldShine());
      spikeL.position.set(-1.8, 2.8, 0);
      spikeL.rotation.z = 0.6;
      bossGroup.add(spikeL);

      const spikeR = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.3, 5), GameMaterials.goldShine());
      spikeR.position.set(1.8, 2.8, 0);
      spikeR.rotation.z = -0.6;
      bossGroup.add(spikeR);

      const bossHead = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 1.3, 1.3),
        new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.3 })
      );
      bossHead.position.y = 3.5;
      bossGroup.add(bossHead);

      const eyeGeom = new THREE.SphereGeometry(0.2, 6, 6);
      const eyeMat = GameMaterials.fireGlow();
      const eyeL = new THREE.Mesh(eyeGeom, eyeMat);
      eyeL.position.set(-0.38, 3.6, 0.68);
      bossGroup.add(eyeL);
      const eyeR = new THREE.Mesh(eyeGeom, eyeMat);
      eyeR.position.set(0.38, 3.6, 0.68);
      bossGroup.add(eyeR);

      this.scene.add(bossGroup);
      this.bossMesh = bossGroup;
    }

    if (this.callbacks.onBossHpUpdate) {
      this.callbacks.onBossHpUpdate(this.bossCurrentHp, this.bossMaxHp, boss.nameAr);
    }
  }

  // ==========================================
  // 💥 PARTICLES & DAMAGE NUMBER ENGINE
  // ==========================================

  public spawnBuildingExplosion(pos: THREE.Vector3, scale: number = 1.8) {
    sounds.playExplosion();
    this.cameraShake = Math.min(1.4, this.cameraShake + 0.6 * scale);
    if (this.effectsManager) {
      this.effectsManager.addTrauma(0.55 * scale);
    }

    const ringGeo = new THREE.RingGeometry(0.4, 1.0, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const shockwave = new THREE.Mesh(ringGeo, ringMat);
    shockwave.position.copy(pos);
    shockwave.position.y = 0.08;
    this.scene.add(shockwave);
    this.particles.push({
      mesh: shockwave,
      velocity: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 0.45,
      type: 'shockwave',
      growthRate: 14 * scale,
    });

    const fireColors = [0xf97316, 0xef4444, 0xfacc15, 0xd97706];
    const fireCount = Math.floor(10 * scale);
    for (let i = 0; i < fireCount; i++) {
      const col = fireColors[i % fireColors.length];
      const fire = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.25 * scale, 1),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 1.5,
          roughness: 0.3,
        })
      );
      fire.position.copy(pos);
      fire.position.y += 0.5;
      this.scene.add(fire);

      const angle = Math.random() * Math.PI * 2;
      const speed = (2 + Math.random() * 5) * scale;
      this.particles.push({
        mesh: fire,
        velocity: new THREE.Vector3(
          Math.cos(angle) * speed,
          (3 + Math.random() * 4) * scale,
          Math.sin(angle) * speed
        ),
        life: 0,
        maxLife: 0.5 + Math.random() * 0.3,
        type: 'fire',
        drag: 0.92,
      });
    }

    const smokeCount = Math.floor(12 * scale);
    for (let i = 0; i < smokeCount; i++) {
      const smokeMat = new THREE.MeshStandardMaterial({
        color: 0x1f2937,
        roughness: 0.95,
        transparent: true,
        opacity: 0.85,
      });
      const smoke = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 * scale, 1), smokeMat);
      smoke.position.set(
        pos.x + (Math.random() - 0.5) * 1.2,
        pos.y + 0.6 + Math.random() * 0.5,
        pos.z + (Math.random() - 0.5) * 1.2
      );
      this.scene.add(smoke);

      this.particles.push({
        mesh: smoke,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 1.5,
          (1.8 + Math.random() * 2.2) * scale,
          (Math.random() - 0.5) * 1.5
        ),
        life: 0,
        maxLife: 1.2 + Math.random() * 0.6,
        type: 'smoke',
        growthRate: 2.2,
        buoyancy: 1.5,
      });
    }
  }

  public spawnFloatingDamageText(pos: THREE.Vector3, isCrit = false, damageAmount?: number | string) {
    if (this.effectsManager) {
      this.effectsManager.spawnDamageNumber(
        pos,
        damageAmount !== undefined ? damageAmount : (isCrit ? 450 : 135),
        isCrit ? 'crit' : 'normal'
      );
    }
  }

  public spawnArtilleryImpact(pos: THREE.Vector3) {
    this.spawnBuildingExplosion(pos, 2.4);
  }

  public spawnFrostNova(pos: THREE.Vector3) {
    sounds.playHeroSkill('freeze');
    this.cameraShake = 0.5;

    const iceRingGeo = new THREE.RingGeometry(0.5, 1.2, 32);
    iceRingGeo.rotateX(-Math.PI / 2);
    const iceRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const iceRing = new THREE.Mesh(iceRingGeo, iceRingMat);
    iceRing.position.copy(pos);
    iceRing.position.y = 0.1;
    this.scene.add(iceRing);

    this.particles.push({
      mesh: iceRing,
      velocity: new THREE.Vector3(0, 0, 0),
      life: 0,
      maxLife: 0.6,
      type: 'shockwave',
      growthRate: 18,
    });
  }

  public spawnSandStormParticles(pos: THREE.Vector3) {
    sounds.playHeroSkill('general');
    for (let i = 0; i < 20; i++) {
      const sand = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.25, 0),
        new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.9, transparent: true, opacity: 0.75 })
      );
      sand.position.set(pos.x + (Math.random() - 0.5) * 4, 0.4, pos.z + (Math.random() - 0.5) * 4);
      this.scene.add(sand);

      this.particles.push({
        mesh: sand,
        velocity: new THREE.Vector3((Math.random() - 0.5) * 8, 2.5, (Math.random() - 0.5) * 8),
        life: 0,
        maxLife: 1.0,
        type: 'sand',
        growthRate: 1.8,
      });
    }
  }

  public castSpellAt(spellType: 'rage' | 'heal' | 'freeze' | 'jump' | 'lightning', pos: THREE.Vector3) {
    if (spellType === 'lightning') {
      sounds.playHeroSkill('artillery');
      this.spawnArtilleryImpact(pos);
      if (this.effectsManager) {
        this.effectsManager.addTrauma(0.55);
      }

      const boltGeo = new THREE.CylinderGeometry(0.22, 0.5, 20, 12);
      const boltMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.95,
      });
      const boltMesh = new THREE.Mesh(boltGeo, boltMat);
      boltMesh.position.set(pos.x, 10, pos.z);
      this.scene.add(boltMesh);
      this.particles.push({
        mesh: boltMesh,
        velocity: new THREE.Vector3(0, 0, 0),
        life: 0,
        maxLife: 0.35,
        type: 'laser',
      });

      this.enemyBuildings.forEach((b) => {
        const bPos = new THREE.Vector3(b.gridX * 1.5, 0, b.gridZ * 1.5);
        if (bPos.distanceTo(pos) <= 4.2) {
          const dmg = 650;
          b.hp = Math.max(0, b.hp - dmg);
          this.spawnFloatingDamageText(bPos, true, dmg);
          this.checkBuildingDestruction(b);
        }
      });

      if (this.bossMesh && !this.bossDefeated && this.bossMesh.position.distanceTo(pos) <= 4.5) {
        this.damageBoss(650);
        this.spawnFloatingDamageText(this.bossMesh.position, true, 650);
      }
      this.updateDestructionStats();
      return;
    }

    if (spellType === 'jump') {
      sounds.playHeroSkill('general');
      const jumpRingGeo = new THREE.RingGeometry(3.6, 4.1, 32);
      jumpRingGeo.rotateX(-Math.PI / 2);
      const jumpRingMat = new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const jumpMesh = new THREE.Mesh(jumpRingGeo, jumpRingMat);
      jumpMesh.position.set(pos.x, 0.1, pos.z);
      this.scene.add(jumpMesh);

      this.activeSpellRings.push({
        mesh: jumpMesh,
        type: 'rage',
        position: pos.clone(),
        radius: 4.5,
        endTime: performance.now() + 12000,
      });
      this.activeTroops.forEach((t) => {
        if (t.position.distanceTo(pos) <= 5.0) {
          t.speed *= 1.35;
          this.spawnFloatingDamageText(t.position, false, 'قفز +35% سرعة!');
        }
      });
      return;
    }

    const color = spellType === 'rage' ? 0xd946ef : spellType === 'heal' ? 0x22c55e : 0x38bdf8;
    const ringGeo = new THREE.RingGeometry(3.6, 4.0, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(pos.x, 0.08, pos.z);
    this.scene.add(ringMesh);

    sounds.playHeroSkill(spellType === 'freeze' ? 'freeze' : 'general');

    this.activeSpellRings.push({
      mesh: ringMesh,
      type: spellType,
      position: pos.clone(),
      radius: 4.2,
      endTime: performance.now() + 8000,
    });

    if (spellType === 'freeze') {
      this.defensesFrozenUntil = performance.now() + 7000;
      this.spawnFrostNova(pos);
    }
  }

  private updateParticles(delta: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += delta;
      const progress = p.life / p.maxLife;

      if (p.type === 'shockwave') {
        const growth = (p.growthRate || 10) * delta;
        p.mesh.scale.addScalar(growth);
        const m = (p.mesh as THREE.Mesh).material as THREE.Material & { opacity: number };
        if (m) m.opacity = Math.max(0, 1 - progress);
      } else if (p.type === 'smoke') {
        p.velocity.y += (p.buoyancy || 1.0) * delta;
        p.mesh.position.addScaledVector(p.velocity, delta);
        const growth = 1 + (p.growthRate || 1.5) * delta;
        p.mesh.scale.multiplyScalar(growth);

        const m = (p.mesh as THREE.Mesh).material as THREE.Material & { opacity: number };
        if (m) m.opacity = Math.max(0, 0.85 * (1 - progress));
      } else if (p.type === 'damage_text') {
        p.mesh.position.addScaledVector(p.velocity, delta);
        const m = (p.mesh as THREE.Mesh).material as THREE.Material & { opacity: number };
        if (m) m.opacity = Math.max(0, 1 - progress);
      } else if (p.type === 'fire') {
        p.mesh.position.addScaledVector(p.velocity, delta);
        if (p.drag) p.velocity.multiplyScalar(p.drag);
        p.velocity.y -= 5 * delta;
        p.mesh.scale.multiplyScalar(Math.max(0.1, 1 - delta * 1.5));
      } else {
        p.mesh.position.addScaledVector(p.velocity, delta);
        p.velocity.y -= 9.8 * delta;
      }

      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  // ==========================================
  // 🎮 DEPLOYMENT & SELECTION
  // ==========================================

  public setSelectedDeployment(id: string, isHeroOrType: boolean | string, heroInfo: HeroInfo | null = null) {
    this.selectedTroopId = id;
    if (typeof isHeroOrType === 'string') {
      this.isHeroDeployment = isHeroOrType === 'hero';
      this.isSpellDeployment = isHeroOrType === 'spell';
      this.isSiegeDeployment = isHeroOrType === 'siege';
    } else {
      this.isHeroDeployment = Boolean(isHeroOrType);
      this.isSpellDeployment = false;
      this.isSiegeDeployment = false;
    }
    this.selectedHeroInfo = heroInfo;
    this.selectedSpellId = this.isSpellDeployment ? id : null;
  }

  public setSelectedTroop(id: string, isHeroOrType: boolean | string, heroInfo: HeroInfo | null = null) {
    this.setSelectedDeployment(id, isHeroOrType, heroInfo);
  }

  public setSelectedSpell(spellId: string) {
    this.selectedSpellId = spellId;
    this.isSpellDeployment = true;
    this.isHeroDeployment = false;
    this.isSiegeDeployment = false;
    this.selectedTroopId = null;
  }

  public setSelectedSiege(siegeId: string) {
    this.selectedTroopId = siegeId;
    this.isSiegeDeployment = true;
    this.isHeroDeployment = false;
    this.isSpellDeployment = false;
    this.selectedSpellId = null;
  }

  public rotateCamera(deltaAngle: number) {
    this.cameraAngle += (deltaAngle * Math.PI) / 180;
    this.updateCameraOrbit();
  }

  public setSpeed(speed: number) {
    this.simulationSpeed = Math.max(0.5, Math.min(4, speed));
  }

  public endBattle() {
    this.endBattleNow();
  }

  public triggerHeroSkill(heroId: string = 'hero_navigator') {
    // 🎬 Cinematic Moment: Slow game down for 0.5s, punch camera shake
    if (this.effectsManager) {
      this.effectsManager.triggerCinematicSlowMo(0.55, 0.2);
      this.effectsManager.addTrauma(0.85);
    }

    if (heroId === 'hero_navigator' || heroId === 'navigator' || heroId === 'الملاح الأعظم') {
      sounds.playHeroSkill('artillery');

      // 6 Orbital Artillery Shells crashing from the sky with glowing laser pillars
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          if (this.isDestroyed) return;
          const targetX = (Math.random() - 0.5) * 14;
          const targetZ = (Math.random() - 0.5) * 14;
          const pos = new THREE.Vector3(targetX, 0, targetZ);

          // Sky Beam effect
          const beamGeo = new THREE.CylinderGeometry(0.35, 0.7, 24, 16);
          const beamMat = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.9,
          });
          const beam = new THREE.Mesh(beamGeo, beamMat);
          beam.position.set(targetX, 12, targetZ);
          this.scene.add(beam);

          this.particles.push({
            mesh: beam,
            velocity: new THREE.Vector3(0, 0, 0),
            life: 0,
            maxLife: 0.25,
            type: 'laser',
          });

          this.spawnArtilleryImpact(pos);
          if (this.effectsManager) {
            this.effectsManager.addTrauma(0.45);
          }

          this.enemyBuildings.forEach((b) => {
            const bPos = new THREE.Vector3(b.gridX * 1.5, 0, b.gridZ * 1.5);
            if (bPos.distanceTo(pos) < 4.2) {
              const dmg = Math.round(480 + Math.random() * 120);
              b.hp = Math.max(0, b.hp - dmg);
              this.spawnFloatingDamageText(bPos, true, dmg);
              this.checkBuildingDestruction(b);
            }
          });

          if (this.bossMesh && !this.bossDefeated) {
            if (this.bossMesh.position.distanceTo(pos) < 4.5) {
              this.damageBoss(450);
              this.spawnFloatingDamageText(this.bossMesh.position, true, 450);
            }
          }
          this.updateDestructionStats();
        }, i * 180);
      }
    } else if (heroId === 'hero_frost_monarch' || heroId === 'frost_monarch' || heroId === 'عاهل الصقيع') {
      this.spawnFrostNova(new THREE.Vector3(0, 0, 0));
      this.defensesFrozenUntil = performance.now() + 6500;
      if (this.effectsManager) {
        this.effectsManager.addTrauma(0.65);
      }
      this.spawnFloatingDamageText(new THREE.Vector3(0, 2, 0), true, 'تجميد كلي 6.5 ثانية!');
    } else if (heroId === 'hero_desert_master' || heroId === 'desert_master' || heroId === 'سيد الصحراء') {
      this.spawnSandStormParticles(new THREE.Vector3(0, 0, 0));
      if (this.effectsManager) {
        this.effectsManager.addTrauma(0.65);
      }
      this.activeTroops.forEach((t) => {
        t.speed *= 1.45;
        this.spawnFloatingDamageText(t.position, false, '+45% سرعة!');
      });
    } else {
      sounds.playHeroSkill('general');
      this.spawnBuildingExplosion(new THREE.Vector3(0, 0, 0), 2.2);
      if (this.effectsManager) {
        this.effectsManager.addTrauma(0.7);
      }
      this.activeTroops.forEach((t) => {
        t.damage *= 1.35;
        this.spawnFloatingDamageText(t.position, true, '+35% ضرر!');
      });
    }
  }

  private damageBoss(dmg: number) {
    if (this.bossDefeated) return;
    this.bossCurrentHp = Math.max(0, this.bossCurrentHp - dmg);
    if (this.callbacks.onBossHpUpdate) {
      this.callbacks.onBossHpUpdate(this.bossCurrentHp, this.bossMaxHp, this.bossPlaceInfo.boss?.nameAr || 'الزعيم');
    }
    if (this.bossCurrentHp <= 0) {
      this.bossDefeated = true;
      if (this.bossMesh) {
        this.spawnBuildingExplosion(this.bossMesh.position, 3.2);
        this.scene.remove(this.bossMesh);
      }
      sounds.playVictory();
      if (this.callbacks.onBossDefeated) {
        this.callbacks.onBossDefeated(this.bossPlaceInfo.boss?.nameAr || 'الزعيم');
      }
    }
  }

  // ==========================================
  // ⚔️ TROOP DEPLOYMENT & AI TARGETING
  // ==========================================

  private deployAt(worldX: number, worldZ: number) {
    if (this.isSpellDeployment && this.selectedSpellId) {
      if (this.callbacks.onCastSpell) {
        const allowed = this.callbacks.onCastSpell(this.selectedSpellId);
        if (!allowed) {
          sounds.playError();
          return;
        }
      }
      const spellType =
        this.selectedSpellId === 'rage' ||
        this.selectedSpellId === 'heal' ||
        this.selectedSpellId === 'freeze' ||
        this.selectedSpellId === 'jump' ||
        this.selectedSpellId === 'lightning'
          ? this.selectedSpellId
          : 'rage';
      this.castSpellAt(spellType, new THREE.Vector3(worldX, 0, worldZ));
      this.isSpellDeployment = false;
      this.selectedSpellId = null;
      return;
    }

    const distFromCenter = Math.sqrt(worldX * worldX + worldZ * worldZ);

    // Strict Exclusion Line Check: Must be outside 15.2 units
    if (distFromCenter < this.exclusionRadius) {
      sounds.playError();
      if (this.redLineMesh) {
        const mat = this.redLineMesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 1.0;
        setTimeout(() => {
          if (mat) mat.opacity = 0.7;
        }, 300);
      }
      return;
    }

    // Deploy Hero
    if (this.isHeroDeployment && this.selectedHeroInfo) {
      if (this.callbacks.onDeployEntity) {
        const allowed = this.callbacks.onDeployEntity(this.selectedHeroInfo.id, true);
        if (!allowed) {
          sounds.playError();
          return;
        }
      }

      const heroMesh = createHeroModel(this.selectedHeroInfo.id || this.selectedHeroInfo.name);
      heroMesh.position.set(worldX, 0, worldZ);
      this.scene.add(heroMesh);

      this.activeTroops.push({
        id: `hero_${Date.now()}`,
        type: this.selectedHeroInfo.id,
        isHero: true,
        heroInfo: this.selectedHeroInfo,
        mesh: heroMesh,
        position: new THREE.Vector3(worldX, 0, worldZ),
        hp: this.selectedHeroInfo.hp * 1.4,
        maxHp: this.selectedHeroInfo.hp * 1.4,
        damage: this.selectedHeroInfo.damage * 0.9,
        speed: 1.4 * (this.isRain ? 0.8 : 1.0),
        range: 1.6,
        targetPreference: 'defenses',
        targetBuildingId: null,
        attackCooldown: 1.5,
        lastAttackTime: 0,
      });

      // Deploy Loyal Pet Companion alongside Hero
      const petMesh = createPetModel('hound');
      petMesh.position.set(worldX + 1.2, 0, worldZ + 0.8);
      this.scene.add(petMesh);

      this.activeTroops.push({
        id: `pet_${Date.now()}`,
        type: 'pet_hound',
        mesh: petMesh,
        position: new THREE.Vector3(worldX + 1.2, 0, worldZ + 0.8),
        hp: 850,
        maxHp: 850,
        damage: 65,
        speed: 1.6 * (this.isRain ? 0.8 : 1.0),
        range: 1.4,
        targetPreference: 'defenses',
        targetBuildingId: null,
        attackCooldown: 1.4,
        lastAttackTime: 0,
      });

      sounds.playHorn();
      this.selectedHeroInfo = null;
      this.isHeroDeployment = false;
      return;
    }

    // Deploy Siege Machine
    if (this.isSiegeDeployment && this.selectedTroopId) {
      if (this.callbacks.onDeploySiege) {
        const allowed = this.callbacks.onDeploySiege(this.selectedTroopId);
        if (!allowed) {
          sounds.playError();
          return;
        }
      }

      const siegeDef = ALL_SIEGE_MACHINES.find((s) => s.id === this.selectedTroopId);
      const siegeMesh = createSiegeModel(this.selectedTroopId);
      siegeMesh.position.set(worldX, 0, worldZ);
      this.scene.add(siegeMesh);

      this.activeTroops.push({
        id: `siege_${Date.now()}`,
        type: this.selectedTroopId,
        isSiege: true,
        mesh: siegeMesh,
        position: new THREE.Vector3(worldX, 0, worldZ),
        hp: siegeDef?.hp || 2200,
        maxHp: siegeDef?.hp || 2200,
        damage: (siegeDef?.damage || 200) * 1.1,
        speed: 0.9 * (this.isRain ? 0.8 : 1.0),
        range: 5.5,
        targetPreference: 'defenses',
        targetBuildingId: null,
        attackCooldown: 2.2,
        lastAttackTime: 0,
      });

      sounds.playWarDrum();
      return;
    }

    // Deploy Regular Troop
    if (!this.selectedTroopId) return;

    if (this.callbacks.onDeployEntity) {
      const allowed = this.callbacks.onDeployEntity(this.selectedTroopId, false);
      if (!allowed) {
        sounds.playError();
        return;
      }
    }

    const troopDef = TROOPS.find((t) => t.id === this.selectedTroopId);
    if (!troopDef) return;

    const troopMesh = createTroopModel(troopDef.id || troopDef.name);
    troopMesh.position.set(worldX, 0, worldZ);
    this.scene.add(troopMesh);

    // Nerfed Troop Speed & Damage for strategic pacing
    // Speed: clamped between 1.0 and 2.4 units/sec, rain slows by 20%
    const baseSpeed = Math.max(0.9, Math.min(2.4, troopDef.speed * 0.09));
    const isWallBreaker = troopDef.id === 'wall_breaker';
    const rainSpeedMult = this.isRain ? 0.8 : 1.0;

    this.activeTroops.push({
      id: `troop_${Date.now()}_${Math.random()}`,
      type: troopDef.id,
      mesh: troopMesh,
      position: new THREE.Vector3(worldX, 0, worldZ),
      hp: troopDef.hp,
      maxHp: troopDef.hp,
      damage: isWallBreaker ? 1400 : troopDef.damage,
      speed: (isWallBreaker ? 2.5 : baseSpeed) * rainSpeedMult,
      range: troopDef.range > 0 ? Math.min(5.5, troopDef.range * 0.9) : 1.2,
      targetPreference: troopDef.targetPreference,
      targetBuildingId: null,
      attackCooldown: isWallBreaker ? 0.5 : 1.4,
      lastAttackTime: 0,
    });

    sounds.playTroopSound(troopDef.id);
  }

  private updateTroopAI(delta: number, now: number) {
    // 1. Process active spell rings
    for (let sIdx = this.activeSpellRings.length - 1; sIdx >= 0; sIdx--) {
      const ring = this.activeSpellRings[sIdx];
      if (now > ring.endTime) {
        this.scene.remove(ring.mesh);
        this.activeSpellRings.splice(sIdx, 1);
        continue;
      }

      this.activeTroops.forEach((t) => {
        if (t.position.distanceTo(ring.position) <= ring.radius) {
          if (ring.type === 'heal') {
            t.hp = Math.min(t.maxHp, t.hp + 28 * delta);
          } else if (ring.type === 'rage') {
            t.rageMultiplier = 1.45;
          }
        }
      });
    }

    // 2. Process all active troops
    for (let i = this.activeTroops.length - 1; i >= 0; i--) {
      const t = this.activeTroops[i];

      // Dead troop removal
      if (t.hp <= 0) {
        this.spawnBuildingExplosion(t.mesh.position, 0.6);
        this.scene.remove(t.mesh);
        this.activeTroops.splice(i, 1);
        continue;
      }

      // Landmine collision detection
      this.landmines.forEach((lm) => {
        if (!lm.triggered && lm.position.distanceTo(t.position) < 1.3) {
          lm.triggered = true;
          this.spawnBuildingExplosion(lm.position, 1.5);
          this.scene.remove(lm.mesh);
          t.hp -= 280;
          this.spawnFloatingDamageText(t.position, true);
        }
      });

      // Target selection
      let targetBuilding: BuildingData | null = null;
      if (t.targetBuildingId) {
        targetBuilding = this.enemyBuildings.find((b) => b.id === t.targetBuildingId && b.hp > 0) || null;
      }

      // If no target, find best candidate
      if (!targetBuilding) {
        const remaining = this.enemyBuildings.filter((b) => b.hp > 0);
        if (remaining.length === 0) {
          if (this.bossMesh && !this.bossDefeated) {
            this.moveAndAttackBoss(t, delta, now);
          }
          continue;
        }

        let preferred = remaining;
        const isWallBreaker = t.type === 'wall_breaker';

        if (isWallBreaker) {
          const intactWalls = remaining.filter((b) => b.type === 'wall');
          if (intactWalls.length > 0) {
            preferred = intactWalls;
          }
        } else if (t.targetPreference === 'defenses') {
          // Defenses (non-wall)
          const defenses = remaining.filter((b) => b.category === 'defense' && b.type !== 'wall');
          if (defenses.length > 0) preferred = defenses;
        } else if (t.targetPreference === 'resources') {
          const resources = remaining.filter((b) => b.category === 'economy' || b.type === 'storage');
          if (resources.length > 0) preferred = resources;
        } else {
          // Non-wall structures preferred over wall structures unless blocked
          const nonWalls = remaining.filter((b) => b.type !== 'wall');
          if (nonWalls.length > 0) preferred = nonWalls;
        }

        let closestDist = Infinity;
        preferred.forEach((b) => {
          const bPos = new THREE.Vector3(b.gridX * 1.5, 0, b.gridZ * 1.5);
          const d = bPos.distanceTo(t.position);
          if (d < closestDist) {
            closestDist = d;
            targetBuilding = b;
          }
        });

        if (targetBuilding) {
          t.targetBuildingId = (targetBuilding as BuildingData).id;
        }
      }

      if (targetBuilding) {
        const bPos = new THREE.Vector3(
          (targetBuilding as BuildingData).gridX * 1.5,
          0,
          (targetBuilding as BuildingData).gridZ * 1.5
        );
        const dist = t.position.distanceTo(bPos);

        const currentSpeed = t.speed * (t.rageMultiplier || 1.0);
        const currentDamage = t.damage * (t.rageMultiplier || 1.0);

        // Check if a Wall is obstructing the path directly in front of the troop
        let blockingWall: BuildingData | null = null;
        if ((targetBuilding as BuildingData).type !== 'wall') {
          const aliveWalls = this.enemyBuildings.filter((b) => b.hp > 0 && b.type === 'wall');
          for (const w of aliveWalls) {
            const wPos = new THREE.Vector3(w.gridX * 1.5, 0, w.gridZ * 1.5);
            const distToWall = t.position.distanceTo(wPos);
            if (distToWall < 1.4) {
              blockingWall = w;
              break;
            }
          }
        }

        const effectiveTarget = blockingWall || targetBuilding;
        const targetPos = blockingWall
          ? new THREE.Vector3(blockingWall.gridX * 1.5, 0, blockingWall.gridZ * 1.5)
          : bPos;
        const effectiveDist = t.position.distanceTo(targetPos);

        if (effectiveDist <= t.range + 0.6) {
          // Attack cooldown timing (Troop rhythmic swings)
          if (now - t.lastAttackTime >= t.attackCooldown * 1000) {
            t.lastAttackTime = now;

            const isWallBreaker = t.type === 'wall_breaker';
            effectiveTarget.hp = Math.max(0, effectiveTarget.hp - currentDamage);

            this.spawnHitSparks(targetPos);
            this.spawnFloatingDamageText(targetPos, t.isSiege || isWallBreaker);
            sounds.playSword();

            // Wall Breaker self-destructs upon hitting wall
            if (isWallBreaker) {
              this.spawnBuildingExplosion(t.position, 1.4);
              t.hp = 0;
            }

            this.checkBuildingDestruction(effectiveTarget);
            this.updateDestructionStats();
          }
        } else {
          // March toward target building or blocking wall
          const dir = new THREE.Vector3().subVectors(targetPos, t.position).normalize();
          t.position.addScaledVector(dir, currentSpeed * delta);
          t.mesh.position.copy(t.position);
          t.mesh.lookAt(targetPos.x, t.mesh.position.y, targetPos.z);
        }
      }
    }
  }

  private moveAndAttackBoss(t: ActiveTroop, delta: number, now: number) {
    if (!this.bossMesh || this.bossDefeated) return;
    const bossPos = this.bossMesh.position;
    const dist = t.position.distanceTo(new THREE.Vector3(bossPos.x, 0, bossPos.z));

    const currentDamage = t.damage * (t.rageMultiplier || 1.0);
    const currentSpeed = t.speed * (t.rageMultiplier || 1.0);

    if (dist <= t.range + 2.0) {
      if (now - t.lastAttackTime >= t.attackCooldown * 1000) {
        t.lastAttackTime = now;
        this.damageBoss(currentDamage);
        this.spawnHitSparks(bossPos);
        this.spawnFloatingDamageText(bossPos, true);
        sounds.playSword();
      }
    } else {
      const dir = new THREE.Vector3(bossPos.x - t.position.x, 0, bossPos.z - t.position.z).normalize();
      t.position.addScaledVector(dir, currentSpeed * delta);
      t.mesh.position.copy(t.position);
      t.mesh.lookAt(bossPos.x, t.mesh.position.y, bossPos.z);
    }
  }

  private updateBossActions(delta: number, now: number) {
    if (!this.bossMesh || this.bossDefeated) return;

    if (this.isDragonBoss) {
      this.dragonFlightAngle += delta * 0.55;
      const radius = 9.0;
      const flightX = Math.cos(this.dragonFlightAngle) * radius;
      const flightZ = Math.sin(this.dragonFlightAngle) * radius;
      this.bossMesh.position.set(flightX, 5.0 + Math.sin(this.dragonFlightAngle * 2) * 0.6, flightZ);
      this.bossMesh.rotation.y = -this.dragonFlightAngle + Math.PI / 2;
      this.bossMesh.rotation.z = Math.sin(this.dragonFlightAngle) * 0.25;

      if (now - this.bossLastAttackTime > 2600 && this.activeTroops.length > 0) {
        this.bossLastAttackTime = now;
        const targetTroop = this.activeTroops[Math.floor(Math.random() * this.activeTroops.length)];
        if (targetTroop) {
          sounds.playExplosion();
          this.fireProjectile(this.bossMesh.position, targetTroop.position, 'mortar', 180, targetTroop.id);
        }
      }
    }
  }

  /**
   * High-Threat Defense AI & Targeting
   * Evaluates threat levels, prioritizes siege/heroes, respects attack ranges,
   * fires physical projectiles with realistic flight times, and applies splash damage.
   */
  private updateDefenses(delta: number, now: number) {
    if (now < this.defensesFrozenUntil) return;
    if (this.activeTroops.length === 0) return;

    const defenses = this.enemyBuildings.filter(
      (b) => b.hp > 0 && b.category === 'defense' && b.type !== 'wall'
    );

    defenses.forEach((def) => {
      const defPos = new THREE.Vector3(def.gridX * 1.5, 1.3, def.gridZ * 1.5);
      const range = (def.attackRange || 8.5) * (this.isFog ? 0.7 : 1.0);
      const minRange = def.type === 'mortar' ? 3.2 : 0;

      // Find highest-threat candidate within defense range
      let bestTarget: ActiveTroop | null = null;
      let highestThreatScore = -Infinity;

      for (const t of this.activeTroops) {
        if (t.hp <= 0) continue;
        const d = t.position.distanceTo(defPos);

        if (d <= range && d >= minRange) {
          let score = 0;
          // Tactical Threat weights
          if (t.isSiege) score += 20;
          else if (t.isHero) score += 14;
          else if (t.damage >= 120) score += 10;
          else score += 5;

          // Proximity bonus: closer targets get higher threat
          score += (1 - d / range) * 15;

          if (score > highestThreatScore) {
            highestThreatScore = score;
            bestTarget = t;
          }
        }
      }

      if (bestTarget) {
        const shotCooldown = (def.attackSpeed || 1.4) * 1000;
        const lastShotKey = `lastShot_${def.id}`;
        const lastShot = (def as unknown as Record<string, number>)[lastShotKey] || 0;

        if (now - lastShot >= shotCooldown) {
          (def as unknown as Record<string, number>)[lastShotKey] = now;

          const dmg = def.damage || 80;
          this.fireProjectile(defPos, (bestTarget as ActiveTroop).position, def.type, dmg, (bestTarget as ActiveTroop).id);

          if (def.type === 'archer_tower') {
            sounds.playBow();
          } else if (def.type === 'mortar') {
            sounds.playMortar();
          } else {
            sounds.playCannon();
          }
        }
      }
    });
  }

  private fireProjectile(
    start: THREE.Vector3,
    target: THREE.Vector3,
    type: string,
    damage: number,
    targetTroopId?: string
  ) {
    const isMortar = type === 'mortar';
    const isCannon = type === 'cannon';
    const isArced = isMortar || isCannon;

    let pColor = 0xfbbf24;
    let emissiveColor = 0xd97706;
    let radius = 0.14;

    if (isMortar) {
      pColor = 0xf97316;
      emissiveColor = 0xef4444;
      radius = 0.28;
    } else if (isCannon) {
      pColor = 0x64748b;
      emissiveColor = 0x334155;
      radius = 0.22;
    }

    const pMesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 8, 8),
      new THREE.MeshStandardMaterial({
        color: pColor,
        emissive: emissiveColor,
        emissiveIntensity: 1.2,
      })
    );
    pMesh.position.copy(start);
    this.scene.add(pMesh);

    this.activeProjectiles.push({
      mesh: pMesh,
      startPos: start.clone(),
      targetPos: target.clone(),
      progress: 0,
      speed: isMortar ? 1.4 : isCannon ? 2.2 : 3.4,
      damage,
      isArced,
      color: pColor,
      splashRadius: isMortar ? 2.8 : undefined,
      targetTroopId,
      sourceType: type,
    });
  }

  /**
   * Projectile Flight & Physical Damage Impact Resolution
   * Applies damage upon arrival at target (`progress >= 1.0`), executes splash damage,
   * displays damage text, and kills troops when HP <= 0.
   */
  private updateProjectiles(delta: number) {
    for (let i = this.activeProjectiles.length - 1; i >= 0; i--) {
      const p = this.activeProjectiles[i];
      p.progress += p.speed * delta;

      if (p.progress >= 1.0) {
        // IMPACT REACHED!
        if (p.splashRadius) {
          // Mortar Splash Impact
          this.spawnArtilleryImpact(p.targetPos);

          for (const troop of this.activeTroops) {
            if (troop.hp <= 0) continue;
            const dist = troop.position.distanceTo(p.targetPos);
            if (dist <= p.splashRadius) {
              const falloff = 1 - (dist / p.splashRadius) * 0.35;
              const splashDmg = Math.round(p.damage * falloff);
              troop.hp -= splashDmg;
              this.spawnFloatingDamageText(troop.position, true);
              this.spawnHitSparks(troop.position);
            }
          }
        } else {
          // Direct Shot Impact (Archer / Cannon)
          this.spawnHitSparks(p.targetPos);

          // Find targeted troop
          const troop = this.activeTroops.find((t) => t.id === p.targetTroopId && t.hp > 0);
          if (troop) {
            troop.hp -= p.damage;
            this.spawnFloatingDamageText(troop.position, p.sourceType === 'cannon');
          } else {
            // Target moved or died, apply to closest troop if within 1.2m
            const nearby = this.activeTroops.find((t) => t.position.distanceTo(p.targetPos) < 1.4);
            if (nearby) {
              nearby.hp -= p.damage;
              this.spawnFloatingDamageText(nearby.position, false);
            }
          }
        }

        this.scene.remove(p.mesh);
        this.activeProjectiles.splice(i, 1);
      } else {
        // In-flight interpolation
        p.mesh.position.lerpVectors(p.startPos, p.targetPos, p.progress);
        if (p.isArced) {
          p.mesh.position.y += Math.sin(p.progress * Math.PI) * (p.splashRadius ? 4.5 : 2.5);
        }
      }
    }
  }

  private checkBuildingDestruction(b: BuildingData) {
    if (b.hp <= 0) {
      const mesh = this.buildingMeshMap.get(b.id);
      if (mesh) {
        this.spawnBuildingExplosion(mesh.position, b.type === 'wall' ? 1.0 : 2.0);
        this.scene.remove(mesh);
        this.buildingMeshMap.delete(b.id);
      }

      if (b.type === 'townhall' && !this.townhallDestroyed) {
        this.townhallDestroyed = true;
        sounds.playFanfare();
      }
      if (b.type === 'storage') {
        this.goldStolen += 2500;
        this.elixirStolen += 2500;
      }
    }
  }

  private updateDestructionStats() {
    const currentRemainingHp = this.enemyBuildings.reduce((sum, b) => sum + Math.max(0, b.hp), 0);
    const destruction = Math.min(
      100,
      Math.round(((this.initialTotalBuildingHp - currentRemainingHp) / this.initialTotalBuildingHp) * 100)
    );

    // Strict 3-Star Scoring:
    // Star 1: Town Hall destroyed
    // Star 2: 50% destruction reached
    // Star 3: 100% destruction reached
    let stars = 0;
    if (this.townhallDestroyed) stars += 1;
    if (destruction >= 50) stars += 1;
    if (destruction >= 100) stars += 1;
    this.starsEarned = stars;

    this.callbacks.onUpdateStats(
      stars,
      destruction,
      { gold: this.goldStolen, elixir: this.elixirStolen },
      this.timeRemainingSeconds
    );

    if (destruction >= 100 && !this.battleEnded) {
      this.battleEnded = true;
      sounds.playVictory();
      this.callbacks.onBattleEnd(true, 3, 100);
    }
  }

  private spawnHitSparks(pos: THREE.Vector3) {
    for (let i = 0; i < 5; i++) {
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), GameMaterials.goldShine());
      spark.position.copy(pos);
      this.scene.add(spark);
      this.particles.push({
        mesh: spark,
        velocity: new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 4, (Math.random() - 0.5) * 4),
        life: 0,
        maxLife: 0.35,
        type: 'spark',
      });
    }
  }

  public endBattleNow() {
    if (this.battleEnded) return;
    this.battleEnded = true;

    const currentRemainingHp = this.enemyBuildings.reduce((sum, b) => sum + Math.max(0, b.hp), 0);
    const destruction =
      this.initialTotalBuildingHp > 0
        ? Math.min(
            100,
            Math.round(((this.initialTotalBuildingHp - currentRemainingHp) / this.initialTotalBuildingHp) * 100)
          )
        : 0;

    // Strict Star Victory Condition
    const victory = this.starsEarned >= 1;
    if (victory) sounds.playVictory();
    else sounds.playDefeat();

    this.callbacks.onBattleEnd(victory, this.starsEarned, destruction);
  }

  private updateCameraOrbit() {
    this.camera.position.x = Math.cos(this.cameraAngle) * this.cameraRadius;
    this.camera.position.z = Math.sin(this.cameraAngle) * this.cameraRadius;
    this.camera.position.y = this.cameraHeight;
    this.camera.lookAt(0, 0, 0);
  }

  private handleResize() {
    if (!this.container || this.isDestroyed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    if (width <= 0 || height <= 0) return;

    const aspect = width / height;
    const frustumSize = 34;

    this.camera.left = (-frustumSize * aspect) / 2;
    this.camera.right = (frustumSize * aspect) / 2;
    this.camera.top = frustumSize / 2;
    this.camera.bottom = -frustumSize / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    if (this.effectsManager) {
      this.effectsManager.setSize(width, height);
    }
  }

  private bindEvents() {
    const el = this.renderer.domElement;

    if (typeof ResizeObserver !== 'undefined' && this.container) {
      this.resizeObserver = new ResizeObserver(() => {
        this.handleResize();
      });
      this.resizeObserver.observe(this.container);
    }
    window.addEventListener('resize', this.onWindowResize);

    const onPointerDown = (e: MouseEvent) => {
      if (e.button === 2) {
        this.isDraggingCamera = true;
        this.lastMouseX = e.clientX;
      } else if (e.button === 0) {
        this.isHoldingDeploy = true;
        const rect = el.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hit = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
          this.lastDeployWorldPos.copy(hit);
          this.deployAt(hit.x, hit.z);
          this.lastStreamDeployTime = performance.now();
        }
      }
    };

    this.onWindowPointerMove = (e: MouseEvent) => {
      if (this.isDraggingCamera) {
        const dx = e.clientX - this.lastMouseX;
        this.lastMouseX = e.clientX;
        this.cameraAngle += dx * 0.008;
        this.updateCameraOrbit();
        return;
      }

      if (this.isHoldingDeploy) {
        const rect = el.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hit = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
          this.lastDeployWorldPos.copy(hit);
          const now = performance.now();
          if (now - this.lastStreamDeployTime > 180) {
            this.lastStreamDeployTime = now;
            this.deployAt(hit.x, hit.z);
          }
        }
      }
    };

    this.onWindowPointerUp = () => {
      this.isDraggingCamera = false;
      this.isHoldingDeploy = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        this.isHoldingDeploy = true;
        const touch = e.touches[0];
        const rect = el.getBoundingClientRect();
        this.pointer.x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hit = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
          this.lastDeployWorldPos.copy(hit);
          this.deployAt(hit.x, hit.z);
          this.lastStreamDeployTime = performance.now();
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (this.isHoldingDeploy && e.touches.length === 1) {
        const touch = e.touches[0];
        const rect = el.getBoundingClientRect();
        this.pointer.x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hit = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
          this.lastDeployWorldPos.copy(hit);
          const now = performance.now();
          if (now - this.lastStreamDeployTime > 180) {
            this.lastStreamDeployTime = now;
            this.deployAt(hit.x, hit.z);
          }
        }
      }
    };

    this.onWindowTouchEnd = () => {
      this.isHoldingDeploy = false;
    };

    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', this.onWindowPointerMove);
    window.addEventListener('mouseup', this.onWindowPointerUp);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', this.onWindowTouchEnd);
  }

  private tick = () => {
    if (this.isDestroyed) return;

    const now = performance.now();
    const rawDelta = (now - this.lastTickTime) / 1000;
    this.lastTickTime = now;
    const timeScale = this.effectsManager ? this.effectsManager.getTimeScale() : 1.0;
    const delta = Math.min(0.05, Math.max(0.001, rawDelta)) * this.simulationSpeed * timeScale;

    // 180 Seconds Countdown Timer
    if (!this.battleEnded) {
      const elapsed = (now - this.battleStartTime) / 1000;
      const remaining = Math.max(0, Math.ceil(this.battleDurationSeconds - elapsed));
      if (remaining !== this.timeRemainingSeconds) {
        this.timeRemainingSeconds = remaining;
        this.updateDestructionStats();
      }

      if (remaining <= 0) {
        this.endBattleNow();
      }
    }

    // 🎬 Screen Shake with Trauma Physics
    if (this.effectsManager) {
      const shake = this.effectsManager.update(rawDelta);
      this.camera.position.x += shake.offsetX;
      this.camera.position.y += shake.offsetY;
      this.camera.position.z += shake.offsetZ;
      this.camera.rotation.z += shake.roll;
    } else if (this.cameraShake > 0) {
      this.camera.position.x += (Math.random() - 0.5) * this.cameraShake * 0.8;
      this.camera.position.y += (Math.random() - 0.5) * this.cameraShake * 0.8;
      this.cameraShake = Math.max(0, this.cameraShake - delta * 2.5);
    }

    // Drifting battlefield war embers
    this.warEmbers.forEach((ember) => {
      ember.position.x += delta * 1.5;
      ember.position.y += Math.sin(now * 0.003 + ember.position.x) * 0.02;
      if (ember.position.x > 25) {
        ember.position.x = -25;
      }
    });

    // Animate falling weather particles
    if (this.weatherParticles) {
      const pAttr = this.weatherParticles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pAttr.count; i++) {
        let py = pAttr.getY(i) - delta * 26;
        if (py < 0) py = 26;
        pAttr.setY(i, py);
      }
      pAttr.needsUpdate = true;
    }

    this.updateParticles(delta);
    this.updateTroopAI(delta, now);
    this.updateBossActions(delta, now);
    this.updateDefenses(delta, now);
    this.updateProjectiles(delta);

    // 🎬 Post-Processing Bloom or Default Render
    if (this.effectsManager) {
      this.effectsManager.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    this.animFrameId = requestAnimationFrame(this.tick);
  };

  public destroy() {
    this.isDestroyed = true;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    cancelAnimationFrame(this.animFrameId);

    window.removeEventListener('resize', this.onWindowResize);
    if (this.onWindowPointerMove) {
      window.removeEventListener('mousemove', this.onWindowPointerMove);
    }
    if (this.onWindowPointerUp) {
      window.removeEventListener('mouseup', this.onWindowPointerUp);
    }
    if (this.onWindowTouchEnd) {
      window.removeEventListener('touchend', this.onWindowTouchEnd);
    }

    if (this.effectsManager) {
      this.effectsManager.dispose();
    }

    if (this.weatherParticles) {
      this.scene.remove(this.weatherParticles);
      this.weatherParticles.geometry.dispose();
      this.weatherParticles = null;
    }

    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
