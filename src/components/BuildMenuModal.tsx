import React, { useState } from 'react';
import { X, Shield, Coins, Swords, Hammer } from 'lucide-react';
import { BuildingType, GameResources } from '../types/game';
import { BUILDING_TEMPLATES } from '../data/initialData';
import { sounds } from '../audio/soundEffects';

interface BuildMenuModalProps {
  resources: GameResources;
  currentBuilderHutsCount: number;
  onSelectBuildingToPlace: (type: BuildingType) => void;
  onClose: () => void;
}

type TabKey = 'defense' | 'economy' | 'military';

export const BuildMenuModal: React.FC<BuildMenuModalProps> = ({
  resources,
  currentBuilderHutsCount,
  onSelectBuildingToPlace,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('defense');

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'defense', label: 'الدفاعات والأسوار', icon: <Shield size={16} /> },
    { key: 'economy', label: 'الموارد والأبنية', icon: <Coins size={16} /> },
    { key: 'military', label: 'الجيش والأبطال', icon: <Swords size={16} /> },
  ];

  const buildingsByTab: Record<TabKey, BuildingType[]> = {
    defense: ['archer_tower', 'cannon', 'inferno_tower', 'wall'],
    economy: ['gold_mine', 'wood_camp', 'iron_mine', 'elixir_pump', 'storage', 'builder_hut'],
    military: ['barracks', 'hero_temple', 'research_lab', 'clan_castle'],
  };

  const checkCanAfford = (costs: Partial<GameResources>) => {
    if (costs.gold && resources.gold < costs.gold) return false;
    if (costs.elixir && resources.elixir < costs.elixir) return false;
    if (costs.wood && resources.wood < costs.wood) return false;
    if (costs.iron && resources.iron < costs.iron) return false;
    if (costs.gems && resources.gems < costs.gems) return false;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75" dir="rtl">
      <div className="w-full max-w-2xl game-panel rounded-3xl p-5 flex flex-col gap-4 max-h-[90vh] overflow-hidden border-amber-500/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Hammer size={22} />
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-200">سوق البناء والتشييد</h2>
              <p className="text-xs text-slate-400">اختر مبنى جديداً لوضعه على شبكة قريتك الإيزومترية</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab selection */}
        <div className="flex items-center gap-2 p-1 bg-slate-900/80 rounded-2xl border border-slate-800">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                sounds.playPlace();
                setActiveTab(tab.key);
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === tab.key
                  ? 'btn-gold text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Grid of Buildings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-1 max-h-[50vh]">
          {buildingsByTab[activeTab].map((type) => {
            const template = BUILDING_TEMPLATES[type] || {};
            const upgradeCost = template.upgradeCost || {};
            const canAfford = checkCanAfford(upgradeCost);
            const isBuilderHut = type === 'builder_hut';
            const maxHutsReached = isBuilderHut && currentBuilderHutsCount >= 10;

            return (
              <div
                key={type}
                className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-amber-100">{template.nameAr || type}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      الصحة: {template.hp || 800} • الحجم: {template.width || 2}×{template.depth || 2}
                    </p>
                    {isBuilderHut && (
                      <p className="text-[11px] text-sky-400 font-bold mt-1">
                        دستور اللعبة: 10 بنّائين مجاناً ({currentBuilderHutsCount}/10 مفعّل)
                      </p>
                    )}
                  </div>
                  <span className="text-2xl">
                    {type.includes('mine') ? '⛏️' : type.includes('tower') ? '🏹' : type === 'cannon' ? '💣' : type === 'wall' ? '🧱' : '🏛️'}
                  </span>
                </div>

                {/* Cost & Action */}
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    {Object.keys(upgradeCost).length === 0 ? (
                      <span className="text-emerald-400 font-bold">مجاني 100%</span>
                    ) : (
                      Object.entries(upgradeCost).map(([k, v]) => (
                        <span key={k} className="text-amber-300 font-bold">
                          {v} {k === 'gold' ? '🪙' : k === 'elixir' ? '🧪' : k === 'wood' ? '🪵' : '⛏️'}
                        </span>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => {
                      if (maxHutsReached || !canAfford) return;
                      sounds.playPlace();
                      onSelectBuildingToPlace(type);
                    }}
                    disabled={maxHutsReached || !canAfford}
                    className="py-1.5 px-3 rounded-xl btn-gold text-slate-950 text-xs font-bold transition-all disabled:opacity-40 cursor-pointer"
                  >
                    {maxHutsReached ? 'الحد الأقصى (10)' : !canAfford ? 'الموارد غير كافية' : 'بناء الآن'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
