import React, { useState, useEffect } from 'react';
import {
  Timer,
  Star,
  Zap,
  Flag,
  ShieldAlert,
  RotateCw,
  Coins,
  FlaskConical,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { BattleDeploymentTroop, HeroInfo, WeatherInfo, HeroPet } from '../types/game';
import { TROOPS } from '../data/initialData';
import { sounds } from '../audio/soundEffects';

interface BattleSpell {
  id: string;
  nameAr: string;
  count: number;
  icon: string;
}

interface BattleHUDProps {
  timeRemainingSeconds: number;
  isPlanningPhase?: boolean;
  planningTimeSeconds?: number;
  stars: number;
  destruction: number;
  lootStolen: { gold: number; elixir: number };
  deploymentTroops: BattleDeploymentTroop[];
  selectedTroopId: string | null;
  onSelectTroop: (troopId: string | null, isHero?: boolean) => void;
  activeHero: HeroInfo | null;
  heroDeployed: boolean;
  heroSkillReady?: boolean;
  heroSkillCooldownUntil?: number;
  onTriggerHeroSkill: () => void;
  onSurrender: () => void;
  onRetreat?: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
  bossInfo?: {
    nameAr: string;
    currentHp: number;
    maxHp: number;
    defeated: boolean;
  } | null;
  onRotateCamera?: (degrees: number) => void;
  onSetCameraPreset?: (degrees: number) => void;
  battleSpeed?: number;
  onCycleSpeed?: () => void;
  weather?: WeatherInfo;
  activePet?: HeroPet | null;
  spells?: BattleSpell[];
  selectedSpellId?: string | null;
  onSelectSpell?: (spellId: string) => void;
  siegeMachines?: Array<{ id: string; nameAr: string; count: number; icon: string }>;
  selectedSiegeId?: string | null;
  onSelectSiege?: (siegeId: string) => void;
}

export const BattleHUD: React.FC<BattleHUDProps> = ({
  timeRemainingSeconds,
  isPlanningPhase = false,
  planningTimeSeconds = 30,
  stars,
  destruction,
  lootStolen,
  deploymentTroops,
  selectedTroopId,
  onSelectTroop,
  activeHero,
  heroDeployed,
  heroSkillReady = true,
  heroSkillCooldownUntil = 0,
  onTriggerHeroSkill,
  onSurrender,
  onRetreat,
  bossInfo,
  onRotateCamera,
  battleSpeed = 1,
  onCycleSpeed,
  weather,
  activePet,
  spells = [],
  selectedSpellId = null,
  onSelectSpell,
  siegeMachines = [],
  selectedSiegeId = null,
  onSelectSiege,
}) => {
  const [cooldownSec, setCooldownSec] = useState<number>(0);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  useEffect(() => {
    const updateCd = () => {
      const remainingMs = Math.max(0, heroSkillCooldownUntil - Date.now());
      setCooldownSec(Math.ceil(remainingMs / 1000));
    };
    updateCd();
    const interval = setInterval(updateCd, 250);
    return () => clearInterval(interval);
  }, [heroSkillCooldownUntil]);

  const isSkillAvailable = heroSkillReady && cooldownSec <= 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleRetreatClick = () => {
    sounds.playClick();
    setShowConfirmModal(true);
  };

  const handleConfirmRetreat = () => {
    setShowConfirmModal(false);
    sounds.playPlace();
    if (onRetreat) {
      onRetreat();
    } else {
      onSurrender();
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 select-none font-sans dir-rtl" dir="rtl">
      {/* Top Combat Status Header Cluster */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
        {/* Left Action Buttons: Retreat Button (علم أبيض / خروج) & End Battle */}
        <div className="flex items-center gap-2">
          {/* Glassmorphism Retreat Button */}
          <button
            onClick={handleRetreatClick}
            className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-red-950/70 border border-red-500/50 hover:border-red-400 text-red-300 hover:text-white backdrop-blur-xl font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-red-950/30 transition-all active:scale-95 group"
            title="انسحاب من المعركة والعودة للقرية"
          >
            <Flag size={15} className="text-red-400 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">انسحاب</span>
            <span className="sm:hidden">خروج</span>
          </button>

          {/* Quick End / Surrender Button */}
          <button
            onClick={() => {
              sounds.playClick();
              onSurrender();
            }}
            className="px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 backdrop-blur-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all active:scale-95"
            title="إنهاء القتال واحتساب النتيجة الحالية"
          >
            <span className="text-[11px]">إنهاء القتال</span>
          </button>
        </div>

        {/* Stars & Destruction Card */}
        <div className="bg-[#0B0E14]/90 backdrop-blur-xl px-4 py-2 rounded-2xl border border-amber-500/40 shadow-2xl flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                size={22}
                className={
                  s <= stars
                    ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]'
                    : 'text-slate-700 fill-slate-900'
                }
              />
            ))}
          </div>

          <div className="h-6 w-[1px] bg-slate-800" />

          {/* Destruction Percentage */}
          <div className="flex items-center gap-2">
            <div className="w-20 sm:w-24 bg-slate-950 rounded-full h-3 p-0.5 border border-slate-700">
              <div
                className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 h-full rounded-full transition-all duration-300 shadow-sm"
                style={{ width: `${destruction}%` }}
              />
            </div>
            <span className="text-sm font-mono font-black text-amber-300 tabular-nums">
              {destruction}%
            </span>
          </div>
        </div>

        {/* Dynamic Weather Badge (Tactical Modifier) */}
        {weather && (
          <div className="hidden md:flex bg-[#0B0E14]/90 backdrop-blur-xl px-3 py-1.5 rounded-xl border border-sky-500/40 shadow-lg items-center gap-2 text-xs">
            <span className="text-base">{weather.icon}</span>
            <div className="text-right">
              <div className="font-bold text-sky-300 leading-tight">{weather.nameAr}</div>
              <div className="text-[9px] text-slate-400">{weather.tacticalEffectAr}</div>
            </div>
          </div>
        )}

        {/* Timer */}
        <div className="bg-[#0B0E14]/90 backdrop-blur-xl px-3.5 py-2 rounded-2xl border border-amber-500/40 shadow-2xl flex items-center gap-2">
          <Timer size={18} className={isPlanningPhase ? 'text-amber-400' : 'text-red-400'} />
          <div className="text-right">
            <div className="text-[10px] text-slate-400 font-bold leading-none">
              {isPlanningPhase ? 'التخطيط' : 'الوقت'}
            </div>
            <div className="text-sm font-mono font-bold text-white tabular-nums">
              {formatTime(isPlanningPhase ? planningTimeSeconds : timeRemainingSeconds)}
            </div>
          </div>
        </div>

        {/* Stolen Loot & Tools */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex bg-[#0B0E14]/90 backdrop-blur-xl px-3 py-2 rounded-xl border border-amber-500/30 items-center gap-3 text-xs font-mono shadow">
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Coins size={14} /> +{lootStolen.gold}
            </span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <FlaskConical size={14} /> +{lootStolen.elixir}
            </span>
          </div>

          {/* Speed Multiplier Button */}
          {onCycleSpeed && (
            <button
              onClick={onCycleSpeed}
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-amber-500/50 flex items-center justify-center text-amber-400 font-black text-xs hover:border-amber-400 active:scale-95 shadow transition"
              title="سرعة المعركة"
            >
              {battleSpeed}x
            </button>
          )}

          {/* Camera Rotate */}
          {onRotateCamera && (
            <button
              onClick={() => onRotateCamera(30)}
              className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white active:scale-95 shadow transition"
              title="تدوير الكاميرا"
            >
              <RotateCw size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Confirmation Modal for Retreat (Glassmorphism Modal) */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md pointer-events-auto animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-gradient-to-b from-[#161c28] to-[#0b0e14] border border-red-500/50 rounded-2xl p-6 shadow-2xl text-center relative overflow-hidden">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-red-950/60 border border-red-500/50 flex items-center justify-center text-red-400 shadow-inner">
              <AlertTriangle size={28} className="animate-pulse" />
            </div>

            <h3 className="text-lg font-black text-white mb-2">تأكيد الانسحاب من المعركة</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-6 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-right">
              هل أنت متأكد من الانسحاب؟ ستفقد القوات التي أنزلتها في ساحة المعركة ولن تحصل على أي غنائم إضافية.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleConfirmRetreat}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-950/50 transition active:scale-95 flex items-center justify-center gap-1.5"
              >
                <ArrowRight size={14} />
                <span>نعم، انسحاب الآن</span>
              </button>

              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold text-xs transition active:scale-95"
              >
                متابعة القتال
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Boss Health Bar (if active boss present) */}
      {bossInfo && (
        <div className="mx-auto w-full max-w-lg bg-[#0B0E14]/95 backdrop-blur-xl p-3 rounded-2xl border border-purple-500/60 shadow-2xl flex flex-col gap-1.5 pointer-events-auto animate-pulse">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-purple-300 flex items-center gap-1.5">
              <span>👑 زعيم المنطقة:</span>
              <span className="text-amber-300 font-extrabold">{bossInfo.nameAr}</span>
            </span>
            <span className="text-slate-300 font-mono text-xs">
              {bossInfo.defeated ? 'تمت هزيمته! 💀' : `${bossInfo.currentHp} / ${bossInfo.maxHp} HP`}
            </span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-3.5 p-0.5 border border-purple-500/50">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                bossInfo.defeated
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500'
              }`}
              style={{
                width: `${bossInfo.defeated ? 0 : Math.max(0, (bossInfo.currentHp / bossInfo.maxHp) * 100)}%`
              }}
            />
          </div>
        </div>
      )}

      {/* Deployment Exclusion Guideline */}
      <div className="mx-auto bg-[#0B0E14]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-red-500/40 text-red-300 text-xs font-bold flex items-center gap-2 shadow-lg">
        <ShieldAlert size={14} className="text-red-400 animate-pulse" />
        <span>انقر خارج الخط الأحمر لنشر قواتك. انقر مع السحب بزر الفأرة الأيمن لتدوير الساحة 360 درجة.</span>
      </div>

      {/* Bottom Deployment Tray (Troops, Spells, Siege, Hero & Pet) */}
      <div className="w-full max-w-5xl mx-auto bg-[#0B0E14]/95 backdrop-blur-xl border border-slate-700/70 p-2.5 rounded-2xl shadow-2xl pointer-events-auto flex items-center gap-3 overflow-x-auto">
        {/* Hero & Pet Cluster */}
        {activeHero && (
          <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
            {/* Hero Card */}
            <button
              onClick={() => {
                if (!heroDeployed) {
                  sounds.playHeroSkill('general');
                  onSelectTroop(null, true);
                }
              }}
              className={`p-2 rounded-xl flex flex-col items-center justify-center min-w-[72px] min-h-[72px] border transition-all ${
                !heroDeployed
                  ? 'bg-gradient-to-b from-blue-600/40 to-blue-900/60 border-blue-400 text-white shadow-lg animate-pulse hover:brightness-110'
                  : 'bg-slate-900/60 border-slate-800 opacity-60 text-slate-400 cursor-default'
              }`}
            >
              <span className="text-2xl">👑</span>
              <span className="text-[10px] font-bold mt-0.5 truncate max-w-[64px] text-blue-300">{activeHero.nameAr}</span>
              <span className="text-[8px] font-bold text-slate-400">
                {!heroDeployed ? 'جاهز للإنزال' : 'في المعركة'}
              </span>
            </button>

            {/* Active Pet Companion Indicator */}
            {activePet && (
              <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-700/80 flex flex-col items-center justify-center min-w-[64px] min-h-[72px]">
                <span className="text-xl">{activePet.icon}</span>
                <span className="text-[10px] font-bold text-amber-300 truncate max-w-[58px]">{activePet.nameAr}</span>
                <span className="text-[8px] text-emerald-400">مستوى {activePet.level}</span>
              </div>
            )}

            {/* Hero Special Skill Trigger Button with 10s Cooldown Countdown */}
            {heroDeployed && (
              <button
                onClick={() => {
                  if (isSkillAvailable) {
                    onTriggerHeroSkill();
                  }
                }}
                disabled={!isSkillAvailable}
                className="p-2 rounded-xl bg-gradient-to-tr from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-slate-950 font-black flex flex-col items-center justify-center min-w-[72px] min-h-[72px] border border-yellow-200 transition-all disabled:opacity-40 shadow-lg shadow-amber-500/30 relative overflow-hidden active:scale-95"
              >
                <Zap size={20} className={isSkillAvailable ? 'fill-slate-950 animate-bounce' : 'fill-slate-700'} />
                <span className="text-[9px] mt-0.5 font-bold leading-tight text-center">
                  {isSkillAvailable ? activeHero.skillNameAr : `شحن (${cooldownSec}ث)`}
                </span>
                {cooldownSec > 0 && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1.5 bg-red-600 transition-all duration-300"
                    style={{ width: `${(cooldownSec / 10) * 100}%` }}
                  />
                )}
              </button>
            )}
          </div>
        )}

        {/* Regular Trained Troops (Strictly disabled with opacity when count == 0) */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
          {deploymentTroops.map((dt) => {
            const info = TROOPS.find((t) => t.id === dt.troopId);
            if (!info) return null;
            const remaining = Math.max(0, dt.count - dt.deployed);
            const isSelected = selectedTroopId === dt.troopId && !selectedSpellId && !selectedSiegeId;

            return (
              <button
                key={dt.troopId}
                onClick={() => {
                  if (remaining > 0) {
                    sounds.playPlace();
                    onSelectTroop(dt.troopId, false);
                  }
                }}
                disabled={remaining <= 0}
                className={`p-2 rounded-xl flex flex-col items-center justify-between min-w-[64px] min-h-[72px] border transition-all ${
                  remaining <= 0
                    ? 'bg-slate-950/60 border-slate-900 opacity-30 cursor-not-allowed text-slate-500'
                    : isSelected
                    ? 'bg-gradient-to-b from-amber-500 to-amber-700 text-slate-950 border-amber-300 shadow-lg scale-105'
                    : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-amber-500/50'
                }`}
              >
                <span className="text-xl">{info.icon}</span>
                <span className="text-[10px] font-bold truncate max-w-[58px]">{info.nameAr}</span>
                <span className={`text-[10px] font-mono font-bold ${remaining > 0 ? (isSelected ? 'text-slate-950' : 'text-amber-400') : 'text-slate-600'}`}>
                  ×{remaining}
                </span>
              </button>
            );
          })}

          {/* Siege Machines */}
          {siegeMachines.map((sm) => {
            const isSelected = selectedSiegeId === sm.id;
            return (
              <button
                key={sm.id}
                onClick={() => {
                  if (sm.count > 0 && onSelectSiege) {
                    sounds.playPlace();
                    onSelectSiege(sm.id);
                  }
                }}
                disabled={sm.count <= 0}
                className={`p-2 rounded-xl flex flex-col items-center justify-between min-w-[64px] min-h-[72px] border transition-all ${
                  sm.count <= 0
                    ? 'bg-slate-950/60 border-slate-900 opacity-30 cursor-not-allowed text-slate-500'
                    : isSelected
                    ? 'bg-gradient-to-b from-amber-600 to-orange-700 text-white border-amber-300 shadow-lg scale-105'
                    : 'bg-orange-950/40 border-orange-800/60 text-orange-200 hover:border-orange-500'
                }`}
              >
                <span className="text-xl">{sm.icon}</span>
                <span className="text-[10px] font-bold truncate max-w-[58px]">{sm.nameAr}</span>
                <span className={`text-[10px] font-mono font-bold ${sm.count > 0 ? 'text-amber-300' : 'text-slate-600'}`}>
                  ×{sm.count}
                </span>
              </button>
            );
          })}

          {/* Spells */}
          {spells.map((sp) => {
            const isSelected = selectedSpellId === sp.id;
            return (
              <button
                key={sp.id}
                onClick={() => {
                  if (sp.count > 0 && onSelectSpell) {
                    sounds.playHeroSkill('freeze');
                    onSelectSpell(sp.id);
                  }
                }}
                disabled={sp.count <= 0}
                className={`p-2 rounded-xl flex flex-col items-center justify-between min-w-[64px] min-h-[72px] border transition-all ${
                  sp.count <= 0
                    ? 'bg-slate-950/60 border-slate-900 opacity-30 cursor-not-allowed text-slate-500'
                    : isSelected
                    ? 'bg-purple-600 text-white border-purple-300 shadow-lg shadow-purple-500/50 scale-105'
                    : 'bg-purple-950/40 border-purple-800/60 text-purple-200 hover:border-purple-400'
                }`}
              >
                <span className="text-xl">{sp.icon}</span>
                <span className="text-[10px] font-bold truncate max-w-[58px]">{sp.nameAr}</span>
                <span className={`text-[10px] font-mono font-bold ${sp.count > 0 ? 'text-purple-300' : 'text-slate-600'}`}>
                  ×{sp.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
