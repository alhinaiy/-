import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ALL_TROOPS, ALL_SPELLS } from '../../data/initialData';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  FlaskConical,
  Sparkles,
  ArrowUpCircle,
  Swords,
  Shield,
  Zap,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export const ResearchLabModal: React.FC = () => {
  const {
    resources,
    researchLevels,
    currentResearchTroopId,
    researchEndTime,
    startResearch,
    finishResearchInstant,
    closeModal,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'troops' | 'spells'>('troops');
  const [selectedItem, setSelectedItem] = useState<string>('swordsman');
  const [remainingSecs, setRemainingSecs] = useState<number>(0);

  // Countdown timer for active research
  useEffect(() => {
    const updateCountdown = () => {
      if (researchEndTime) {
        const left = Math.max(0, Math.ceil((researchEndTime - Date.now()) / 1000));
        setRemainingSecs(left);
      } else {
        setRemainingSecs(0);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [researchEndTime]);

  const selectedTroop = ALL_TROOPS.find((t) => t.id === selectedItem);
  const selectedSpell = ALL_SPELLS.find((s) => s.id === selectedItem);

  const currentLevelInfo = researchLevels[selectedItem] || {
    troopId: selectedItem,
    level: 1,
    maxLevel: 10,
    upgradeCost: { elixir: 2500 },
    upgradeTimeSeconds: 120,
    bonusDamagePct: 0,
    bonusHpPct: 0,
  };

  const costElixir = currentLevelInfo.level * 2500;
  const canAfford = resources.elixir >= costElixir;
  const isCurrentlyResearching = currentResearchTroopId !== null;
  const isThisItemResearching = currentResearchTroopId === selectedItem;

  const handleStartResearch = () => {
    if (isCurrentlyResearching) return;
    const ok = startResearch(selectedItem, { elixir: costElixir }, 120);
    if (ok) {
      sounds.playUpgrade();
    } else {
      sounds.playError();
    }
  };

  const handleFinishInstant = () => {
    finishResearchInstant();
    sounds.playLevelUp();
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl" dir="rtl">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-purple-300">مختبر الأبحاث العسكرية والتعاويذ</h2>
              <p className="text-xs text-slate-400">تطوير مستويات القوات والتعاويذ ومضاعفة قوتها التدميرية</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Active Research Status Banner */}
        {isCurrentlyResearching && (
          <div className="my-2 p-2.5 bg-purple-950/50 border border-purple-500/40 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="animate-spin text-lg">⚗️</span>
              <div>
                <div className="text-xs font-bold text-purple-200">
                  جاري بحث: {ALL_TROOPS.find((t) => t.id === currentResearchTroopId)?.nameAr || ALL_SPELLS.find((s) => s.id === currentResearchTroopId)?.nameAr || currentResearchTroopId}
                </div>
                <div className="text-[10px] text-purple-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>الوقت المتبقي: {formatTime(remainingSecs)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleFinishInstant}
              className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow flex items-center gap-1 transition"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>إكمال فوري</span>
            </button>
          </div>
        )}

        {/* Tabs: Troops / Spells */}
        <div className="flex gap-2 my-2">
          <button
            onClick={() => {
              setActiveTab('troops');
              setSelectedItem('swordsman');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'troops'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            أبحاث القوات (25 فرقة)
          </button>
          <button
            onClick={() => {
              setActiveTab('spells');
              setSelectedItem('rage');
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'spells'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            أبحاث التعاويذ (5 تعاويذ)
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-2 overflow-y-auto pr-1">
          {/* List Grid */}
          <div className="md:col-span-5 grid grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
            {activeTab === 'troops'
              ? ALL_TROOPS.map((troop) => {
                  const isSelected = troop.id === selectedItem;
                  const lvl = researchLevels[troop.id]?.level || 1;
                  const isBusy = currentResearchTroopId === troop.id;
                  return (
                    <button
                      key={troop.id}
                      onClick={() => setSelectedItem(troop.id)}
                      className={`flex flex-col items-center p-2 rounded-xl border text-center relative transition ${
                        isSelected
                          ? 'border-purple-400 bg-purple-950/40 shadow-lg'
                          : 'border-slate-800 bg-slate-800/60 hover:border-slate-700'
                      }`}
                    >
                      {isBusy && (
                        <span className="absolute top-1 right-1 text-[9px] bg-purple-600 text-white px-1 rounded animate-pulse">
                          قيد البحث
                        </span>
                      )}
                      <span className="text-xl mb-1">{troop.icon}</span>
                      <div className="font-bold text-xs truncate max-w-full text-slate-200">{troop.nameAr}</div>
                      <div className="text-[10px] text-purple-400 font-semibold">مستوى {lvl}</div>
                    </button>
                  );
                })
              : ALL_SPELLS.map((spell) => {
                  const isSelected = spell.id === selectedItem;
                  const lvl = researchLevels[spell.id]?.level || 1;
                  const isBusy = currentResearchTroopId === spell.id;
                  return (
                    <button
                      key={spell.id}
                      onClick={() => setSelectedItem(spell.id)}
                      className={`flex flex-col items-center p-2 rounded-xl border text-center relative transition ${
                        isSelected
                          ? 'border-purple-400 bg-purple-950/40 shadow-lg'
                          : 'border-slate-800 bg-slate-800/60 hover:border-slate-700'
                      }`}
                    >
                      {isBusy && (
                        <span className="absolute top-1 right-1 text-[9px] bg-purple-600 text-white px-1 rounded animate-pulse">
                          قيد البحث
                        </span>
                      )}
                      <span className="text-xl mb-1">{spell.icon}</span>
                      <div className="font-bold text-xs truncate max-w-full text-slate-200">{spell.nameAr}</div>
                      <div className="text-[10px] text-purple-400 font-semibold">مستوى {lvl}</div>
                    </button>
                  );
                })}
          </div>

          {/* Research Details */}
          <div className="md:col-span-7 bg-slate-800/40 border border-slate-700/60 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl p-3 bg-slate-900 rounded-2xl border border-purple-500/30">
                  {selectedTroop ? selectedTroop.icon : selectedSpell?.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-purple-300">
                      {selectedTroop ? selectedTroop.nameAr : selectedSpell?.nameAr}
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      مستوى {currentLevelInfo.level}/{currentLevelInfo.maxLevel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedTroop ? selectedTroop.descriptionAr : selectedSpell?.descriptionAr}
                  </p>
                </div>
              </div>

              {/* Research Bonuses */}
              <div className="grid grid-cols-2 gap-2 my-4">
                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">مكافأة الضرر الحالية</div>
                  <div className="text-sm font-bold text-red-400">+{currentLevelInfo.bonusDamagePct}% ضرر إضافي</div>
                  <div className="text-[10px] text-emerald-400 mt-1">المستوى التالي: +{currentLevelInfo.bonusDamagePct + 12}%</div>
                </div>
                <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">مكافأة الصحة الحالية</div>
                  <div className="text-sm font-bold text-emerald-400">+{currentLevelInfo.bonusHpPct}% صحة إضافية</div>
                  <div className="text-[10px] text-emerald-400 mt-1">المستوى التالي: +{currentLevelInfo.bonusHpPct + 15}%</div>
                </div>
              </div>
            </div>

            {/* Upgrade Button or Timer */}
            {isThisItemResearching ? (
              <div className="w-full p-3 rounded-xl bg-purple-950/60 border border-purple-500/50 flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-bold text-purple-300">
                  <span>جاري تطوير هذا العنصر في المختبر...</span>
                  <span className="text-amber-400">{formatTime(remainingSecs)}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full transition-all duration-1000"
                    style={{ width: `${Math.max(5, ((120 - remainingSecs) / 120) * 100)}%` }}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleStartResearch}
                disabled={!canAfford || currentLevelInfo.level >= currentLevelInfo.maxLevel || isCurrentlyResearching}
                className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                  canAfford && currentLevelInfo.level < currentLevelInfo.maxLevel && !isCurrentlyResearching
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:brightness-110 active:scale-98 shadow'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span>
                  {isCurrentlyResearching
                    ? 'المختبر مشغول ببحث آخر حالياً'
                    : currentLevelInfo.level >= currentLevelInfo.maxLevel
                    ? 'وصل للحد الأقصى للتطوير'
                    : `ترقية للمستوى ${currentLevelInfo.level + 1} (${costElixir} إكسير - دقيقتان)`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
