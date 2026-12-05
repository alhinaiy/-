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
  ArrowUpCircle,
  Coins,
  CheckCircle2,
  X,
  Smartphone,
  Monitor,
  FileCode,
  FlaskConical,
  Award,
  RotateCw
} from 'lucide-react';
import { BuildingData, GameResources } from '../types/game';
import { sounds } from '../audio/soundEffects';

interface VillageHUDProps {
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
  isMobileView: boolean;
  onToggleMobileView: () => void;
  onOpenExportModal: () => void;
  onRotateCamera?: (degrees: number) => void;
  onSetCameraPreset?: (degrees: number) => void;
}

export const VillageHUD: React.FC<VillageHUDProps> = ({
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
  isMobileView,
  onToggleMobileView,
  onOpenExportModal,
  onRotateCamera,
  onSetCameraPreset,
}) => {
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 select-none" dir="rtl">
      {/* Top Resource & Status Bar */}
      <div className="w-full flex items-center justify-between gap-2 pointer-events-auto">
        {/* Resources Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">
          {/* Gold */}
          <div className="game-panel px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-amber-500/40">
            <span className="text-base">🪙</span>
            <div>
              <div className="text-[10px] text-amber-300 font-bold leading-none">الذهب</div>
              <div className="text-xs font-mono font-bold text-amber-100 tabular-nums">
                {resources.gold.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Elixir */}
          <div className="game-panel px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-purple-500/40">
            <span className="text-base">🧪</span>
            <div>
              <div className="text-[10px] text-purple-300 font-bold leading-none">الإكسير</div>
              <div className="text-xs font-mono font-bold text-purple-100 tabular-nums">
                {resources.elixir.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Iron */}
          <div className="game-panel px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-slate-400/40">
            <span className="text-base">⛏️</span>
            <div>
              <div className="text-[10px] text-slate-300 font-bold leading-none">الحديد</div>
              <div className="text-xs font-mono font-bold text-slate-100 tabular-nums">
                {resources.iron.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Wood */}
          <div className="game-panel px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-amber-800/40">
            <span className="text-base">🪵</span>
            <div>
              <div className="text-[10px] text-amber-400 font-bold leading-none">الخشب</div>
              <div className="text-xs font-mono font-bold text-amber-200 tabular-nums">
                {resources.wood.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Gems */}
          <div className="game-panel px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-emerald-500/40">
            <span className="text-base">💎</span>
            <div>
              <div className="text-[10px] text-emerald-300 font-bold leading-none">الجواهر</div>
              <div className="text-xs font-mono font-bold text-emerald-100 tabular-nums">
                {resources.gems.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Builders Status & Controls */}
        <div className="flex items-center gap-2">
          {/* Builders Indicator (10 Free Builders from Constitution) */}
          <div className="game-panel px-3 py-1.5 rounded-xl flex items-center gap-2 border-sky-500/40">
            <span className="text-base">👷</span>
            <div className="text-right">
              <div className="text-[10px] text-sky-300 font-bold leading-none">البنّاؤون (مجاناً)</div>
              <div className="text-xs font-bold text-sky-100 font-mono">
                {totalBuilders - buildersUsed} / {totalBuilders} متاح
              </div>
            </div>
          </div>

          <button
            onClick={onToggleMobileView}
            className="w-10 h-10 rounded-xl game-panel flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
            title={isMobileView ? 'التبديل للشاشة الكاملة' : 'التبديل لوضع الهاتف 9:16'}
          >
            {isMobileView ? <Monitor size={18} /> : <Smartphone size={18} />}
          </button>

          <button
            onClick={() => {
              sounds.playCollect();
              onOpenExportModal();
            }}
            className="w-10 h-10 rounded-xl game-panel flex items-center justify-center text-amber-400 hover:text-amber-300 transition-colors cursor-pointer border-amber-500/40"
            title="تصدير كود index.html المستقل"
          >
            <FileCode size={18} />
          </button>

          <button
            onClick={onToggleMute}
            className="w-10 h-10 rounded-xl game-panel flex items-center justify-center text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
            title="الصوت"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>

      {/* Placing Cancel Banner */}
      {isPlacing && (
        <div className="mx-auto my-auto game-panel-gold px-6 py-3 rounded-2xl flex items-center gap-4 pointer-events-auto border-amber-400/80 shadow-2xl animate-bounce">
          <span className="text-amber-200 text-sm font-bold">
            انقر على أي خلية فارغة في القرية لوضع المبنى
          </span>
          <button
            onClick={onCancelPlacing}
            className="px-3 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-500 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
          >
            <X size={14} />
            <span>إلغاء</span>
          </button>
        </div>
      )}

      {/* Selected Building Details Drawer */}
      {selectedBuilding && !isPlacing && (
        <div className="mx-auto mb-3 w-full max-w-md game-panel p-3.5 rounded-2xl pointer-events-auto border-amber-500/40 flex flex-col gap-2.5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-base">
                🏛️
              </div>
              <div>
                <h3 className="text-sm font-bold text-amber-200">{selectedBuilding.nameAr}</h3>
                <p className="text-[11px] text-slate-400">
                  المستوى {selectedBuilding.level} • الصحة {selectedBuilding.hp} / {selectedBuilding.maxHp}
                </p>
              </div>
            </div>
            <button
              onClick={onCloseSelection}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Upgrade action */}
            <button
              onClick={() => {
                sounds.playCollect();
                onUpgradeBuilding(selectedBuilding);
              }}
              disabled={selectedBuilding.level >= selectedBuilding.maxLevel}
              className="flex-1 py-2.5 px-3 rounded-xl btn-gold text-slate-950 font-bold text-xs flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
            >
              <ArrowUpCircle size={16} />
              <span>
                {selectedBuilding.level >= selectedBuilding.maxLevel
                  ? 'الحد الأقصى للمستوى'
                  : `ترقية (${Object.entries(selectedBuilding.upgradeCost)
                      .map(([k, v]) => `${v} ${k === 'gold' ? 'ذهب' : k === 'elixir' ? 'إكسير' : 'حديد'}`)
                      .join(' • ')})`}
              </span>
            </button>

            {/* Collect action if applicable */}
            {selectedBuilding.uncollected && selectedBuilding.uncollected > 0 && (
              <button
                onClick={() => {
                  sounds.playCollect();
                  onCollectBuilding(selectedBuilding.id);
                }}
                className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Coins size={16} />
                <span>جمع ({selectedBuilding.uncollected})</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Unified Bottom Control Dock (Ergonomic, Low-Occlusion) */}
      <div className="w-full max-w-xl mx-auto flex flex-col items-center pointer-events-auto">
        {/* Collapse toggle */}
        <button
          onClick={() => setIsDockCollapsed(!isDockCollapsed)}
          className="mb-1.5 px-3 py-1 rounded-full game-panel text-[11px] font-bold text-slate-300 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer border-slate-700/60"
        >
          {isDockCollapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          <span>{isDockCollapsed ? 'إظهار لوحة التحكم' : 'إخفاء لوحة التحكم'}</span>
        </button>

        {!isDockCollapsed && (
          <div className="w-full game-panel p-2 rounded-2xl flex items-center justify-around gap-1 sm:gap-2 border-amber-500/30 overflow-x-auto">
            {/* Build Button */}
            <button
              onClick={() => {
                sounds.playPlace();
                onOpenBuildMenu();
              }}
              className="flex-1 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
            >
              <Hammer size={17} />
              <span className="text-[10px] font-bold">بناء</span>
            </button>

            {/* Attack Button */}
            <button
              onClick={() => {
                sounds.playCollect();
                onOpenMap();
              }}
              className="flex-1 py-2 px-2 rounded-xl btn-gold text-slate-950 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center shadow-lg shadow-amber-500/20"
            >
              <Swords size={17} className="stroke-[2.5]" />
              <span className="text-[10px] font-black">غزو ومعارك</span>
            </button>

            {/* Research Lab Button */}
            <button
              onClick={() => {
                sounds.playCollect();
                onOpenResearch();
              }}
              className="flex-1 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
            >
              <FlaskConical size={17} />
              <span className="text-[10px] font-bold">الأبحاث</span>
            </button>

            {/* Hero Tree Button */}
            <button
              onClick={() => {
                sounds.playCollect();
                onOpenHeroTree();
              }}
              className="flex-1 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
            >
              <Sparkles size={17} />
              <span className="text-[10px] font-bold">شجرة الأبطال</span>
            </button>

            {/* Clan Button */}
            <button
              onClick={() => {
                sounds.playCollect();
                onOpenClan();
              }}
              className="flex-1 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
            >
              <Users size={17} />
              <span className="text-[10px] font-bold">الكتيبة</span>
            </button>

            {/* Master Constitution Reader */}
            <button
              onClick={() => {
                sounds.playPlace();
                onOpenConstitution();
              }}
              className="flex-1 py-2 px-2 rounded-xl bg-slate-900/90 hover:bg-amber-500/20 border border-amber-500/30 text-amber-200 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
            >
              <Scroll size={17} />
              <span className="text-[10px] font-bold">الدستور</span>
            </button>

            {/* Camera rotate 90° button */}
            <button
              onClick={() => {
                sounds.playPlace();
                if (onRotateCamera) onRotateCamera(Math.PI / 2);
              }}
              className="flex-1 py-2 px-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 flex flex-col items-center gap-1 transition-all cursor-pointer min-h-[48px] justify-center"
              title="تدوير زاوية الرؤية 90 درجة"
            >
              <RotateCw size={17} />
              <span className="text-[10px] font-bold">الكاميرا</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
