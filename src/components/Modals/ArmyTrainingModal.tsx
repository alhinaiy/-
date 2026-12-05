import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ALL_TROOPS, ALL_SPELLS, ALL_SIEGE_MACHINES } from '../../data/initialData';
import { sounds } from '../../audio/soundEffects';
import { TroopCategory } from '../../types/game';
import {
  X,
  Swords,
  Plus,
  Minus,
  Trash2,
  FlaskConical,
  Hammer,
  Trees,
} from 'lucide-react';

export const ArmyTrainingModal: React.FC = () => {
  const {
    resources,
    armyCamp,
    trainedTroops,
    trainedSpells,
    trainedSiege,
    armyHousingUsed,
    maxArmyHousing,
    townHallLevel,
    trainTroop,
    trainTroops,
    dismissTroop,
    clearArmyCamp,
    trainSpell,
    dismissSpell,
    trainSiege,
    dismissSiege,
    closeModal,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'troops' | 'spells' | 'siege'>('troops');
  const [selectedCategory, setSelectedCategory] = useState<TroopCategory | 'all'>('all');

  const mergedTroops = { ...armyCamp, ...trainedTroops };

  const filteredTroops =
    selectedCategory === 'all'
      ? ALL_TROOPS
      : ALL_TROOPS.filter((t) => t.category === selectedCategory);

  const trainedEntries = ALL_TROOPS.filter((t) => (mergedTroops[t.id] || 0) > 0);
  const totalSpellsCount = ALL_SPELLS.reduce((sum, s) => sum + (trainedSpells[s.id] || 0), 0);
  const totalSiegeCount = ALL_SIEGE_MACHINES.reduce((sum, s) => sum + (trainedSiege[s.id] || 0), 0);
  const housingPct = maxArmyHousing > 0 ? Math.min(100, (armyHousingUsed / maxArmyHousing) * 100) : 0;

  const handleTrainTroop = (troop: (typeof ALL_TROOPS)[0]) => {
    const ok = trainTroop(troop.id, troop.cost, troop.housingSpace);
    if (ok) {
      sounds.playPlace();
    } else {
      sounds.playError();
    }
  };

  const handleTrainBatch = (troop: (typeof ALL_TROOPS)[0], amount: number) => {
    const ok = trainTroops(troop.id, amount);
    if (ok) {
      sounds.playUpgrade();
    } else {
      sounds.playError();
    }
  };

  const handleDismissTroop = (troopId: string) => {
    const ok = dismissTroop(troopId);
    if (ok) {
      sounds.playClick();
    } else {
      sounds.playError();
    }
  };

  const handleTrainSpell = (spell: (typeof ALL_SPELLS)[0]) => {
    const ok = trainSpell(spell.id, spell.cost);
    if (ok) {
      sounds.playCollect();
    } else {
      sounds.playError();
    }
  };

  const handleDismissSpell = (spellId: string) => {
    const ok = dismissSpell(spellId);
    if (ok) {
      sounds.playClick();
    } else {
      sounds.playError();
    }
  };

  const handleTrainSiege = (siege: (typeof ALL_SIEGE_MACHINES)[0]) => {
    const ok = trainSiege(siege.id, siege.cost);
    if (ok) {
      sounds.playUpgrade();
    } else {
      sounds.playError();
    }
  };

  const handleDismissSiege = (siegeId: string) => {
    const ok = dismissSiege(siegeId);
    if (ok) {
      sounds.playClick();
    } else {
      sounds.playError();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl"
      dir="rtl"
    >
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 shrink-0 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-red-500 to-amber-600 text-white shadow">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-amber-300">
                معسكر تدريب الجيش وآلات الحصار
              </h2>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5 flex-wrap">
                <span>
                  السعة:{' '}
                  <span
                    className={`font-bold ${
                      armyHousingUsed >= maxArmyHousing ? 'text-red-400' : 'text-amber-400'
                    }`}
                  >
                    {armyHousingUsed}
                  </span>{' '}
                  / {maxArmyHousing}
                </span>
                <span className="flex items-center gap-1 text-purple-300">
                  <FlaskConical className="w-3.5 h-3.5" />
                  {resources.elixir.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-amber-400">
                  <Trees className="w-3.5 h-3.5" />
                  {resources.wood.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-slate-300">
                  <Hammer className="w-3.5 h-3.5" />
                  {resources.iron.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Army Camp Capacity Bar + Current Army Summary */}
        <div className="my-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 shrink-0">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold text-slate-300">
              الجيش الجاهز في المعسكر ({trainedEntries.length} فصائل)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-400 font-mono">
                {Math.round(housingPct)}% ممتلئ
              </span>
              {armyHousingUsed > 0 && (
                <button
                  onClick={() => {
                    sounds.playClick();
                    clearArmyCamp();
                  }}
                  className="px-2 py-0.5 rounded-md bg-red-950/60 hover:bg-red-900/70 border border-red-500/40 text-red-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                  title="تسريح كل القوات واسترجاع الموارد"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>تفريغ المعسكر</span>
                </button>
              )}
            </div>
          </div>

          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800 mb-2">
            <div
              className={`h-full transition-all duration-300 ${
                housingPct >= 100
                  ? 'bg-gradient-to-r from-red-600 to-rose-500'
                  : 'bg-gradient-to-r from-amber-500 to-emerald-500'
              }`}
              style={{ width: `${housingPct}%` }}
            />
          </div>

          {trainedEntries.length > 0 ? (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
              {trainedEntries.map((t) => (
                <div
                  key={t.id}
                  className="shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700/70 text-[11px]"
                >
                  <span>{t.icon}</span>
                  <span className="font-bold text-amber-300">×{mergedTroops[t.id]}</span>
                  <button
                    onClick={() => handleDismissTroop(t.id)}
                    className="mr-0.5 text-slate-400 hover:text-red-400 transition cursor-pointer"
                    title={`تسريح ${t.nameAr} واسترجاع الموارد`}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-slate-500 text-center py-0.5">
              المعسكر فارغ حالياً — درّب قواتك من القائمة أدناه قبل الهجوم.
            </p>
          )}
        </div>

        {/* Primary Tabs */}
        <div className="flex gap-2 mb-2.5 shrink-0">
          <button
            onClick={() => setActiveTab('troops')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'troops'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            القوات ({ALL_TROOPS.length} فرقة)
          </button>
          <button
            onClick={() => setActiveTab('spells')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'spells'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            مصنع التعاويذ ({ALL_SPELLS.length} • جاهز {totalSpellsCount})
          </button>
          <button
            onClick={() => setActiveTab('siege')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'siege'
                ? 'bg-amber-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            آلات الحصار ({ALL_SIEGE_MACHINES.length} • جاهز {totalSiegeCount})
          </button>
        </div>

        {/* Secondary Category Filters for Troops */}
        {activeTab === 'troops' && (
          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none shrink-0">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'vanguard', label: 'طليعة' },
              { id: 'loot', label: 'نهب' },
              { id: 'assault', label: 'اقتحام' },
              { id: 'specialized', label: 'متخصصة' },
              { id: 'support', label: 'دعم' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as TroopCategory | 'all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'bg-slate-800/70 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Items Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pb-2">
            {activeTab === 'troops' &&
              filteredTroops.map((troop) => {
                const currentCount = mergedTroops[troop.id] || 0;
                const elixirCost = troop.cost.elixir || 0;
                const ironCost = troop.cost.iron || 0;
                const canAfford1 =
                  resources.elixir >= elixirCost && resources.iron >= ironCost;
                const hasSpace1 = armyHousingUsed + troop.housingSpace <= maxArmyHousing;
                const canTrain5 =
                  resources.elixir >= elixirCost * 5 &&
                  resources.iron >= ironCost * 5 &&
                  armyHousingUsed + troop.housingSpace * 5 <= maxArmyHousing;
                const disabledReason = !hasSpace1
                  ? 'المعسكر ممتلئ'
                  : resources.elixir < elixirCost
                  ? 'نقص إكسير'
                  : resources.iron < ironCost
                  ? 'نقص حديد'
                  : null;

                return (
                  <div
                    key={troop.id}
                    className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-3 flex flex-col justify-between hover:border-slate-600 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl p-1.5 bg-slate-900 rounded-lg border border-slate-700/50">
                            {troop.icon}
                          </span>
                          <div>
                            <div className="font-bold text-xs text-amber-300">{troop.nameAr}</div>
                            <div className="text-[10px] text-slate-400">
                              {troop.categoryAr} • {troop.housingSpace} مساحة
                              {troop.thRequired > townHallLevel && (
                                <span className="text-sky-400 mr-1">(موصى TH{troop.thRequired})</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-xs font-extrabold bg-slate-900 border border-slate-700 text-amber-400">
                          ×{currentCount}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 line-clamp-2 mb-2 leading-relaxed">
                        {troop.descriptionAr}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-slate-700/40">
                      <div className="text-[10px] font-bold text-purple-400 flex flex-col leading-tight">
                        <span>{elixirCost} إكسير</span>
                        {ironCost > 0 && <span className="text-slate-300">{ironCost} حديد</span>}
                      </div>

                      <div className="flex items-center gap-1">
                        {currentCount > 0 && (
                          <button
                            onClick={() => handleDismissTroop(troop.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/70 border border-slate-700 text-slate-300 hover:text-red-300 transition cursor-pointer"
                            title="تسريح جندي واسترجاع تكلفته"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleTrainBatch(troop, 5)}
                          disabled={!canTrain5}
                          className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition ${
                            canTrain5
                              ? 'bg-slate-700 hover:bg-slate-600 text-amber-300 cursor-pointer'
                              : 'bg-slate-800/70 text-slate-600 cursor-not-allowed'
                          }`}
                          title="تدريب 5 وحدات دفعة واحدة"
                        >
                          +5
                        </button>
                        <button
                          onClick={() => handleTrainTroop(troop)}
                          disabled={!canAfford1 || !hasSpace1}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
                            canAfford1 && hasSpace1
                              ? 'bg-gradient-to-r from-red-600 to-amber-600 hover:brightness-110 active:scale-95 text-white shadow cursor-pointer'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                          title={disabledReason || 'تدريب وحدة واحدة'}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{disabledReason || 'تدريب'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

            {activeTab === 'spells' &&
              ALL_SPELLS.map((spell) => {
                const currentCount = trainedSpells[spell.id] || 0;
                const canAfford = resources.elixir >= spell.cost.elixir;

                return (
                  <div
                    key={spell.id}
                    className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-3 flex flex-col justify-between hover:border-slate-600 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl p-1.5 bg-slate-900 rounded-lg border border-slate-700/50">
                            {spell.icon}
                          </span>
                          <div>
                            <div className="font-bold text-xs text-purple-300">{spell.nameAr}</div>
                            <div className="text-[10px] text-slate-400">
                              مدة التأثير: {spell.duration} ثانية
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-xs font-extrabold bg-slate-900 border border-slate-700 text-purple-400">
                          ×{currentCount}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 line-clamp-2 mb-2 leading-relaxed">
                        {spell.descriptionAr}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/40">
                      <div className="text-[10px] font-bold text-purple-400">
                        {spell.cost.elixir} إكسير
                      </div>
                      <div className="flex items-center gap-1">
                        {currentCount > 0 && (
                          <button
                            onClick={() => handleDismissSpell(spell.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/70 border border-slate-700 text-slate-300 hover:text-red-300 transition cursor-pointer"
                            title="إلغاء تعويذة واسترجاع الإكسير"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleTrainSpell(spell)}
                          disabled={!canAfford}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
                            canAfford
                              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 active:scale-95 text-white shadow cursor-pointer'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{canAfford ? 'صنع' : 'نقص إكسير'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

            {activeTab === 'siege' &&
              ALL_SIEGE_MACHINES.map((siege) => {
                const currentCount = trainedSiege[siege.id] || 0;
                const canAfford =
                  resources.wood >= siege.cost.wood && resources.iron >= siege.cost.iron;
                const missingText =
                  resources.wood < siege.cost.wood
                    ? 'نقص خشب'
                    : resources.iron < siege.cost.iron
                    ? 'نقص حديد'
                    : null;

                return (
                  <div
                    key={siege.id}
                    className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-3 flex flex-col justify-between hover:border-slate-600 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl p-1.5 bg-slate-900 rounded-lg border border-slate-700/50">
                            {siege.icon}
                          </span>
                          <div>
                            <div className="font-bold text-xs text-amber-300">{siege.nameAr}</div>
                            <div className="text-[10px] text-slate-400">
                              ضرر جدران مضاعف {siege.wallDamageMultiplier}×
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-xs font-extrabold bg-slate-900 border border-slate-700 text-amber-400">
                          ×{currentCount}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 line-clamp-2 mb-2 leading-relaxed">
                        {siege.descriptionAr}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/40">
                      <div className="text-[10px] font-bold text-amber-400">
                        {siege.cost.wood} خشب + {siege.cost.iron} حديد
                      </div>
                      <div className="flex items-center gap-1">
                        {currentCount > 0 && (
                          <button
                            onClick={() => handleDismissSiege(siege.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/70 border border-slate-700 text-slate-300 hover:text-red-300 transition cursor-pointer"
                            title="تفكيك آلة الحصار واسترجاع الموارد"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleTrainSiege(siege)}
                          disabled={!canAfford}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
                            canAfford
                              ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 active:scale-95 text-white shadow cursor-pointer'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{missingText || 'بناء'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};
