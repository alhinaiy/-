import { create } from 'zustand';
import {
  BuildingData,
  GameResources,
  HeroInfo,
  ObstacleData,
  PlaceInfo,
  TroopResearchLevel,
  ClanInfo,
  BattleReplay,
  GameQuest,
  WeatherType,
  WeatherInfo,
  HeroPet,
  HeroSkillBranch,
  CosmeticSkin,
  MatchmakingTarget,
  ElementalSynergy,
} from '../types/game';
import {
  INITIAL_BUILDINGS,
  INITIAL_OBSTACLES,
  INITIAL_RESOURCES,
  INITIAL_QUESTS,
  ALL_HEROES,
  ALL_PLACES,
  INITIAL_CLAN,
  INITIAL_COSMETIC_SKINS,
  TOWN_HALL_LEVELS,
  ALL_TROOPS,
  ALL_SPELLS,
  ALL_SIEGE_MACHINES,
  ELEMENTAL_SYNERGIES,
} from '../data/initialData';
import { generateMatchmakingOpponent } from '../utils/Matchmaking';
import { sounds } from '../audio/soundEffects';
import { CAMPAIGN_LEVELS } from '../components/CampaignModal';

export type ActiveModalType =
  | 'build'
  | 'heroes'
  | 'hero_tree'
  | 'research'
  | 'army'
  | 'clan_war'
  | 'clan'
  | 'matchmaking'
  | 'gem_store'
  | 'map'
  | 'campaign'
  | 'replays'
  | 'constitution'
  | 'export'
  | 'quests'
  | 'advisor'
  | null;

export type GameScreen = 'village' | 'battle' | 'boss_raid';

// Weather definitions with gameplay modifiers
export const ALL_WEATHERS: Record<WeatherType, WeatherInfo> = {
  clear: {
    type: 'clear',
    nameAr: 'طقس صحو ومشمس',
    descriptionAr: 'رؤية كاملة وظروف قتالية مثالية للجيشين.',
    tacticalEffectAr: 'سرعة القوات ومدى الأبراج طبيعي 100%.',
    troopSpeedMultiplier: 1.0,
    defenseRangeMultiplier: 1.0,
    icon: '☀️',
  },
  rain: {
    type: 'rain',
    nameAr: 'أمطار غزيرة وعواصف',
    descriptionAr: 'الأرض الموحلة تبطئ حركة المشاة وتخفف سرعة الهجوم.',
    tacticalEffectAr: 'حركة القوات أبطأ بنسبة 15%، ومقاومة الحريق أعلى.',
    troopSpeedMultiplier: 0.85,
    defenseRangeMultiplier: 1.0,
    icon: '🌧️',
  },
  fog: {
    type: 'fog',
    nameAr: 'ضباب كثيف محجوب',
    descriptionAr: 'يحجب الرؤية عن أبراج الدفاع البعيدة المدى.',
    tacticalEffectAr: 'انخفاض مدى استهداف أبراج الرماة والمدافع بنسبة 20%.',
    troopSpeedMultiplier: 1.0,
    defenseRangeMultiplier: 0.8,
    icon: '🌫️',
  },
  sandstorm: {
    type: 'sandstorm',
    nameAr: 'عاصفة رملية عاتية',
    descriptionAr: 'رمال حارقة تزيد من شراسة أبطال وقوات الصحراء.',
    tacticalEffectAr: 'قوة هجوم أبطال الصحراء +20%، وضرر مستمر خفيف.',
    troopSpeedMultiplier: 0.9,
    defenseRangeMultiplier: 0.9,
    icon: '🌪️',
  },
  snow: {
    type: 'snow',
    nameAr: 'عاصفة ثلجية جليدية',
    descriptionAr: 'برد قارس يجمد الأطراف ويعزز تعاويذ التجميد.',
    tacticalEffectAr: 'مدة تعاويذ التجميد تدوم أطول بنسبة 30%.',
    troopSpeedMultiplier: 0.88,
    defenseRangeMultiplier: 0.95,
    icon: '❄️',
  },
};

export const INITIAL_PETS: HeroPet[] = [
  {
    id: 'pet_hound',
    nameAr: 'ضرغام',
    titleAr: 'كلب الحرب المخلص',
    type: 'hound',
    level: 1,
    maxLevel: 10,
    hp: 800,
    damage: 95,
    speed: 22,
    abilityNameAr: 'عضة الفولاذ',
    abilityDescAr: 'يهاجم أقرب دفاع يركز عليه البطل ويثبته.',
    unlocked: true,
    icon: '🐕',
  },
  {
    id: 'pet_dragonling',
    nameAr: 'لهيب',
    titleAr: 'التنين الصغير الحارق',
    type: 'dragonling',
    level: 1,
    maxLevel: 10,
    hp: 650,
    damage: 130,
    speed: 20,
    abilityNameAr: 'النَفَس الناري',
    abilityDescAr: 'يقذف كرات لهب صغيرة تطال المباني المحيطة.',
    unlocked: true,
    icon: '🐲',
  },
  {
    id: 'pet_falcon',
    nameAr: 'شاهين',
    titleAr: 'صقر الاستطلاع الصحراوي',
    type: 'falcon',
    level: 1,
    maxLevel: 10,
    hp: 500,
    damage: 110,
    speed: 28,
    abilityNameAr: 'انقضاض الصاعقة',
    abilityDescAr: 'يكشف الأفخاخ الأرضية ويضرب رماة الأبراج.',
    unlocked: true,
    icon: '🦅',
  },
];

// Helper to calculate dynamic army housing
const TROOP_HOUSING_MAP: Record<string, number> = {};
ALL_TROOPS.forEach((t) => {
  TROOP_HOUSING_MAP[t.id] = t.housingSpace || 1;
});

export function calculateArmyHousing(troops: Record<string, number>): number {
  let total = 0;
  for (const [id, count] of Object.entries(troops)) {
    if (count > 0) {
      total += count * (TROOP_HOUSING_MAP[id] || 1);
    }
  }
  return total;
}

export function calculateMaxArmyHousing(townHallLevel: number, buildings: BuildingData[]): number {
  const extraBarracks = Math.max(0, buildings.filter((b) => b.type === 'barracks').length - 1);
  return 250 + Math.max(0, townHallLevel - 1) * 15 + extraBarracks * 15;
}

export interface GameStoreState {
  // Resources & Economy
  resources: GameResources;
  buildersTotal: number; // 10 Free Builders
  buildersBusy: number;

  // Town Hall & Village
  townHallLevel: number;
  buildings: BuildingData[];
  obstacles: ObstacleData[];
  selectedBuildingId: string | null;
  shieldEndTime: number | null; // 12-hour shield on 60%+ destruction

  // Leveling & XP Progression System
  playerLevel: number;
  xp: number;
  maxXP: number;

  // Military & Persistent Army Camp
  armyCamp: Record<string, number>;
  trainedTroops: Record<string, number>;
  trainingQueue: { troopId: string; count: number; finishTime: number }[];
  trainedSpells: Record<string, number>;
  trainedSiege: Record<string, number>;
  armyHousingUsed: number;
  maxArmyHousing: number;

  // Dynamic Weather
  currentWeather: WeatherInfo;

  // Pets System
  pets: HeroPet[];
  activePetId: string;

  // Hero Cooldown & Skill Tree Branches
  heroSkillCooldownUntil: number;
  heroSkillBranches: Record<string, HeroSkillBranch>;
  heroes: HeroInfo[];
  activeHeroId: string;
  secondaryHeroId: string | null;

  // Research Lab
  researchLevels: Record<string, TroopResearchLevel>;
  currentResearchTroopId: string | null;
  researchEndTime: number | null;

  // Clan & War
  clan: ClanInfo;
  activeClanWarTargetBaseId: string | null;

  // PvP & Matchmaking
  playerTrophies: number;
  currentPvPOpponent: MatchmakingTarget | null;

  // Cosmetic Skins (Gem Store)
  skins: CosmeticSkin[];
  activeTownHallSkinId: string;

  // Replays
  battleReplays: BattleReplay[];

  // Quests & Achievements
  quests: GameQuest[];

  // Campaign Story Mode
  campaignProgress: Record<number, { stars: number; completed: boolean; highDestruction: number }>;
  activeCampaignLevelId: number | null;
  startCampaignBattle: (levelId: number) => void;
  completeCampaignLevel: (levelId: number, stars: number, destruction: number) => void;

  // Navigation & UI
  currentScreen: GameScreen;
  targetPlace: PlaceInfo;
  activeModal: ActiveModalType;
  soundEnabled: boolean;
  musicEnabled: boolean;

  // Actions
  setScreen: (screen: GameScreen) => void;
  openModal: (modal: ActiveModalType) => void;
  closeModal: () => void;
  selectBuilding: (id: string | null) => void;
  setTargetPlace: (place: PlaceInfo) => void;
  setWeather: (weather: WeatherType) => void;
  setActiveClanWarTargetBaseId: (baseId: string | null) => void;
  toggleSound: () => void;

  // PvP Matchmaking Actions
  searchMatchmakingOpponent: () => boolean;
  attackPvPOpponent: (opponent?: MatchmakingTarget) => void;

  // Clan Management Actions
  createClan: (
    name: string,
    description: string,
    badgeIcon: string,
    badgeColor: string,
    clanType: 'open' | 'invite_only' | 'closed',
    minTrophies: number
  ) => boolean;
  leaveClan: () => void;
  joinClan: (clanName: string) => void;
  donateClanTroop: (chatId: string, troopId: string) => boolean;
  promoteClanMember: (memberId: string) => void;
  kickClanMember: (memberId: string) => void;
  startClanWar: () => void;

  // Gem Store & Skins Actions
  unlockSkin: (skinId: string) => boolean;
  equipSkin: (skinId: string) => void;
  buyShieldWithGems: (hours: number, costGems: number) => boolean;
  buyResourceBooster: (costGems: number) => boolean;

  // Real-time Deployment & Cooldowns
  deployTroop: (troopId: string) => boolean;
  castSpell: (spellId: string) => boolean;
  deploySiege: (siegeId: string) => boolean;
  triggerHeroSkill: (heroId: string, durationSec?: number) => boolean;

  // Pets & Hero Branches Actions
  setActivePet: (petId: string) => void;
  upgradePet: (petId: string) => boolean;
  upgradeHeroSkillBranch: (heroId: string, branch: 'offense' | 'defense' | 'utility') => boolean;

  // Resource Actions (Surplus retention)
  collectResource: (buildingId: string) => void;
  collectAllResources: () => void;
  addResources: (loot: Partial<GameResources>) => void;
  spendResources: (cost: Partial<GameResources>) => boolean;

  // Building Management (Level 0 -> 1 initial placement, max 8h construction times)
  startBuildingUpgrade: (buildingId: string) => boolean;
  finishBuildingUpgradeInstant: (buildingId: string) => void;
  placeNewBuilding: (building: Omit<BuildingData, 'id'>) => boolean;
  moveBuilding: (buildingId: string, newGridX: number, newGridZ: number) => boolean;

  // Obstacle Removal
  startClearingObstacle: (obstacleId: string) => boolean;

  // Army Training & Persistent Camp
  trainTroop: (troopId: string, cost: { elixir?: number; iron?: number }, housing: number) => boolean;
  trainTroops: (troopId: string, amount: number) => boolean;
  dismissTroop: (troopId: string) => boolean;
  clearArmyCamp: () => void;
  trainSpell: (spellId: string, cost: { elixir: number }) => boolean;
  dismissSpell: (spellId: string) => boolean;
  trainSiege: (siegeId: string, cost: { wood: number; iron: number }) => boolean;
  dismissSiege: (siegeId: string) => boolean;
  consumeArmyForBattle: (troops: Record<string, number>, spells: Record<string, number>, siege: Record<string, number>) => void;
  consumeTroopsAfterBattle: (deployedTroops: Record<string, number>) => void;

  // Leveling & XP Actions
  addXP: (amount: number) => { leveledUp: boolean; newLevel: number };

  // Heroes Management
  setActiveHero: (heroId: string) => void;
  setSecondaryHero: (heroId: string | null) => void;
  getActiveElementalSynergy: () => ElementalSynergy | null;
  upgradeHero: (heroId: string) => boolean;
  unlockHeroRune: (heroId: string) => boolean;

  // Research Lab
  startResearch: (troopId: string, cost: Partial<GameResources>, durationSeconds?: number) => boolean;
  finishResearchInstant: () => void;

  // Clan & War
  sendClanMessage: (message: string) => void;
  requestClanDonation: (troopName: string) => void;
  donateClanTroops: (chatId: string) => void;
  executeClanWarAttack: (enemyBaseId: string, stars: number, destruction: number) => void;

  // Quests
  claimQuestReward: (questId: string) => void;
  updateQuestProgress: (questId: string, increment?: number) => void;

  // Battle Results & Shield
  applyBattleResult: (
    stars: number,
    destruction: number,
    loot: Partial<GameResources>,
    replayEvents: BattleReplay['events'],
    duration: number
  ) => void;
  endBattle: (isRetreat: boolean) => void;
  grantShield: (hours: number) => void;

  // Global Tick (Checks timers, production, research, offline accumulation)
  tick: () => void;
  resetAllProgress: () => void;
}

const STORAGE_KEY = 'harb_al_kataiba_v4_save';

function calculateBusyBuilders(buildings: BuildingData[], obstacles: ObstacleData[]): number {
  const upgradingBuildings = buildings.filter((b) => b.isUpgrading).length;
  const clearingObstacles = obstacles.filter((o) => o.isClearing).length;
  return upgradingBuildings + clearingObstacles;
}

function safeNum(val: unknown, fallback: number): number {
  if (typeof val === 'number' && !Number.isNaN(val) && Number.isFinite(val)) {
    return val;
  }
  return fallback;
}

function getWeatherByPlace(placeId: string): WeatherInfo {
  if (placeId.includes('fog') || placeId.includes('mist')) return ALL_WEATHERS.fog;
  if (placeId.includes('dragon') || placeId.includes('desert') || placeId.includes('dune')) return ALL_WEATHERS.sandstorm;
  if (placeId.includes('swamp') || placeId.includes('coast') || placeId.includes('sea')) return ALL_WEATHERS.rain;
  if (placeId.includes('frost') || placeId.includes('peak') || placeId.includes('snow')) return ALL_WEATHERS.snow;
  return ALL_WEATHERS.clear;
}

export const useGameStore = create<GameStoreState>((set, get) => {
  let savedState: Record<string, any> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('harb_al_kataiba_v3_save');
    if (raw) {
      savedState = JSON.parse(raw);
    }
  } catch {
    // Ignore storage parse error
  }

  const rawRes = savedState.resources || {};
  const initialResources: GameResources = {
    gold: safeNum(rawRes.gold, INITIAL_RESOURCES.gold),
    wood: safeNum(rawRes.wood, INITIAL_RESOURCES.wood),
    iron: safeNum(rawRes.iron, INITIAL_RESOURCES.iron),
    elixir: safeNum(rawRes.elixir, INITIAL_RESOURCES.elixir),
    gems: safeNum(rawRes.gems, INITIAL_RESOURCES.gems),
  };

  const initialBuildings: BuildingData[] = Array.isArray(savedState.buildings)
    ? savedState.buildings
    : INITIAL_BUILDINGS;

  const initialObstacles: ObstacleData[] = Array.isArray(savedState.obstacles)
    ? savedState.obstacles
    : INITIAL_OBSTACLES;

  const initialHeroes: HeroInfo[] = Array.isArray(savedState.heroes)
    ? savedState.heroes
    : ALL_HEROES;

  const initialClan: ClanInfo = savedState.clan || INITIAL_CLAN;
  const initialQuests: GameQuest[] = Array.isArray(savedState.quests)
    ? savedState.quests
    : INITIAL_QUESTS;

  const initialTroops: Record<string, number> = savedState.armyCamp || savedState.trainedTroops || {
    swordsman: 25,
    archer: 20,
    rock_golem: 2,
    fire_dragon: 2,
    healer: 2,
  };

  const initialPlayerLevel = safeNum(savedState.playerLevel, 1);
  const initialXP = safeNum(savedState.xp, 0);
  const maxXPForLevel = initialPlayerLevel * 1000;

  const initialSpells: Record<string, number> = savedState.trainedSpells || { rage: 3, heal: 3, freeze: 2 };
  const initialSiege: Record<string, number> = savedState.trainedSiege || { catapult: 2 };
  const initialPets: HeroPet[] = Array.isArray(savedState.pets) ? savedState.pets : INITIAL_PETS;
  const initialActivePetId: string = savedState.activePetId || 'pet_hound';

  const initialSkillBranches: Record<string, HeroSkillBranch> = savedState.heroSkillBranches || {
    navigator: { heroId: 'navigator', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
    desert_master: { heroId: 'desert_master', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
    frost_monarch: { heroId: 'frost_monarch', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
  };

  const initialHousingUsed = calculateArmyHousing(initialTroops);

  const th = initialBuildings.find((b) => b.type === 'townhall');
  const thLevel = safeNum(th ? th.level : savedState.townHallLevel, 1);

  // Offline production calculation (capped at 8 hours / 28,800 seconds)
  if (savedState.lastSaveTime && typeof savedState.lastSaveTime === 'number') {
    const now = Date.now();
    const elapsedSeconds = Math.min(28800, Math.max(0, (now - savedState.lastSaveTime) / 1000));
    if (elapsedSeconds > 10) {
      initialBuildings.forEach((b) => {
        if (b.productionType && b.productionRatePerHour && !b.isUpgrading) {
          const produced = (b.productionRatePerHour / 3600) * elapsedSeconds;
          const maxCap = b.maxUncollected || 10000;
          b.uncollected = Math.min(maxCap, (b.uncollected || 0) + produced);
        }
      });
    }
  }

  const initialPlace = ALL_PLACES[0];
  const initialWeather = getWeatherByPlace(initialPlace.id);

  const initialSkins: CosmeticSkin[] = Array.isArray(savedState.skins) ? savedState.skins : INITIAL_COSMETIC_SKINS;
  const initialActiveThSkinId: string = savedState.activeTownHallSkinId || 'skin_th_desert_palace';
  const initialPlayerTrophies: number = safeNum(savedState.playerTrophies, 1420);

  return {
    resources: initialResources,
    buildersTotal: 10,
    buildersBusy: calculateBusyBuilders(initialBuildings, initialObstacles),
    townHallLevel: thLevel,
    playerLevel: initialPlayerLevel,
    xp: initialXP,
    maxXP: maxXPForLevel,
    buildings: initialBuildings,
    obstacles: initialObstacles,
    selectedBuildingId: null,
    shieldEndTime: savedState.shieldEndTime || null,

    armyCamp: initialTroops,
    trainedTroops: initialTroops,
    trainingQueue: [],
    trainedSpells: initialSpells,
    trainedSiege: initialSiege,
    armyHousingUsed: initialHousingUsed,
    maxArmyHousing: calculateMaxArmyHousing(thLevel, initialBuildings),

    currentWeather: initialWeather,
    pets: initialPets,
    activePetId: initialActivePetId,

    heroSkillCooldownUntil: 0,
    heroSkillBranches: initialSkillBranches,
    heroes: initialHeroes,
    activeHeroId: savedState.activeHeroId || 'navigator',
    secondaryHeroId: savedState.secondaryHeroId || 'desert_master',

    playerTrophies: initialPlayerTrophies,
    currentPvPOpponent: null,
    skins: initialSkins,
    activeTownHallSkinId: initialActiveThSkinId,

    researchLevels: savedState.researchLevels || {
      swordsman: {
        troopId: 'swordsman',
        level: 1,
        maxLevel: 10,
        upgradeCost: { elixir: 2000 },
        upgradeTimeSeconds: 120,
        bonusDamagePct: 0,
        bonusHpPct: 0,
      },
    },
    currentResearchTroopId: savedState.currentResearchTroopId || null,
    researchEndTime: savedState.researchEndTime || null,

    clan: initialClan,
    activeClanWarTargetBaseId: null,
    battleReplays: Array.isArray(savedState.battleReplays) ? savedState.battleReplays : [],
    quests: initialQuests,
    campaignProgress: savedState.campaignProgress || {
      1: { stars: 0, completed: false, highDestruction: 0 },
    },
    activeCampaignLevelId: null,

    currentScreen: 'village',
    targetPlace: initialPlace,
    activeModal: null,
    soundEnabled: true,
    musicEnabled: true,

    setScreen: (screen) => set({ currentScreen: screen }),
    openModal: (modal) => set({ activeModal: modal }),
    closeModal: () => set({ activeModal: null }),
    selectBuilding: (id) => set({ selectedBuildingId: id }),
    setTargetPlace: (place) => set({ targetPlace: place, currentWeather: getWeatherByPlace(place.id) }),
    setWeather: (weatherType) => set({ currentWeather: ALL_WEATHERS[weatherType] || ALL_WEATHERS.clear }),
    setActiveClanWarTargetBaseId: (baseId) => set({ activeClanWarTargetBaseId: baseId }),
    toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

    // PvP Matchmaking Actions
    searchMatchmakingOpponent: () => {
      const state = get();
      if ((state.resources.gold || 0) < 50) return false;
      if (!get().spendResources({ gold: 50 })) return false;
      const opponent = generateMatchmakingOpponent(state.townHallLevel, state.playerTrophies);
      set({ currentPvPOpponent: opponent });
      sounds.playMatchFound();
      return true;
    },

    attackPvPOpponent: (opponentTarget) => {
      const opp = opponentTarget || get().currentPvPOpponent;
      if (!opp) return;
      set({
        targetPlace: opp.placeInfo,
        activeModal: null,
        currentScreen: 'battle',
      });
      sounds.playHorn();
    },

    // Campaign Story Mode Actions
    startCampaignBattle: (levelId: number) => {
      const lvl = CAMPAIGN_LEVELS.find((l) => l.id === levelId);
      if (!lvl) return;
      const place: PlaceInfo = {
        id: lvl.placeId,
        nameAr: lvl.placeNameAr,
        category: 'battlefield',
        categoryAr: 'معركة حملة',
        descAr: lvl.storyAr,
        tacticalAdvantageAr: lvl.challengeAr,
        recommendedPower: lvl.id * 1500,
        lootReward: lvl.rewards,
        icon: lvl.icon,
        unlockedAtTh: lvl.enemyThLevel,
        isRestrictedHeroes: lvl.isRestrictedHeroes,
      };
      set({
        activeCampaignLevelId: lvl.id,
        targetPlace: place,
        activeModal: null,
        currentScreen: 'battle',
      });
      sounds.playHorn();
    },

    completeCampaignLevel: (levelId: number, stars: number, destruction: number) => {
      if (stars < 1) return;
      const lvl = CAMPAIGN_LEVELS.find((l) => l.id === levelId);
      if (!lvl) return;

      set((curr) => {
        const prev = curr.campaignProgress[levelId] || { stars: 0, completed: false, highDestruction: 0 };
        const nextProgress = {
          ...curr.campaignProgress,
          [levelId]: {
            stars: Math.max(prev.stars, stars),
            completed: true,
            highDestruction: Math.max(prev.highDestruction, destruction),
          },
        };

        if (!prev.completed) {
          get().addResources(lvl.rewards);
        }

        return {
          campaignProgress: nextProgress,
        };
      });
    },

    // Clan Actions
    createClan: (name, description, badgeIcon, badgeColor, clanType, minTrophies) => {
      const cost = { gold: 1000 };
      if (!get().spendResources(cost)) return false;
      const state = get();
      const newClan: ClanInfo = {
        name,
        tag: `#${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
        badgeColor,
        badgeIcon,
        level: 1,
        trophies: state.playerTrophies,
        warWinStreak: 0,
        treasury: { gold: 50000, elixir: 50000, iron: 25000 },
        membersCount: 1,
        maxMembers: 50,
        description,
        clanType,
        minTrophies,
        castleTroops: {},
        maxCastleCapacity: 25,
        members: [
          {
            id: 'me',
            name: 'أنت (القائد الأعلى)',
            role: 'قائد',
            trophies: state.playerTrophies,
            donations: 0,
            level: state.townHallLevel,
            attacksUsed: 0,
          },
        ],
        chat: [
          {
            id: `c_${Date.now()}`,
            sender: 'نظام التحالف',
            role: 'مشرف',
            message: `تم تأسيس تحالف [${name}] بنجاح! دعوة الأعضاء مفتوحة الآن لجميع المحاربين.`,
            time: 'الآن',
          },
        ],
        war: {
          isActive: false,
          phase: 'preparation',
          enemyClanName: 'حلف صقور الظلام',
          enemyClanTag: '#DARK-HAWKS',
          ourStars: 0,
          enemyStars: 0,
          attacksRemaining: 2,
          maxAttacks: 2,
          hoursRemaining: 24,
          totalWarHours: 48,
          preparationHours: 24,
          battleHours: 24,
          enemyBases: [],
        },
      };
      set({ clan: newClan });
      sounds.playUpgrade();
      return true;
    },

    leaveClan: () => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          membersCount: Math.max(1, curr.clan.membersCount - 1),
          members: curr.clan.members.filter((m) => m.id !== 'me'),
        },
      }));
    },

    joinClan: (clanName) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          name: clanName,
          membersCount: curr.clan.membersCount + 1,
          members: [
            ...curr.clan.members,
            {
              id: 'me',
              name: 'أنت (القائد الأعلى)',
              role: 'محارب',
              trophies: curr.playerTrophies,
              donations: 0,
              level: curr.townHallLevel,
              attacksUsed: 0,
            },
          ],
        },
      }));
      sounds.playUpgrade();
    },

    donateClanTroop: (chatId, troopId) => {
      const state = get();
      const currentCount = state.armyCamp[troopId] ?? state.trainedTroops[troopId] ?? 0;
      if (currentCount <= 0) return false;

      const nextTroops = {
        ...state.armyCamp,
        ...state.trainedTroops,
        [troopId]: currentCount - 1,
      };

      const updatedChat = state.clan.chat.map((msg) => {
        if (msg.id === chatId) {
          return {
            ...msg,
            donatedCount: (msg.donatedCount || 0) + 1,
          };
        }
        return msg;
      });

      const nextCastleTroops = { ...(state.clan.castleTroops || {}) };
      nextCastleTroops[troopId] = (nextCastleTroops[troopId] || 0) + 1;

      set((curr) => ({
        armyCamp: nextTroops,
        trainedTroops: nextTroops,
        armyHousingUsed: calculateArmyHousing(nextTroops),
        resources: {
          ...curr.resources,
          gold: curr.resources.gold + 400,
        },
        clan: {
          ...curr.clan,
          chat: updatedChat,
          castleTroops: nextCastleTroops,
        },
      }));
      sounds.playDonation();
      return true;
    },

    promoteClanMember: (memberId) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          members: curr.clan.members.map((m) =>
            m.id === memberId
              ? {
                  ...m,
                  role: m.role === 'عضو' ? 'محارب' : m.role === 'محارب' ? 'نائب قائد' : m.role,
                }
              : m
          ),
        },
      }));
      sounds.playClick();
    },

    kickClanMember: (memberId) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          membersCount: Math.max(1, curr.clan.membersCount - 1),
          members: curr.clan.members.filter((m) => m.id !== memberId),
        },
      }));
      sounds.playClick();
    },

    startClanWar: () => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          war: {
            ...curr.clan.war,
            isActive: true,
            phase: 'battle',
            hoursRemaining: 24,
            ourStars: 0,
            enemyStars: 0,
            attacksRemaining: 2,
          },
        },
      }));
      sounds.playWarDrum();
    },

    // Gem Store & Skins Actions
    unlockSkin: (skinId) => {
      const state = get();
      const skin = state.skins.find((s) => s.id === skinId);
      if (!skin || skin.unlocked) return false;
      if (state.resources.gems < skin.costGems) return false;

      const nextGems = state.resources.gems - skin.costGems;
      const nextSkins = state.skins.map((s) =>
        s.id === skinId
          ? { ...s, unlocked: true, active: true }
          : s.category === skin.category
          ? { ...s, active: false }
          : s
      );

      set({
        resources: { ...state.resources, gems: nextGems },
        skins: nextSkins,
        activeTownHallSkinId: skin.category === 'townhall' ? skinId : state.activeTownHallSkinId,
      });
      sounds.playSkinUnlock();
      return true;
    },

    equipSkin: (skinId) => {
      const state = get();
      const skin = state.skins.find((s) => s.id === skinId);
      if (!skin || !skin.unlocked) return;

      set({
        skins: state.skins.map((s) =>
          s.category === skin.category ? { ...s, active: s.id === skinId } : s
        ),
        activeTownHallSkinId: skin.category === 'townhall' ? skinId : state.activeTownHallSkinId,
      });
      sounds.playClick();
    },

    buyShieldWithGems: (hours, costGems) => {
      const state = get();
      if (state.resources.gems < costGems) return false;
      set({
        resources: { ...state.resources, gems: state.resources.gems - costGems },
        shieldEndTime: Date.now() + hours * 3600 * 1000,
      });
      sounds.playGemSpend();
      return true;
    },

    buyResourceBooster: (costGems) => {
      const state = get();
      if (state.resources.gems < costGems) return false;
      const boostedBuildings = state.buildings.map((b) => {
        if (b.productionType && b.productionRatePerHour) {
          return {
            ...b,
            uncollected: Math.min(
              b.maxUncollected || 10000,
              (b.uncollected || 0) + b.productionRatePerHour * 2
            ),
          };
        }
        return b;
      });
      set({
        resources: { ...state.resources, gems: state.resources.gems - costGems },
        buildings: boostedBuildings,
      });
      sounds.playGemSpend();
      return true;
    },

    // Real-time troop deployment with strict deduction & dynamic housing update
    deployTroop: (troopId: string) => {
      const state = get();
      const currentCount = state.armyCamp[troopId] ?? state.trainedTroops[troopId] ?? 0;
      if (currentCount <= 0) return false;

      const nextTroops = {
        ...state.armyCamp,
        ...state.trainedTroops,
        [troopId]: currentCount - 1,
      };

      set({
        armyCamp: nextTroops,
        trainedTroops: nextTroops,
        armyHousingUsed: calculateArmyHousing(nextTroops),
      });
      return true;
    },

    castSpell: (spellId: string) => {
      const state = get();
      const currentCount = state.trainedSpells[spellId] || 0;
      if (currentCount <= 0) return false;

      set((curr) => ({
        trainedSpells: {
          ...curr.trainedSpells,
          [spellId]: currentCount - 1,
        },
      }));
      return true;
    },

    deploySiege: (siegeId: string) => {
      const state = get();
      const currentCount = state.trainedSiege[siegeId] || 0;
      if (currentCount <= 0) return false;

      set((curr) => ({
        trainedSiege: {
          ...curr.trainedSiege,
          [siegeId]: currentCount - 1,
        },
      }));
      return true;
    },

    triggerHeroSkill: (_heroId: string, _durationSec = 10) => {
      const now = Date.now();
      const state = get();
      if (now < state.heroSkillCooldownUntil) {
        return false;
      }
      set({ heroSkillCooldownUntil: now + 10000 });
      return true;
    },

    setActivePet: (petId: string) => set({ activePetId: petId }),

    upgradePet: (petId: string) => {
      const state = get();
      const pet = state.pets.find((p) => p.id === petId);
      if (!pet || pet.level >= pet.maxLevel) return false;

      const cost = { elixir: pet.level * 4000, wood: pet.level * 2000 };
      if (!get().spendResources(cost)) return false;

      set((curr) => ({
        pets: curr.pets.map((p) =>
          p.id === petId
            ? {
                ...p,
                level: p.level + 1,
                hp: Math.round(p.hp * 1.2),
                damage: Math.round(p.damage * 1.25),
              }
            : p
        ),
      }));
      sounds.playLevelUp();
      return true;
    },

    upgradeHeroSkillBranch: (heroId: string, branch: 'offense' | 'defense' | 'utility') => {
      const cost = { gems: 75 };
      if (!get().spendResources(cost)) return false;

      set((curr) => {
        const existing = curr.heroSkillBranches[heroId] || {
          heroId,
          offenseLevel: 1,
          defenseLevel: 1,
          utilityLevel: 1,
        };

        const updatedBranch = {
          ...existing,
          [`${branch}Level`]: existing[`${branch}Level` as keyof HeroSkillBranch] as number + 1,
        };

        return {
          heroSkillBranches: {
            ...curr.heroSkillBranches,
            [heroId]: updatedBranch,
          },
        };
      });
      sounds.playUpgrade();
      return true;
    },

    // Surplus retention on resource collection
    collectResource: (buildingId) => {
      set((state) => {
        const building = state.buildings.find((b) => b.id === buildingId);
        if (!building || !building.uncollected || !building.productionType) return state;

        const amount = Math.floor(building.uncollected);
        const type = building.productionType;
        const currentAmount = state.resources[type];
        const thConfig = TOWN_HALL_LEVELS[state.townHallLevel] || TOWN_HALL_LEVELS[1];
        const maxCap = thConfig.maxStorage[type as keyof typeof thConfig.maxStorage] || 1000000;
        const spaceAvailable = Math.max(0, maxCap - currentAmount);
        const actualCollected = Math.min(amount, spaceAvailable);

        if (actualCollected <= 0) return state;

        const remainingUncollected = Math.max(0, building.uncollected - actualCollected);

        const updatedBuildings = state.buildings.map((b) =>
          b.id === buildingId ? { ...b, uncollected: remainingUncollected } : b
        );

        return {
          resources: {
            ...state.resources,
            [type]: currentAmount + actualCollected,
          },
          buildings: updatedBuildings,
        };
      });
    },

    collectAllResources: () => {
      set((state) => {
        const thConfig = TOWN_HALL_LEVELS[state.townHallLevel] || TOWN_HALL_LEVELS[1];
        const res = { ...state.resources };

        const updatedBuildings = state.buildings.map((b) => {
          if (!b.uncollected || b.uncollected <= 0 || !b.productionType) return b;
          const type = b.productionType;
          const maxStorage = thConfig.maxStorage[type as keyof typeof thConfig.maxStorage] || 1000000;
          const spaceAvailable = Math.max(0, maxStorage - res[type]);
          const actualCollected = Math.min(Math.floor(b.uncollected), spaceAvailable);

          if (actualCollected > 0) {
            res[type] += actualCollected;
            return { ...b, uncollected: Math.max(0, b.uncollected - actualCollected) };
          }
          return b;
        });

        return {
          resources: res,
          buildings: updatedBuildings,
        };
      });
    },

    addResources: (loot) => {
      set((state) => {
        const thConfig = TOWN_HALL_LEVELS[state.townHallLevel] || TOWN_HALL_LEVELS[1];
        return {
          resources: {
            gold: Math.min(thConfig.maxStorage.gold, state.resources.gold + (loot.gold || 0)),
            wood: Math.min(thConfig.maxStorage.wood, state.resources.wood + (loot.wood || 0)),
            iron: Math.min(thConfig.maxStorage.iron, state.resources.iron + (loot.iron || 0)),
            elixir: Math.min(thConfig.maxStorage.elixir, state.resources.elixir + (loot.elixir || 0)),
            gems: state.resources.gems + (loot.gems || 0),
          },
        };
      });
    },

    spendResources: (cost) => {
      const { resources } = get();
      if ((cost.gold || 0) > resources.gold) return false;
      if ((cost.wood || 0) > resources.wood) return false;
      if ((cost.iron || 0) > resources.iron) return false;
      if ((cost.elixir || 0) > resources.elixir) return false;
      if ((cost.gems || 0) > resources.gems) return false;

      set({
        resources: {
          gold: resources.gold - (cost.gold || 0),
          wood: resources.wood - (cost.wood || 0),
          iron: resources.iron - (cost.iron || 0),
          elixir: resources.elixir - (cost.elixir || 0),
          gems: resources.gems - (cost.gems || 0),
        },
      });
      return true;
    },

    startBuildingUpgrade: (buildingId) => {
      const state = get();
      if (state.buildersBusy >= state.buildersTotal) return false;

      const building = state.buildings.find((b) => b.id === buildingId);
      if (!building || building.isUpgrading || building.level >= building.maxLevel) return false;

      if (!get().spendResources(building.upgradeCost)) return false;

      const upgradeDuration = Math.min(28800, building.upgradeTimeSeconds || 60);
      const finishTime = Date.now() + upgradeDuration * 1000;

      set((curr) => {
        const updated = curr.buildings.map((b) =>
          b.id === buildingId
            ? { ...b, isUpgrading: true, upgradeEndTime: finishTime }
            : b
        );
        return {
          buildings: updated,
          buildersBusy: calculateBusyBuilders(updated, curr.obstacles),
        };
      });

      return true;
    },

    finishBuildingUpgradeInstant: (buildingId) => {
      set((state) => {
        let thLevel = state.townHallLevel;
        const updated = state.buildings.map((b) => {
          if (b.id !== buildingId) return b;
          const nextLevel = b.level === 0 ? 1 : Math.min(b.maxLevel, b.level + 1);
          if (b.type === 'townhall') {
            thLevel = nextLevel;
          }
          return {
            ...b,
            level: nextLevel,
            hp: Math.round(b.hp * 1.25),
            maxHp: Math.round(b.maxHp * 1.25),
            damage: b.damage ? Math.round(b.damage * 1.2) : undefined,
            isUpgrading: false,
            upgradeEndTime: undefined,
          };
        });

        const updatedQuests = state.quests.map((q) =>
          q.id === 'q_upgrade_th' ? { ...q, progress: thLevel } : q
        );

        return {
          buildings: updated,
          townHallLevel: thLevel,
          quests: updatedQuests,
          buildersBusy: calculateBusyBuilders(updated, state.obstacles),
        };
      });
    },

    placeNewBuilding: (buildingData) => {
      const state = get();
      if (state.buildersBusy >= state.buildersTotal) return false;
      if (!get().spendResources(buildingData.upgradeCost)) return false;

      const newId = `b_${Date.now()}`;
      const newBuilding: BuildingData = {
        ...buildingData,
        id: newId,
        level: 0,
        isUpgrading: true,
        upgradeEndTime: Date.now() + Math.min(28800, buildingData.upgradeTimeSeconds || 30) * 1000,
      };

      set((curr) => {
        const nextBuildings = [...curr.buildings, newBuilding];
        return {
          buildings: nextBuildings,
          buildersBusy: calculateBusyBuilders(nextBuildings, curr.obstacles),
        };
      });
      return true;
    },

    moveBuilding: (buildingId, newGridX, newGridZ) => {
      set((state) => ({
        buildings: state.buildings.map((b) =>
          b.id === buildingId ? { ...b, gridX: newGridX, gridZ: newGridZ } : b
        ),
      }));
      return true;
    },

    startClearingObstacle: (obstacleId) => {
      const state = get();
      if (state.buildersBusy >= state.buildersTotal) return false;
      const obs = state.obstacles.find((o) => o.id === obstacleId);
      if (!obs || obs.isClearing) return false;

      if (!get().spendResources(obs.clearCost)) return false;

      const finishTime = Date.now() + obs.clearTimeSeconds * 1000;
      set((curr) => {
        const nextObstacles = curr.obstacles.map((o) =>
          o.id === obstacleId ? { ...o, isClearing: true, clearingEndTime: finishTime } : o
        );
        return {
          obstacles: nextObstacles,
          buildersBusy: calculateBusyBuilders(curr.buildings, nextObstacles),
        };
      });
      return true;
    },

    trainTroop: (troopId, cost, _housing) => {
      const state = get();
      const troopHousing = TROOP_HOUSING_MAP[troopId] || 1;
      if (state.armyHousingUsed + troopHousing > state.maxArmyHousing) return false;
      if (!get().spendResources(cost)) return false;

      set((curr) => {
        const currentCount = curr.armyCamp[troopId] ?? curr.trainedTroops[troopId] ?? 0;
        const nextTroops = {
          ...curr.armyCamp,
          ...curr.trainedTroops,
          [troopId]: currentCount + 1,
        };
        const updatedQuests = curr.quests.map((q) =>
          q.id === 'q_train_army' ? { ...q, progress: Math.min(q.target, q.progress + 1) } : q
        );
        return {
          armyCamp: nextTroops,
          trainedTroops: nextTroops,
          armyHousingUsed: calculateArmyHousing(nextTroops),
          quests: updatedQuests,
        };
      });
      return true;
    },

    trainTroops: (troopId: string, amount: number) => {
      if (amount <= 0) return false;
      const state = get();
      const troopDef = ALL_TROOPS.find((t) => t.id === troopId);
      if (!troopDef) return false;

      const singleElixir = troopDef.cost.elixir || 0;
      const singleIron = troopDef.cost.iron || 0;
      const troopHousing = troopDef.housingSpace || 1;

      const totalCost = {
        elixir: singleElixir * amount,
        iron: singleIron * amount,
      };

      if (state.armyHousingUsed + troopHousing * amount > state.maxArmyHousing) return false;
      if (!get().spendResources(totalCost)) return false;

      set((curr) => {
        const currentCount = curr.armyCamp[troopId] ?? curr.trainedTroops[troopId] ?? 0;
        const nextTroops = {
          ...curr.armyCamp,
          ...curr.trainedTroops,
          [troopId]: currentCount + amount,
        };
        const updatedQuests = curr.quests.map((q) =>
          q.id === 'q_train_army' ? { ...q, progress: Math.min(q.target, q.progress + amount) } : q
        );
        return {
          armyCamp: nextTroops,
          trainedTroops: nextTroops,
          armyHousingUsed: calculateArmyHousing(nextTroops),
          quests: updatedQuests,
        };
      });
      return true;
    },

    dismissTroop: (troopId: string) => {
      const state = get();
      const currentCount = state.armyCamp[troopId] ?? state.trainedTroops[troopId] ?? 0;
      if (currentCount <= 0) return false;

      const troopDef = ALL_TROOPS.find((t) => t.id === troopId);
      if (troopDef) {
        get().addResources({
          elixir: troopDef.cost.elixir || 0,
          iron: troopDef.cost.iron || 0,
        });
      }

      set((curr) => {
        const latestCount = curr.armyCamp[troopId] ?? curr.trainedTroops[troopId] ?? 0;
        const nextTroops = {
          ...curr.armyCamp,
          ...curr.trainedTroops,
          [troopId]: Math.max(0, latestCount - 1),
        };
        return {
          armyCamp: nextTroops,
          trainedTroops: nextTroops,
          armyHousingUsed: calculateArmyHousing(nextTroops),
        };
      });
      return true;
    },

    clearArmyCamp: () => {
      const state = get();
      let refundElixir = 0;
      let refundIron = 0;
      const merged = { ...state.armyCamp, ...state.trainedTroops };
      Object.entries(merged).forEach(([id, count]) => {
        if (count > 0) {
          const troopDef = ALL_TROOPS.find((t) => t.id === id);
          if (troopDef) {
            refundElixir += (troopDef.cost.elixir || 0) * count;
            refundIron += (troopDef.cost.iron || 0) * count;
          }
        }
      });
      if (refundElixir > 0 || refundIron > 0) {
        get().addResources({ elixir: refundElixir, iron: refundIron });
      }
      set({
        armyCamp: {},
        trainedTroops: {},
        armyHousingUsed: 0,
      });
    },

    consumeTroopsAfterBattle: (deployedTroops: Record<string, number>) => {
      set((curr) => {
        const nextCamp = { ...curr.armyCamp, ...curr.trainedTroops };
        Object.entries(deployedTroops).forEach(([troopId, count]) => {
          if (nextCamp[troopId] !== undefined) {
            nextCamp[troopId] = Math.max(0, nextCamp[troopId] - count);
          }
        });
        return {
          armyCamp: nextCamp,
          trainedTroops: nextCamp,
          armyHousingUsed: calculateArmyHousing(nextCamp),
        };
      });
    },

    addXP: (amount: number) => {
      if (amount <= 0) return { leveledUp: false, newLevel: get().playerLevel };
      let leveledUp = false;
      let finalLevel = get().playerLevel;

      set((curr) => {
        let newXp = curr.xp + amount;
        let newLvl = curr.playerLevel;
        let required = newLvl * 1000;

        while (newXp >= required) {
          newXp -= required;
          newLvl += 1;
          required = newLvl * 1000;
          leveledUp = true;
        }

        finalLevel = newLvl;
        if (leveledUp) {
          sounds.playUpgrade();
        }

        return {
          xp: newXp,
          playerLevel: newLvl,
          maxXP: required,
        };
      });

      return { leveledUp, newLevel: finalLevel };
    },

    trainSpell: (spellId, cost) => {
      if (!get().spendResources(cost)) return false;
      set((curr) => ({
        trainedSpells: {
          ...curr.trainedSpells,
          [spellId]: (curr.trainedSpells[spellId] || 0) + 1,
        },
      }));
      return true;
    },

    dismissSpell: (spellId: string) => {
      const state = get();
      const count = state.trainedSpells[spellId] || 0;
      if (count <= 0) return false;
      const spellDef = ALL_SPELLS.find((s) => s.id === spellId);
      if (spellDef) {
        get().addResources({ elixir: spellDef.cost.elixir });
      }
      set((curr) => ({
        trainedSpells: {
          ...curr.trainedSpells,
          [spellId]: Math.max(0, (curr.trainedSpells[spellId] || 0) - 1),
        },
      }));
      return true;
    },

    trainSiege: (siegeId, cost) => {
      if (!get().spendResources(cost)) return false;
      set((curr) => ({
        trainedSiege: {
          ...curr.trainedSiege,
          [siegeId]: (curr.trainedSiege[siegeId] || 0) + 1,
        },
      }));
      return true;
    },

    dismissSiege: (siegeId: string) => {
      const state = get();
      const count = state.trainedSiege[siegeId] || 0;
      if (count <= 0) return false;
      const siegeDef = ALL_SIEGE_MACHINES.find((s) => s.id === siegeId);
      if (siegeDef) {
        get().addResources({ wood: siegeDef.cost.wood, iron: siegeDef.cost.iron });
      }
      set((curr) => ({
        trainedSiege: {
          ...curr.trainedSiege,
          [siegeId]: Math.max(0, (curr.trainedSiege[siegeId] || 0) - 1),
        },
      }));
      return true;
    },

    consumeArmyForBattle: (troops, spells, siege) => {
      set((curr) => {
        const nextTroops = { ...curr.armyCamp, ...curr.trainedTroops };
        Object.entries(troops).forEach(([id, count]) => {
          nextTroops[id] = Math.max(0, (nextTroops[id] || 0) - count);
        });

        const nextSpells = { ...curr.trainedSpells };
        Object.entries(spells).forEach(([id, count]) => {
          nextSpells[id] = Math.max(0, (nextSpells[id] || 0) - count);
        });

        const nextSiege = { ...curr.trainedSiege };
        Object.entries(siege).forEach(([id, count]) => {
          nextSiege[id] = Math.max(0, (nextSiege[id] || 0) - count);
        });

        return {
          armyCamp: nextTroops,
          trainedTroops: nextTroops,
          armyHousingUsed: calculateArmyHousing(nextTroops),
          trainedSpells: nextSpells,
          trainedSiege: nextSiege,
        };
      });
    },

    setActiveHero: (heroId) => set({ activeHeroId: heroId }),
    setSecondaryHero: (heroId) => set({ secondaryHeroId: heroId }),
    getActiveElementalSynergy: () => {
      const { heroes, activeHeroId, secondaryHeroId } = get();
      if (!activeHeroId || !secondaryHeroId || activeHeroId === secondaryHeroId) return null;
      const h1 = heroes.find((h) => h.id === activeHeroId);
      const h2 = heroes.find((h) => h.id === secondaryHeroId);
      if (!h1?.element || !h2?.element) return null;
      const key1 = `${h1.element}+${h2.element}`;
      const key2 = `${h2.element}+${h1.element}`;
      return ELEMENTAL_SYNERGIES[key1] || ELEMENTAL_SYNERGIES[key2] || null;
    },

    upgradeHero: (heroId) => {
      const state = get();
      const hero = state.heroes.find((h) => h.id === heroId);
      if (!hero || hero.level >= hero.maxLevel) return false;

      const upgradeCost = { elixir: hero.level * 3500, iron: hero.level * 1500 };
      if (!get().spendResources(upgradeCost)) return false;

      set((curr) => ({
        heroes: curr.heroes.map((h) =>
          h.id === heroId
            ? {
                ...h,
                level: h.level + 1,
                hp: Math.round(h.hp * 1.15),
                damage: Math.round(h.damage * 1.15),
              }
            : h
        ),
      }));
      return true;
    },

    unlockHeroRune: (heroId) => {
      const hero = get().heroes.find((h) => h.id === heroId);
      if (!hero || hero.runeUnlocked) return false;
      if (!get().spendResources({ gems: 200 })) return false;

      set((curr) => ({
        heroes: curr.heroes.map((h) =>
          h.id === heroId
            ? {
                ...h,
                runeUnlocked: true,
                damage: Math.round(h.damage * 1.3),
                hp: Math.round(h.hp * 1.3),
              }
            : h
        ),
      }));
      return true;
    },

    startResearch: (troopId, cost, durationSeconds = 120) => {
      const state = get();
      if (state.currentResearchTroopId && state.researchEndTime && Date.now() < state.researchEndTime) {
        return false;
      }
      if (!get().spendResources(cost)) return false;

      const finishTime = Date.now() + durationSeconds * 1000;
      set({
        currentResearchTroopId: troopId,
        researchEndTime: finishTime,
      });
      return true;
    },

    finishResearchInstant: () => {
      const state = get();
      const troopId = state.currentResearchTroopId;
      if (!troopId) return;

      const current = state.researchLevels[troopId] || {
        troopId,
        level: 1,
        maxLevel: 10,
        upgradeCost: { elixir: 2500 },
        upgradeTimeSeconds: 120,
        bonusDamagePct: 0,
        bonusHpPct: 0,
      };

      set((curr) => ({
        currentResearchTroopId: null,
        researchEndTime: null,
        researchLevels: {
          ...curr.researchLevels,
          [troopId]: {
            ...current,
            level: current.level + 1,
            bonusDamagePct: current.bonusDamagePct + 12,
            bonusHpPct: current.bonusHpPct + 15,
          },
        },
      }));
    },

    sendClanMessage: (message) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          chat: [
            ...curr.clan.chat,
            {
              id: `c_${Date.now()}`,
              sender: 'أنت (القائد الأعلى)',
              role: 'قائد',
              message,
              time: 'الآن',
            },
          ],
        },
      }));
    },

    requestClanDonation: (troopName) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          chat: [
            ...curr.clan.chat,
            {
              id: `req_${Date.now()}`,
              sender: 'أنت (القائد الأعلى)',
              role: 'قائد',
              message: `طلب دعم عاجل: أرسلوا لي ${troopName} لمعركة الحسم!`,
              time: 'الآن',
              isDonationRequest: true,
              troopRequested: troopName,
              donatedCount: 0,
            },
          ],
        },
      }));
    },

    donateClanTroops: (chatId) => {
      set((curr) => ({
        clan: {
          ...curr.clan,
          chat: curr.clan.chat.map((msg) =>
            msg.id === chatId
              ? { ...msg, donatedCount: (msg.donatedCount || 0) + 1 }
              : msg
          ),
        },
      }));
    },

    executeClanWarAttack: (enemyBaseId, stars, destruction) => {
      set((curr) => {
        const war = curr.clan.war;
        if (war.attacksRemaining <= 0) return curr;

        const updatedBases = war.enemyBases.map((base) => {
          if (base.id !== enemyBaseId) return base;
          return {
            ...base,
            starsEarned: Math.max(base.starsEarned, stars),
            destruction: Math.max(base.destruction, destruction),
            attackerName: 'أنت (القائد الأعلى)',
          };
        });

        const newStars = war.ourStars + stars;

        const updatedQuests = curr.quests.map((q) =>
          q.id === 'q_clan_attack' ? { ...q, progress: 1 } : q
        );

        return {
          quests: updatedQuests,
          clan: {
            ...curr.clan,
            war: {
              ...war,
              ourStars: newStars,
              attacksRemaining: war.attacksRemaining - 1,
              enemyBases: updatedBases,
            },
          },
        };
      });
    },

    claimQuestReward: (questId: string) => {
      const state = get();
      const q = state.quests.find((item) => item.id === questId);
      if (!q || q.claimed || q.progress < q.target) return;

      get().addResources(q.reward);
      sounds.playQuestComplete();

      set((curr) => ({
        quests: curr.quests.map((item) =>
          item.id === questId ? { ...item, claimed: true } : item
        ),
      }));
    },

    updateQuestProgress: (questId: string, increment = 1) => {
      set((curr) => ({
        quests: curr.quests.map((item) =>
          item.id === questId
            ? { ...item, progress: Math.min(item.target, item.progress + increment) }
            : item
        ),
      }));
    },

    grantShield: (hours) => {
      set({ shieldEndTime: Date.now() + hours * 3600 * 1000 });
    },

    applyBattleResult: (stars, destruction, loot, replayEvents, duration) => {
      const state = get();
      get().addResources(loot);

      if (destruction >= 60) {
        get().grantShield(12);
      }

      const newReplay: BattleReplay = {
        id: `rep_${Date.now()}`,
        targetPlaceName: state.targetPlace.nameAr,
        date: new Date().toLocaleDateString('ar-EG', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        stars,
        destruction,
        lootGained: loot,
        events: replayEvents,
        durationSeconds: duration,
      };

      let updatedQuests = state.quests;
      if (stars >= 3) {
        updatedQuests = updatedQuests.map((q) =>
          q.id === 'q_win_battles' ? { ...q, progress: Math.min(q.target, q.progress + 1) } : q
        );
      }
      if (state.targetPlace.id === 'place_dragon_cave' && stars >= 1) {
        updatedQuests = updatedQuests.map((q) =>
          q.id === 'q_dragon_boss' ? { ...q, progress: 1 } : q
        );
      }

      if (state.activeCampaignLevelId && stars >= 1) {
        get().completeCampaignLevel(state.activeCampaignLevelId, stars, destruction);
      }

      get().addXP(Math.max(25, stars * 150 + destruction * 2));

      set((curr) => ({
        battleReplays: [newReplay, ...curr.battleReplays].slice(0, 15),
        quests: updatedQuests,
        activeCampaignLevelId: null,
      }));
    },

    endBattle: (isRetreat: boolean) => {
      const state = get();
      if (isRetreat) {
        sounds.playDefeat();
        // Record zero-star retreat replay
        const newReplay: BattleReplay = {
          id: `rep_${Date.now()}`,
          targetPlaceName: state.targetPlace.nameAr,
          date: new Date().toLocaleDateString('ar-EG', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          stars: 0,
          destruction: 0,
          lootGained: {},
          events: [],
          durationSeconds: 1,
        };

        set((curr) => ({
          currentScreen: 'village',
          activeCampaignLevelId: null,
          activeClanWarTargetBaseId: null,
          battleReplays: [newReplay, ...curr.battleReplays].slice(0, 15),
        }));
      } else {
        set({
          currentScreen: 'village',
          activeCampaignLevelId: null,
          activeClanWarTargetBaseId: null,
        });
      }
    },

    tick: () => {
      const now = Date.now();
      const state = get();

      let buildingsChanged = false;
      let obstaclesChanged = false;
      let thLevel = state.townHallLevel;

      const nextBuildings = state.buildings.map((b) => {
        let updated = { ...b };

        if (b.isUpgrading && b.upgradeEndTime && now >= b.upgradeEndTime) {
          buildingsChanged = true;
          const nextLvl = b.level === 0 ? 1 : Math.min(b.maxLevel, b.level + 1);
          if (b.type === 'townhall') {
            thLevel = nextLvl;
          }
          updated = {
            ...updated,
            level: nextLvl,
            isUpgrading: false,
            upgradeEndTime: undefined,
            hp: Math.round(b.hp * 1.25),
            maxHp: Math.round(b.maxHp * 1.25),
            damage: b.damage ? Math.round(b.damage * 1.2) : undefined,
          };
        }

        if (b.productionType && b.productionRatePerHour && !b.isUpgrading) {
          const ratePerSecond = b.productionRatePerHour / 3600;
          const currentUncollected = b.uncollected || 0;
          const maxCap = b.maxUncollected || 10000;
          if (currentUncollected < maxCap) {
            updated.uncollected = Math.min(maxCap, currentUncollected + ratePerSecond);
            buildingsChanged = true;
          }
        }

        return updated;
      });

      let gemsAwarded = 0;
      let obstaclesClearedCount = 0;
      const nextObstacles: ObstacleData[] = [];
      state.obstacles.forEach((obs) => {
        if (obs.isClearing && obs.clearingEndTime && now >= obs.clearingEndTime) {
          obstaclesChanged = true;
          gemsAwarded += obs.gemReward;
          obstaclesClearedCount += 1;
        } else {
          nextObstacles.push(obs);
        }
      });

      let shieldEnd = state.shieldEndTime;
      if (shieldEnd && now >= shieldEnd) {
        shieldEnd = null;
      }

      let researchFinishedTroopId: string | null = null;
      if (state.currentResearchTroopId && state.researchEndTime && now >= state.researchEndTime) {
        researchFinishedTroopId = state.currentResearchTroopId;
      }

      if (
        buildingsChanged ||
        obstaclesChanged ||
        gemsAwarded > 0 ||
        shieldEnd !== state.shieldEndTime ||
        researchFinishedTroopId !== null
      ) {
        set((curr) => {
          const updatedBusy = calculateBusyBuilders(nextBuildings, nextObstacles);
          let updatedQuests = curr.quests;
          if (obstaclesClearedCount > 0) {
            updatedQuests = updatedQuests.map((q) =>
              q.id === 'q_clear_obstacles'
                ? { ...q, progress: Math.min(q.target, q.progress + obstaclesClearedCount) }
                : q
            );
          }
          if (thLevel >= 3) {
            updatedQuests = updatedQuests.map((q) =>
              q.id === 'q_upgrade_th' ? { ...q, progress: Math.max(q.progress, thLevel) } : q
            );
          }

          let updatedResearchLevels = curr.researchLevels;
          if (researchFinishedTroopId) {
            const current = curr.researchLevels[researchFinishedTroopId] || {
              troopId: researchFinishedTroopId,
              level: 1,
              maxLevel: 10,
              upgradeCost: { elixir: 2500 },
              upgradeTimeSeconds: 120,
              bonusDamagePct: 0,
              bonusHpPct: 0,
            };
            updatedResearchLevels = {
              ...curr.researchLevels,
              [researchFinishedTroopId]: {
                ...current,
                level: current.level + 1,
                bonusDamagePct: current.bonusDamagePct + 12,
                bonusHpPct: current.bonusHpPct + 15,
              },
            };
          }

          return {
            buildings: nextBuildings,
            obstacles: nextObstacles,
            townHallLevel: thLevel,
            maxArmyHousing: calculateMaxArmyHousing(thLevel, nextBuildings),
            buildersBusy: updatedBusy,
            shieldEndTime: shieldEnd,
            quests: updatedQuests,
            currentResearchTroopId: researchFinishedTroopId ? null : curr.currentResearchTroopId,
            researchEndTime: researchFinishedTroopId ? null : curr.researchEndTime,
            researchLevels: updatedResearchLevels,
            resources: {
              ...curr.resources,
              gems: curr.resources.gems + gemsAwarded,
            },
          };
        });
      }

      try {
        const toSave = {
          resources: get().resources,
          buildings: get().buildings,
          obstacles: get().obstacles,
          heroes: get().heroes,
          activeHeroId: get().activeHeroId,
          secondaryHeroId: get().secondaryHeroId,
          pets: get().pets,
          activePetId: get().activePetId,
          heroSkillBranches: get().heroSkillBranches,
          armyCamp: get().armyCamp,
          trainedTroops: get().trainedTroops,
          trainedSpells: get().trainedSpells,
          trainedSiege: get().trainedSiege,
          playerLevel: get().playerLevel,
          xp: get().xp,
          researchLevels: get().researchLevels,
          currentResearchTroopId: get().currentResearchTroopId,
          researchEndTime: get().researchEndTime,
          clan: get().clan,
          skins: get().skins,
          activeTownHallSkinId: get().activeTownHallSkinId,
          playerTrophies: get().playerTrophies,
          battleReplays: get().battleReplays,
          quests: get().quests,
          campaignProgress: get().campaignProgress,
          shieldEndTime: get().shieldEndTime,
          lastSaveTime: Date.now(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      } catch {
        // Ignore quota errors
      }
    },

    resetAllProgress: () => {
      localStorage.removeItem(STORAGE_KEY);
      const initialTroopsState = {
        swordsman: 25,
        archer: 20,
        rock_golem: 2,
        fire_dragon: 2,
        healer: 2,
      };
      set({
        resources: INITIAL_RESOURCES,
        buildings: INITIAL_BUILDINGS,
        obstacles: INITIAL_OBSTACLES,
        townHallLevel: 1,
        playerLevel: 1,
        xp: 0,
        maxXP: 1000,
        heroes: ALL_HEROES,
        activeHeroId: 'navigator',
        secondaryHeroId: 'desert_master',
        pets: INITIAL_PETS,
        activePetId: 'pet_hound',
        heroSkillBranches: {
          navigator: { heroId: 'navigator', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
          desert_master: { heroId: 'desert_master', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
          frost_monarch: { heroId: 'frost_monarch', offenseLevel: 1, defenseLevel: 1, utilityLevel: 1 },
        },
        armyCamp: initialTroopsState,
        trainedTroops: initialTroopsState,
        trainingQueue: [],
        trainedSpells: { rage: 3, heal: 3, freeze: 2 },
        trainedSiege: { catapult: 2 },
        armyHousingUsed: calculateArmyHousing(initialTroopsState),
        maxArmyHousing: calculateMaxArmyHousing(1, INITIAL_BUILDINGS),
        currentWeather: ALL_WEATHERS.clear,
        researchLevels: {},
        currentResearchTroopId: null,
        researchEndTime: null,
        clan: INITIAL_CLAN,
        activeClanWarTargetBaseId: null,
        battleReplays: [],
        quests: INITIAL_QUESTS,
        campaignProgress: { 1: { stars: 0, completed: false, highDestruction: 0 } },
        activeCampaignLevelId: null,
        shieldEndTime: null,
        heroSkillCooldownUntil: 0,
        playerTrophies: 1420,
        currentPvPOpponent: null,
        skins: INITIAL_COSMETIC_SKINS,
        activeTownHallSkinId: 'skin_th_desert_palace',
      });
    },
  };
});
