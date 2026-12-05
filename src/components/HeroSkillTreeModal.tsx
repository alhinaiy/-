import React, { useState } from 'react';
import { X, Sparkles, Shield, Zap, ArrowUpCircle, Award, Star } from 'lucide-react';
import { GameResources, HeroInfo } from '../types/game';
import { HEROES } from '../data/initialData';
import { sounds } from '../audio/soundEffects';

interface HeroSkillTreeModalProps {
  resources: GameResources;
  heroes: HeroInfo[];
  selectedHeroId: string;
  onSelectHero: (hero: HeroInfo) => void;
  onUpgradeHeroLevel: (heroId: string) => void;
  onUnlockHeroRune: (heroId: string) => void;
  onClose: () => void;
}

export const HeroSkillTreeModal: React.FC<HeroSkillTreeModalProps> = ({
  resources,
  heroes,
  selectedHeroId,
  onSelectHero,
  onUpgradeHeroLevel,
  onUnlockHeroRune,
  onClose,
}) => {
  const currentHero = heroes.find((h) => h.id === selectedHeroId) || heroes[0];
  const [activeHero, setActiveHero] = useState<HeroInfo>(currentHero);

  const heroLevel = activeHero.level || 1;
  const runeUnlocked = activeHero.runeUnlocked || false;
  const upgradeCostGold = heroLevel * 800;
  const upgradeCostElixir = heroLevel * 600;
  const runeCostGems = 25;

  const canAffordUpgrade = resources.gold >= upgradeCostGold && resources.elixir >= upgradeCostElixir;
  const canAffordRune = resources.gems >= runeCostGems;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85" dir="rtl">
      <div className="w-full max-w-4xl game-panel rounded-3xl p-5 flex flex-col gap-4 max-h-[92vh] overflow-hidden border-amber-500/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-200">شجرة مهارات وترقيات الأبطال العشرة</h2>
              <p className="text-xs text-slate-400">
                طوّر مستويات أبطالك العشرة الخالدين، فعّل الرونات الأسطورية، وزد قوة مهاراتهم الخاصة
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* 2-Column: Hero list and Skill Tree Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden flex-1">
          {/* Hero Roster */}
          <div className="md:col-span-5 overflow-y-auto space-y-2 pr-1 max-h-[50vh]">
            {heroes.map((hero) => {
              const isSelected = activeHero.id === hero.id;
              const isEquipped = selectedHeroId === hero.id;
              const lvl = hero.level || 1;

              return (
                <div
                  key={hero.id}
                  onClick={() => {
                    sounds.playHeroSkill('general');
                    setActiveHero(hero);
                  }}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 shadow-md'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow"
                      style={{ backgroundColor: hero.avatarColor }}
                    >
                      👑
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-100">{hero.nameAr}</h4>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 font-bold">
                          المستوى {lvl}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-300/80">{hero.titleAr}</p>
                    </div>
                  </div>

                  {isEquipped && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/40">
                      يقود الجيش
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Skill Tree & Upgrade Panel */}
          <div className="md:col-span-7 game-panel p-4 rounded-2xl border-amber-500/40 flex flex-col justify-between gap-4 bg-gradient-to-b from-slate-900 to-[#0B0E14] overflow-y-auto">
            <div className="space-y-3">
              {/* Header Profile */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
                    style={{ backgroundColor: activeHero.avatarColor }}
                  >
                    👑
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-amber-200">{activeHero.nameAr}</h3>
                    <p className="text-xs text-amber-400">{activeHero.titleAr}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sounds.playHeroSkill('general');
                    onSelectHero(activeHero);
                  }}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedHeroId === activeHero.id
                      ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50'
                      : 'btn-gold text-slate-950'
                  }`}
                >
                  {selectedHeroId === activeHero.id ? 'قائد الجيش الحالي' : 'تعيين كقائد رئيسي'}
                </button>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <div className="text-[10px] text-slate-400">الصحة الكلية</div>
                  <div className="text-sm font-bold text-emerald-400">
                    {Math.round(activeHero.hp * (1 + (heroLevel - 1) * 0.15))}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <div className="text-[10px] text-slate-400">الضرر / ثانية</div>
                  <div className="text-sm font-bold text-amber-400">
                    {Math.round(activeHero.damage * (1 + (heroLevel - 1) * 0.15))}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <div className="text-[10px] text-slate-400">شحن القدرة</div>
                  <div className="text-sm font-bold text-sky-400">
                    {Math.max(10, activeHero.skillCooldown - Math.floor((heroLevel - 1) * 0.8))}ث
                  </div>
                </div>
              </div>

              {/* Skill Details */}
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <Zap size={14} />
                  <span>القدرة الخارقة: {activeHero.skillNameAr}</span>
                </div>
                <p className="text-[11px] text-amber-100/90 leading-relaxed">{activeHero.skillDescAr}</p>
              </div>

              {/* Rune Power Tier */}
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/40 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
                    <Star size={14} className="fill-purple-400" />
                    <span>الرونة الأسطورية: {runeUnlocked ? 'مفعلة' : 'غير مفعلة'}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    تمنح درعاً صامداً وتزيد نطاق تأثير القدرة الخارقة بنسبة 25%
                  </p>
                </div>

                {!runeUnlocked ? (
                  <button
                    onClick={() => {
                      if (!canAffordRune) return;
                      sounds.playVictory();
                      onUnlockHeroRune(activeHero.id);
                    }}
                    disabled={!canAffordRune}
                    className="py-1.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs whitespace-nowrap disabled:opacity-40 cursor-pointer"
                  >
                    تفعيل ({runeCostGems} 💎)
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-400 px-2 py-1 rounded bg-emerald-950/60 border border-emerald-500/40">
                    مكتملة ✨
                  </span>
                )}
              </div>
            </div>

            {/* Level Up Button */}
            <div className="border-t border-slate-800 pt-3 flex items-center justify-between gap-3">
              <div className="text-xs font-mono">
                <span className="text-slate-400">تكلفة الترقية: </span>
                <span className="text-amber-300 font-bold">{upgradeCostGold} 🪙 </span>
                <span className="text-purple-300 font-bold">{upgradeCostElixir} 🧪</span>
              </div>

              <button
                onClick={() => {
                  if (heroLevel >= 10 || !canAffordUpgrade) return;
                  sounds.playCollect();
                  onUpgradeHeroLevel(activeHero.id);
                }}
                disabled={heroLevel >= 10 || !canAffordUpgrade}
                className="py-2.5 px-5 rounded-xl btn-gold text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all disabled:opacity-30 cursor-pointer shadow-md"
              >
                <ArrowUpCircle size={16} />
                <span>{heroLevel >= 10 ? 'أقصى مستوى (10)' : `ترقية للمستوى ${heroLevel + 1}`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
