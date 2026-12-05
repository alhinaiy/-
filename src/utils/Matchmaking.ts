/**
 * Smart PvP Matchmaking Engine for Brigade Wars (حرب الكتائب)
 * Finds opponents with matching Town Hall levels (±1 TH level),
 * realistic Arabic player names, clans, trophies, and harvestable loot.
 */

import { MatchmakingTarget, PlaceInfo, GameResources } from '../types/game';

const ARABIC_WARRIOR_NAMES = [
  'صقر_قريش',
  'أمير_الصحراء',
  'سيف_العدالة',
  'فارس_الرمال',
  'أسد_الفرات',
  'قائد_الكتيبة',
  'درع_المجد',
  'نسر_اليمامة',
  'شهاب_النصر',
  'حامي_العرين',
  'بركان_الغضب',
  'سيف_البتار',
  'فارس_الظلام',
  'صياد_التنانين',
  'أمير_الشرق',
  'سلطان_الحرب',
  'ذئب_الجبال',
  'رعد_الصحراء',
  'فاتح_القلاع',
  'مرعب_الجيوش',
  'عاصفة_النار',
  'فارس_الفرسان',
  'سهم_الليل',
  'شاهين_البراري',
  'صنديد_العرب',
];

const ARABIC_CLAN_NAMES = [
  'كتائب_المجد',
  'أسياد_الصحراء',
  'صقور_العرب',
  'فرسان_الرمال',
  'درع_الجزيرة',
  'نسور_الشرق',
  'أبطال_اليرموك',
  'حماة_الوطن',
  'جيش_الفتح',
  'قبيلة_الأسود',
  'فرسان_النور',
  'كتيبة_العواصف',
];

const CLAN_BADGES = ['🛡️', '⚔️', '🦅', '🦁', '👑', '🐉', '🏰', '⚡'];

export function generateMatchmakingOpponent(
  playerThLevel: number,
  playerTrophies: number = 1000
): MatchmakingTarget {
  // Strict TH matching: playerThLevel ± 1 (bounded 1 to 15)
  const offsetCandidates = [-1, 0, 0, 0, 1];
  const offset = offsetCandidates[Math.floor(Math.random() * offsetCandidates.length)];
  const targetThLevel = Math.max(1, Math.min(15, playerThLevel + offset));

  const playerName = ARABIC_WARRIOR_NAMES[Math.floor(Math.random() * ARABIC_WARRIOR_NAMES.length)];
  const clanName = ARABIC_CLAN_NAMES[Math.floor(Math.random() * ARABIC_CLAN_NAMES.length)];
  const clanBadge = CLAN_BADGES[Math.floor(Math.random() * CLAN_BADGES.length)];
  const clanTag = `#${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  // Trophies matching within reasonable margin
  const trophyDelta = Math.floor(Math.random() * 80) - 40;
  const targetTrophies = Math.max(200, playerTrophies + trophyDelta);

  // Scaled realistic loot based on Town Hall Level
  const baseLoot = targetThLevel * 35000 + Math.floor(Math.random() * 25000);
  const availableLoot: GameResources = {
    gold: baseLoot,
    wood: Math.floor(baseLoot * 0.7),
    iron: Math.floor(baseLoot * 0.5),
    elixir: Math.floor(baseLoot * 0.9),
    gems: Math.floor(Math.random() * 4) + 1,
  };

  const trophiesWin = Math.max(18, Math.min(35, 30 + Math.floor((targetTrophies - playerTrophies) / 20)));
  const trophiesLoss = Math.max(12, Math.min(25, 20 - Math.floor((targetTrophies - playerTrophies) / 30)));

  const opponentPlaceInfo: PlaceInfo = {
    id: `pvp_base_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    nameAr: `قرية ${playerName}`,
    category: 'battlefield',
    categoryAr: 'معركة لاعبين PvP',
    descAr: `قاعدة دفاعية للخصم ${playerName} من تحالف ${clanName}، قاعة قيادة مستوى ${targetThLevel}.`,
    tacticalAdvantageAr: `غنائم وفيرة: +${availableLoot.gold.toLocaleString()} ذهب و +${availableLoot.elixir.toLocaleString()} إكسير!`,
    recommendedPower: targetThLevel * 850,
    lootReward: availableLoot,
    icon: '⚔️',
    unlockedAtTh: 1,
  };

  return {
    id: `opp_${Date.now()}`,
    playerName,
    clanName,
    clanTag,
    clanBadge,
    thLevel: targetThLevel,
    trophies: targetTrophies,
    availableLoot,
    trophiesWin,
    trophiesLoss,
    villageNameAr: `قرية ${playerName}`,
    placeInfo: opponentPlaceInfo,
  };
}
