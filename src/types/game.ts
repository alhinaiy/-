export type ResourceType = 'gold' | 'wood' | 'iron' | 'elixir' | 'gems';

export interface GameResources {
  gold: number;
  wood: number;
  iron: number;
  elixir: number;
  gems: number;
}

export type BuildingCategory = 'military' | 'economy' | 'defense' | 'special';

export type BuildingType =
  | 'townhall'
  | 'gold_mine'
  | 'wood_camp'
  | 'iron_mine'
  | 'elixir_pump'
  | 'storage'
  | 'builder_hut'
  | 'barracks'
  | 'hero_temple'
  | 'research_lab'
  | 'spell_factory'
  | 'siege_workshop'
  | 'archer_tower'
  | 'cannon'
  | 'inferno_tower'
  | 'mortar'
  | 'air_defense'
  | 'wall'
  | 'clan_castle';

export interface BuildingData {
  id: string;
  type: BuildingType;
  name: string;
  nameAr: string;
  category: BuildingCategory;
  gridX: number;
  gridZ: number;
  width: number;
  depth: number;
  level: number;
  maxLevel: number;
  hp: number;
  maxHp: number;
  upgradeCost: Partial<GameResources>;
  upgradeTimeSeconds: number;
  upgradeEndTime?: number; // timestamp
  isUpgrading?: boolean;
  // Combat stats for defenses
  attackRange?: number;
  damage?: number;
  attackSpeed?: number; // seconds per shot
  splashRadius?: number;
  canTargetAir?: boolean;
  // Production stats for economic buildings
  productionType?: ResourceType;
  productionRatePerHour?: number;
  uncollected?: number;
  maxUncollected?: number;
}

export type TroopCategory = 'vanguard' | 'loot' | 'assault' | 'specialized' | 'support';

export interface TroopTypeInfo {
  id: string;
  name: string;
  nameAr: string;
  category: TroopCategory;
  categoryAr: string;
  descriptionAr: string;
  hp: number;
  damage: number;
  speed: number;
  trainingTime: number; // seconds
  cost: { elixir?: number; iron?: number };
  housingSpace: number;
  targetPreference: 'any' | 'defenses' | 'walls' | 'resources';
  range: number; // 0 for melee, > 0 for ranged
  icon: string;
  isFlying?: boolean;
  splashRadius?: number;
  healPerSecond?: number;
  thRequired: number;
}

export interface SpellInfo {
  id: string;
  nameAr: string;
  descriptionAr: string;
  cost: { elixir: number };
  brewingTime: number; // seconds
  radius: number;
  duration: number; // seconds
  effectType: 'damage' | 'heal' | 'rage' | 'freeze' | 'jump';
  potency: number; // percentage or flat amount
  icon: string;
  thRequired: number;
}

export interface SiegeMachineInfo {
  id: string;
  nameAr: string;
  descriptionAr: string;
  cost: { wood: number; iron: number };
  buildTime: number;
  hp: number;
  damage: number;
  speed: number;
  range: number;
  wallDamageMultiplier: number;
  icon: string;
  thRequired: number;
}

export interface HeroInfo {
  id: string;
  name: string;
  nameAr: string;
  titleAr: string;
  descriptionAr: string;
  skillNameAr: string;
  skillDescAr: string;
  hp: number;
  damage: number;
  speed: number;
  skillCooldown: number;
  avatarColor: string;
  weapon: string;
  level: number;
  maxLevel: number;
  skillLevel: number;
  runeUnlocked: boolean;
  isAssigned?: boolean;
  element?: 'water' | 'ice' | 'fire' | 'earth';
  elementNameAr?: string;
}

export interface ElementalSynergy {
  nameAr: string;
  elements: [string, string];
  effectDescAr: string;
  bonusDamagePct: number;
  bonusHpPct: number;
  specialEffect: string;
}

export interface ObstacleData {
  id: string;
  nameAr: string;
  type: 'tree' | 'rock' | 'ruin' | 'ancient_shrine';
  gridX: number;
  gridZ: number;
  clearCost: Partial<GameResources>;
  gemReward: number;
  clearTimeSeconds: number;
  clearingEndTime?: number;
  isClearing?: boolean;
  icon: string;
}

export interface TroopResearchLevel {
  troopId: string;
  level: number;
  maxLevel: number;
  upgradeCost: Partial<GameResources>;
  upgradeTimeSeconds: number;
  bonusDamagePct: number;
  bonusHpPct: number;
  isResearching?: boolean;
  researchEndTime?: number;
}

export interface BossEntity {
  id: string;
  nameAr: string;
  titleAr: string;
  hp: number;
  maxHp: number;
  damage: number;
  attackSpeed: number;
  range: number;
  specialMoveAr: string;
  modelScale: number;
  color: number;
  isFlying?: boolean;
}

export interface PlaceInfo {
  id: string;
  nameAr: string;
  category: 'village' | 'battlefield' | 'special';
  categoryAr: string;
  descAr: string;
  tacticalAdvantageAr: string;
  recommendedPower: number;
  lootReward: Partial<GameResources>;
  icon: string;
  boss?: BossEntity;
  unlockedAtTh: number;
  isRestrictedHeroes?: boolean;
}

export interface ClanMember {
  id: string;
  name: string;
  role: 'قائد' | 'نائب قائد' | 'محارب' | 'عضو';
  trophies: number;
  donations: number;
  level: number;
  attacksUsed: number;
}

export interface ClanChatMessage {
  id: string;
  sender: string;
  role: string;
  message: string;
  time: string;
  isDonationRequest?: boolean;
  troopRequested?: string;
  donatedCount?: number;
  maxDonations?: number;
}

export interface ClanWarEnemyBase {
  id: string;
  name: string;
  thLevel: number;
  starsEarned: number;
  destruction: number;
  attackerName?: string;
  loot: Partial<GameResources>;
}

export interface ClanWarState {
  isActive: boolean;
  phase: 'preparation' | 'battle' | 'ended';
  enemyClanName: string;
  enemyClanTag: string;
  ourStars: number;
  enemyStars: number;
  attacksRemaining: number;
  maxAttacks: number;
  hoursRemaining: number;
  totalWarHours?: number; // 48 hours system
  preparationHours?: number; // 24 hours prep
  battleHours?: number; // 24 hours battle
  enemyBases: ClanWarEnemyBase[];
}

export interface ClanInfo {
  name: string;
  tag: string;
  badgeColor: string;
  badgeIcon?: string;
  level: number;
  trophies: number;
  warWinStreak: number;
  treasury: Partial<GameResources>;
  membersCount: number;
  maxMembers: number;
  description: string;
  clanType?: 'open' | 'invite_only' | 'closed';
  minTrophies?: number;
  castleTroops?: Record<string, number>;
  maxCastleCapacity?: number;
  members: ClanMember[];
  chat: ClanChatMessage[];
  war: ClanWarState;
}

export interface CosmeticSkin {
  id: string;
  nameAr: string;
  descriptionAr: string;
  category: 'townhall' | 'hero';
  targetHeroId?: string;
  costGems: number;
  icon: string;
  previewColor: string;
  accentColor: string;
  unlocked: boolean;
  active: boolean;
}

export interface MatchmakingTarget {
  id: string;
  playerName: string;
  clanName: string;
  clanTag: string;
  clanBadge: string;
  thLevel: number;
  trophies: number;
  availableLoot: GameResources;
  trophiesWin: number;
  trophiesLoss: number;
  villageNameAr: string;
  placeInfo: PlaceInfo;
}

export interface BattleDeploymentTroop {
  troopId: string;
  count: number;
  deployed: number;
}

export interface BattleDeploymentSpell {
  spellId: string;
  count: number;
  deployed: number;
}

export interface BattleReplayEvent {
  timestamp: number;
  type: 'deploy_troop' | 'deploy_spell' | 'deploy_siege' | 'hero_skill';
  entityId: string;
  x: number;
  z: number;
}

export interface BattleReplay {
  id: string;
  targetPlaceName: string;
  date: string;
  stars: number;
  destruction: number;
  lootGained: Partial<GameResources>;
  events: BattleReplayEvent[];
  durationSeconds: number;
}

export interface ActiveProjectile {
  id: string;
  startX: number;
  startY: number;
  startZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  progress: number; // 0 to 1
  arcHeight: number;
  color: number;
  damage: number;
  splashRadius?: number;
  type: 'arrow' | 'cannonball' | 'mortar' | 'lightning' | 'dragon_fire';
}

export interface ActiveSpellEffect {
  id: string;
  spellId: string;
  effectType: 'damage' | 'heal' | 'rage' | 'freeze' | 'jump';
  x: number;
  z: number;
  radius: number;
  duration: number;
  timeRemaining: number;
  potency: number;
}

export interface GameQuest {
  id: string;
  titleAr: string;
  descAr: string;
  progress: number;
  target: number;
  reward: Partial<GameResources>;
  claimed: boolean;
  icon: string;
}

export type WeatherType = 'clear' | 'rain' | 'fog' | 'sandstorm' | 'snow';

export interface WeatherInfo {
  type: WeatherType;
  nameAr: string;
  descriptionAr: string;
  tacticalEffectAr: string;
  troopSpeedMultiplier: number;
  defenseRangeMultiplier: number;
  icon: string;
}

export interface HeroPet {
  id: string;
  nameAr: string;
  titleAr: string;
  type: 'hound' | 'dragonling' | 'falcon';
  level: number;
  maxLevel: number;
  hp: number;
  damage: number;
  speed: number;
  abilityNameAr: string;
  abilityDescAr: string;
  unlocked: boolean;
  icon: string;
}

export interface HeroSkillBranch {
  heroId: string;
  offenseLevel: number;
  defenseLevel: number;
  utilityLevel: number;
}

