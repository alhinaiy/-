import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { HeroInfo } from '../../types/game';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Crown,
  Zap,
  Shield,
  Swords,
  Sparkles,
  Check,
  Flame,
  Star,
  ChevronRight,
  Gem,
} from 'lucide-react';

export const HeroesModal: React.FC = () => {
  const {
    heroes,
    activeHeroId,
    resources,
    setActiveHero,
    upgradeHero,
    unlockHeroRune,
    closeModal,
  } = useGameStore();

  const [selectedHeroId, setSelectedHeroId] = useState<string>(activeHeroId);
  const selectedHero = heroes.find((h) => h.id === selectedHeroId) || heroes[0];

  const handleSelect = (hero: HeroInfo) => {
    sounds.playClick();
    setSelectedHeroId(hero.id);
  };

  const handleAssignActive = () => {
    sounds.playHorn();
    setActiveHero(selectedHero.id);
  };

  const handleUpgrade = () => {
    const ok = upgradeHero(selectedHero.id);
    if (ok) {
      sounds.playUpgrade();
    } else {
      sounds.playError();
    }
  };

  const handleUnlockRune = () => {
    const ok = unlockHeroRune(selectedHero.id);
    if (ok) {
      sounds.playFanfare();
    } else {
      sounds.playError();
    }
  };

  const upgradeCostElixir = selectedHero.level * 3500;
  const upgradeCostIron = selectedHero.level * 1500;
  const canAffordUpgrade =
    resources.elixir >= upgradeCostElixir && resources.iron >= upgradeCostIron;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl" dir="rtl">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-amber-300">قاعة الأبطال المخلدين (10 قادة ذكور)</h2>
              <p className="text-xs text-slate-400">أعظم قادة الحرب العرب ذوي المهارات الخارقة والخلود في المعارك</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-4 overflow-y-auto pr-1">
          {/* Left / Top Hero Cards Grid (10 Heroes) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-2">
            {heroes.map((hero) => {
              const isSelected = hero.id === selectedHeroId;
              const isActive = hero.id === activeHeroId;

              return (
                <button
                  key={hero.id}
                  onClick={() => handleSelect(hero)}
                  className={`flex flex-col items-center p-2.5 rounded-xl border text-center transition relative ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/40 shadow-lg shadow-amber-500/10'
                      : 'border-slate-800 bg-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  {isActive && (
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[8px] font-bold bg-blue-500 text-white">
                      المعين
                    </span>
                  )}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white mb-1.5 shadow"
                    style={{ backgroundColor: hero.avatarColor }}
                  >
                    👑
                  </div>
                  <div className="font-bold text-xs truncate max-w-full text-slate-200">{hero.nameAr}</div>
                  <div className="text-[10px] text-amber-400 font-semibold">مستوى {hero.level}</div>
                </button>
              );
            })}
          </div>

          {/* Right / Selected Hero Detailed Sheet */}
          <div className="md:col-span-7 bg-slate-800/40 border border-slate-700/60 rounded-xl p-4 flex flex-col justify-between">
            <div>
              {/* Hero Banner */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xl border border-white/20"
                    style={{ backgroundColor: selectedHero.avatarColor }}
                  >
                    👑
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-amber-300">{selectedHero.nameAr}</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        مستوى {selectedHero.level}/{selectedHero.maxLevel}
                      </span>
                    </div>
                    <div className="text-xs text-blue-400 font-semibold">{selectedHero.titleAr}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{selectedHero.weapon}</div>
                  </div>
                </div>

                {selectedHero.id !== activeHeroId ? (
                  <button
                    onClick={handleAssignActive}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow"
                  >
                    تعيين للمعركة
                  </button>
                ) : (
                  <div className="flex items-center gap-1 text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    <Check className="w-3.5 h-3.5" />
                    <span>جاهز للقتال</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/40 mb-3 leading-relaxed">
                {selectedHero.descriptionAr}
              </p>

              {/* Special Skill */}
              <div className="bg-gradient-to-r from-amber-950/40 to-slate-900/40 border border-amber-500/30 rounded-xl p-3 mb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 mb-1">
                  <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>القدرة الخارقة: {selectedHero.skillNameAr}</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{selectedHero.skillDescAr}</p>
              </div>

              {/* Combat Stats */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-700/40 text-center">
                  <div className="text-[10px] text-slate-400">نقاط الصحة</div>
                  <div className="text-xs font-bold text-emerald-400">{selectedHero.hp} HP</div>
                </div>
                <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-700/40 text-center">
                  <div className="text-[10px] text-slate-400">قوة الضرر</div>
                  <div className="text-xs font-bold text-red-400">{selectedHero.damage} DPS</div>
                </div>
                <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-700/40 text-center">
                  <div className="text-[10px] text-slate-400">سرعة التحرك</div>
                  <div className="text-xs font-bold text-blue-400">{selectedHero.speed}</div>
                </div>
              </div>

              {/* Ancient Rune Status */}
              <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/40 mb-3">
                <div>
                  <div className="text-xs font-bold text-slate-200">الرون الأسطوري القديم</div>
                  <div className="text-[10px] text-slate-400">+30% ضرر وصحة إضافية للبطل</div>
                </div>
                {selectedHero.runeUnlocked ? (
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    مفعل
                  </span>
                ) : (
                  <button
                    onClick={handleUnlockRune}
                    disabled={resources.gems < 200}
                    className="flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-bold transition shadow"
                  >
                    <Gem className="w-3.5 h-3.5 text-emerald-300" />
                    <span>فتح (200💎)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Upgrade Footer Action */}
            <button
              onClick={handleUpgrade}
              disabled={!canAffordUpgrade || selectedHero.level >= selectedHero.maxLevel}
              className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                canAffordUpgrade && selectedHero.level < selectedHero.maxLevel
                  ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 hover:brightness-110 active:scale-98 shadow'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>
                ترقية للمستوى {selectedHero.level + 1} ({upgradeCostElixir} إكسير + {upgradeCostIron} حديد)
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
