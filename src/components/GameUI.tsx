import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Swords,
  Hammer,
  Sparkles,
  Users,
  Scroll,
  ChevronDown,
  ChevronUp,
  Coins,
  X,
  RotateCw,
  FlaskConical,
  Award,
  Shield,
  Layers,
  Heart
} from 'lucide-react';
import { BuildingData, GameResources, HeroInfo } from '../types/game';
import { sounds } from '../audio/soundEffects';

export interface GameUIProps {
  resources: GameResources;
  buildersUsed: number;
  totalBuilders: number;
  selectedBuilding: BuildingData | null;
  onCloseSelection: () => void;
  onUpgradeBuilding: (building: BuildingData) => void;
  onCollectBuilding: (buildingId: string) => void;
  onOpenBuildMenu: () => void;
  onOpenMap: () => void;
  onOpenHeroes: () => void;
  onOpenHeroTree: () => void;
  onOpenResearch: () => void;
  onOpenClan: () => void;
  onOpenConstitution: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isPlacing: boolean;
  onCancelPlacing: () => void;
  onRotateCamera?: (degrees: number) => void;
  activeHeroes?: HeroInfo[];
  onTriggerHeroSkill?: (heroId: string) => void;
}

/**
 * 👑 Health Bar component with smooth transition and low-health crimson alert
 */
export const HealthBar: React.FC<{
  currentHp: number;
  maxHp: number;
  label?: string;
  showPercent?: boolean;
}> = ({ currentHp, maxHp, label, showPercent = true }) => {
  const pct = Math.max(0, Math.min(100, (currentHp / maxHp) * 100));
  const isCritical = pct < 30;

  return (
    <div className="w-full bg-stone-900/90 rounded-full h-3.5 p-0.5 border border-stone-700 shadow-inner overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          isCritical
            ? 'bg-gradient-to-r from-red-600 to-rose-500 animate-pulse'
            : pct < 60
            ? 'bg-gradient-to-r from-amber-600 to-yellow-400'
            : 'bg-gradient-to-r from-emerald-600 to-green-400'
        }`}
        style={{ width: `${pct}%` }}
      />
      {label && (
        <div className="flex justify-between items-center text-[9px] font-mono font-bold text-stone-300 mt-1 px-1">
          <span>{label}</span>
          {showPercent && <span>{Math.round(pct)}%</span>}
        </div>
      )}
    </div>
  );
};

export const GameUI: React.FC<GameUIProps> = ({
  resources,
  buildersUsed,
  totalBuilders,
  selectedBuilding,
  onCloseSelection,
  onUpgradeBuilding,
  onCollectBuilding,
  onOpenBuildMenu,
  onOpenMap,
  onOpenHeroes,
  onOpenHeroTree,
  onOpenResearch,
  onOpenClan,
  onOpenConstitution,
  isMuted,
  onToggleMute,
  isPlacing,
  onCancelPlacing,
  onRotateCamera,
  activeHeroes = [],
  onTriggerHeroSkill,
}) => {
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 select-none" dir="rtl">
      {/* 🪙 TOP RESOURCE & STATUS BAR */}
      <div className="w-full flex items-center justify-between gap-2 pointer-events-auto flex-wrap">
        {/* Resource Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap">
          {/* Gold */}
          <div className="bg-stone-900/85 backdrop-blur-md px-2.5 py-1.5 rounded-xl flex items-center gap-2 border border-amber-500/50 shadow-lg">
            <span className="text-base drop-shadow">🪙</span>
            <div>
              <div className="text-[10px] text-amber-300 font-bold leading-none">الذهب</div>
              <div className="text-xs font-mono font-bold text-amber-100 tabular-nums">
                {resources.gold.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Wood */}
          <div className="bg-stone-900/85 backdrop-blur-md px-2.5 py-1.5 rounded-xl flex items-center gap-2 border border-amber-700/50 shadow-lg">
            <span className="text-base drop-shadow">🪵</span>
            <div>
              <div className="text-[10px] text-amber-400 font-bold leading-none">الخشب</div>
              <div className="text-xs font-mono font-bold text-amber-200 tabular-nums">
                {resources.wood.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Iron */}
          <div className="bg-stone-900/85 backdrop-blur-md px-2.5 py-1.5 rounded-xl flex items-center gap-2 border border-slate-500/50 shadow-lg">
            <span className="text-base drop-shadow">🔩</span>
            <div>
              <div className="text-[10px] text-slate-300 font-bold leading-none">الحديد</div>
              <div className="text-xs font-mono font-bold text-slate-100 tabular-nums">
                {resources.iron.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Wisdom Elixir */}
          <div className="bg-stone-900/85 backdrop-blur-md px-2.5 py-1.5 rounded-xl flex items-center gap-2 border border-purple-500/50 shadow-lg">
            <span className="text-base drop-shadow">🧪</span>
            <div>
              <div className="text-[10px] text-purple-300 font-bold leading-none">إكسير الحكمة</div>
              <div className="text-xs font-mono font-bold text-purple-100 tabular-nums">
                {resources.elixir.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Gems */}
          <div className="bg-stone-900/85 backdrop-blur-md px-2.5 py-1.5 rounded-xl flex items-center gap-2 border border-emerald-500/50 shadow-lg">
            <span className="text-base drop-shadow">💎</span>
            <div>
              <div className="text-[10px] text-emerald-300 font-bold leading-none">الجواهر</div>
              <div className="text-xs font-mono font-bold text-emerald-100 tabular-nums">
                {resources.gems.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Builder Status & Audio Toggle */}
        <div className="flex items-center gap-2">
          {/* Builders (10 free builders!) */}
          <div className="bg-stone-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-2 border border-cyan-500/50 shadow-lg">
            <Hammer className="w-4 h-4 text-cyan-400" />
            <div>
              <div className="text-[10px] text-cyan-300 font-bold leading-none">البنّاؤون</div>
              <div className="text-xs font-mono font-bold text-cyan-100">
                {totalBuilders - buildersUsed} / {totalBuilders} متاح
              </div>
            </div>
          </div>

          {/* Camera Rotate 360 */}
          {onRotateCamera && (
            <button
              onClick={() => {
                sounds.playClick();
                onRotateCamera(45);
              }}
              className="p-2.5 bg-stone-900/85 backdrop-blur-md rounded-xl border border-amber-500/50 text-amber-300 hover:text-amber-100 transition shadow-lg"
              title="تدوير الكاميرا 45 درجة"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={() => {
              sounds.playClick();
              onToggleMute();
            }}
            className="p-2.5 bg-stone-900/85 backdrop-blur-md rounded-xl border border-stone-600/60 text-stone-300 hover:text-white transition shadow-lg"
            title="كتم/تشغيل الصوت"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* 🏰 SELECTED BUILDING INSPECTOR CARD */}
      {selectedBuilding && !isPlacing && (
        <div className="self-center pointer-events-auto bg-stone-950/90 backdrop-blur-md border-2 border-amber-500/60 rounded-2xl p-4 shadow-2xl max-w-sm w-full mx-2 animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-2 mb-3">
            <div>
              <h3 className="font-bold text-amber-200 text-sm">{selectedBuilding.nameAr}</h3>
              <p className="text-[11px] text-stone-400">المستوى {selectedBuilding.level}</p>
            </div>
            <button
              onClick={() => {
                sounds.playClick();
                onCloseSelection();
              }}
              className="p-1 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 mb-4">
            <HealthBar currentHp={selectedBuilding.hp} maxHp={selectedBuilding.maxHp} label="نقاط التحمل" />
            {selectedBuilding.uncollected && selectedBuilding.uncollected > 0 ? (
              <div className="flex items-center justify-between text-xs bg-stone-900/80 p-2 rounded-lg border border-amber-500/20">
                <span className="text-amber-300 font-bold">موارد مخزنة:</span>
                <span className="font-mono font-bold text-white">+{Math.floor(selectedBuilding.uncollected)}</span>
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {selectedBuilding.uncollected && selectedBuilding.uncollected > 50 ? (
              <button
                onClick={() => {
                  sounds.playCollect();
                  onCollectBuilding(selectedBuilding.id);
                }}
                className="col-span-2 py-2 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-stone-950 font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-1.5"
              >
                <Coins className="w-4 h-4" /> جمع الموارد
              </button>
            ) : null}

            <button
              onClick={() => {
                sounds.playUpgrade();
                onUpgradeBuilding(selectedBuilding);
              }}
              disabled={selectedBuilding.level >= selectedBuilding.maxLevel}
              className="py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-1.5"
            >
              <Hammer className="w-4 h-4" /> ترقية المبنى
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                onCloseSelection();
              }}
              className="py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold text-xs rounded-xl transition"
            >
              إلغاء التحديد
            </button>
          </div>
        </div>
      )}

      {/* ⚠️ PLACING MODE BANNER */}
      {isPlacing && (
        <div className="self-center pointer-events-auto bg-amber-500/20 backdrop-blur-md border border-amber-500/60 text-amber-200 px-6 py-3 rounded-2xl flex items-center gap-4 shadow-2xl">
          <span className="text-sm font-bold">انقر على الخريطة لتثبيت المبنى في موقع صالح</span>
          <button
            onClick={() => {
              sounds.playClick();
              onCancelPlacing();
            }}
            className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-lg transition"
          >
            إلغاء
          </button>
        </div>
      )}

      {/* ⚡ HERO SKILL HOTBAR */}
      {activeHeroes.length > 0 && onTriggerHeroSkill && (
        <div className="self-center pointer-events-auto flex items-center gap-2 mb-2">
          {activeHeroes.map((hero) => (
            <button
              key={hero.id}
              onClick={() => {
                onTriggerHeroSkill(hero.id);
              }}
              className="group relative px-4 py-2 bg-stone-900/90 backdrop-blur-md border-2 border-amber-500/60 hover:border-amber-400 rounded-xl shadow-xl flex items-center gap-2 transition hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <div className="text-right">
                <div className="text-[10px] text-amber-400 font-bold leading-none">{hero.nameAr}</div>
                <div className="text-xs font-bold text-white">{hero.skillNameAr}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 🛡️ FLOATING ACTION DOCK */}
      <div className="w-full flex flex-col items-center pointer-events-auto">
        <button
          onClick={() => {
            sounds.playClick();
            setIsDockCollapsed(!isDockCollapsed);
          }}
          className="bg-stone-900/80 backdrop-blur-md px-3 py-0.5 rounded-t-xl border-t border-x border-stone-700 text-stone-400 hover:text-white text-[10px] flex items-center gap-1 transition"
        >
          {isDockCollapsed ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          <span>{isDockCollapsed ? 'إظهار شريط الأوامر' : 'إخفاء'}</span>
        </button>

        {!isDockCollapsed && (
          <div className="bg-stone-950/90 backdrop-blur-md border-2 border-amber-500/40 rounded-2xl p-2 shadow-2xl flex items-center gap-1.5 sm:gap-3 flex-wrap justify-center max-w-2xl">
            {/* Attack / World Map Button */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenMap();
              }}
              className="px-4 py-2.5 bg-gradient-to-r from-red-700 to-rose-600 hover:from-red-600 hover:to-rose-500 text-white font-bold text-xs rounded-xl shadow-lg border border-red-400/50 flex items-center gap-2 transition hover:scale-105 active:scale-95"
            >
              <Swords className="w-4 h-4" />
              <span>الهجوم (المعارك)</span>
            </button>

            {/* Build Menu */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenBuildMenu();
              }}
              className="px-3.5 py-2.5 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-stone-950 font-bold text-xs rounded-xl shadow-lg border border-amber-300/50 flex items-center gap-1.5 transition hover:scale-105 active:scale-95"
            >
              <Hammer className="w-4 h-4" />
              <span>البناء</span>
            </button>

            {/* Heroes */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenHeroes();
              }}
              className="px-3.5 py-2.5 bg-stone-900/90 hover:bg-stone-800 text-amber-300 border border-amber-500/40 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition hover:scale-105 active:scale-95"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>الأبطال</span>
            </button>

            {/* Hero Skill Tree */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenHeroTree();
              }}
              className="px-3 py-2.5 bg-stone-900/90 hover:bg-stone-800 text-purple-300 border border-purple-500/40 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>شجرة المهارات</span>
            </button>

            {/* Research Lab */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenResearch();
              }}
              className="px-3 py-2.5 bg-stone-900/90 hover:bg-stone-800 text-cyan-300 border border-cyan-500/40 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition hover:scale-105 active:scale-95"
            >
              <FlaskConical className="w-4 h-4 text-cyan-400" />
              <span>الأبحاث</span>
            </button>

            {/* Clan & Clan Wars */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenClan();
              }}
              className="px-3 py-2.5 bg-stone-900/90 hover:bg-stone-800 text-blue-300 border border-blue-500/40 font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition hover:scale-105 active:scale-95"
            >
              <Users className="w-4 h-4 text-blue-400" />
              <span>التحالف</span>
            </button>

            {/* Constitution */}
            <button
              onClick={() => {
                sounds.playClick();
                onOpenConstitution();
              }}
              className="px-2.5 py-2.5 bg-stone-900/90 hover:bg-stone-800 text-stone-300 border border-stone-600/40 font-bold text-xs rounded-xl shadow-md flex items-center gap-1 transition"
              title="الدستور الشامل"
            >
              <Scroll className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
