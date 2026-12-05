import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Swords,
  Coins,
  FlaskConical,
  Trees,
  Pickaxe,
  Gem,
  RefreshCw,
  Trophy,
  Shield,
  Crosshair,
  Radio,
  Flame,
} from 'lucide-react';

export const MatchmakingModal: React.FC = () => {
  const {
    townHallLevel,
    playerTrophies,
    resources,
    currentPvPOpponent,
    closeModal,
    searchMatchmakingOpponent,
    attackPvPOpponent,
  } = useGameStore();

  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Auto-search on first open if no opponent loaded
  useEffect(() => {
    if (!currentPvPOpponent) {
      handleSearchNext();
    }
  }, []);

  const handleSearchNext = () => {
    if (resources.gold < 50) {
      sounds.playError();
      return;
    }
    setIsSearching(true);
    sounds.playWarDrum();

    setTimeout(() => {
      const ok = searchMatchmakingOpponent();
      setIsSearching(false);
      if (!ok) {
        sounds.playError();
      }
    }, 600);
  };

  const handleStartAttack = () => {
    if (!currentPvPOpponent) return;
    sounds.playHorn();
    attackPvPOpponent(currentPvPOpponent);
  };

  const opp = currentPvPOpponent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in select-none font-sans dir-rtl" dir="rtl">
      <div className="relative w-full max-w-lg bg-[#0B0E14] border border-amber-500/40 rounded-3xl p-5 shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-white shadow-lg">
              <Crosshair className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-black text-amber-400">مطابقة اللاعبين (PvP Matchmaking)</h2>
              <p className="text-[11px] text-slate-400">البحث عن قرية خصم مكافئة لمستوى قاعة قيادتك (±1)</p>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              closeModal();
            }}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Searching Status Radar Animation */}
        {isSearching && (
          <div className="py-16 flex flex-col items-center justify-center gap-3 animate-pulse">
            <Radio className="w-12 h-12 text-amber-400 animate-spin" />
            <div className="text-sm font-bold text-amber-300">جاري مسح ساحة المعركة والبحث عن قرية خصم مناسبة...</div>
            <div className="text-xs text-slate-400 font-mono">نطاق قاعة القيادة: المستوى {townHallLevel} (±1)</div>
          </div>
        )}

        {/* Opponent Profile Card */}
        {!isSearching && opp && (
          <div className="mt-4 space-y-3">
            {/* Player & Clan Header */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-red-950/40 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-amber-500/30 flex items-center justify-center text-2xl shadow">
                  {opp.clanBadge}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-slate-100">{opp.playerName}</h3>
                    <span className="text-xs px-2 py-0.5 rounded font-black bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      قاعة {opp.thLevel}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    التحالف: <span className="text-slate-200 font-bold">{opp.clanName}</span> ({opp.clanTag})
                  </div>
                </div>
              </div>

              {/* Trophies */}
              <div className="bg-slate-950/80 px-3 py-1.5 rounded-xl border border-amber-500/30 text-right">
                <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Trophy className="w-4 h-4" />
                  <span>{opp.trophies}</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-mono font-bold mt-0.5">
                  +{opp.trophiesWin} / -{opp.trophiesLoss}
                </div>
              </div>
            </div>

            {/* Harvestable Available Loot */}
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
                <span>الغنائم المتاحة للنهب:</span>
                <span className="text-emerald-400">تعتمد على نسبة تدمير القرية (الحد الأدنى 15%)</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-bold font-mono">
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-amber-500/20 flex items-center gap-2">
                  <Coins className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-amber-300">+{opp.availableLoot.gold.toLocaleString()} ذهب</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-purple-500/20 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="text-purple-300">+{opp.availableLoot.elixir.toLocaleString()} إكسير</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-amber-700/20 flex items-center gap-2">
                  <Trees className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-amber-500">+{opp.availableLoot.wood.toLocaleString()} خشب</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-600/20 flex items-center gap-2">
                  <Pickaxe className="w-4 h-4 text-slate-300 shrink-0" />
                  <span className="text-slate-200">+{opp.availableLoot.iron.toLocaleString()} حديد</span>
                </div>
              </div>
            </div>

            {/* Tactical Notes */}
            <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-200/90 flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                مستوى القاعة متقارب مع قاعتك ({opp.thLevel} مقابل {townHallLevel}). تدمير 60% يمنحه درع حماية، وتدمير 100% يمنحك 3 نجوم كاملة وكل الغنائم!
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={handleSearchNext}
                disabled={resources.gold < 50}
                className={`py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 transition border ${
                  resources.gold >= 50
                    ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-400 active:scale-95 shadow cursor-pointer'
                    : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <RefreshCw className="w-4 h-4" />
                <span>التالي (50 ذهب)</span>
              </button>

              <button
                onClick={handleStartAttack}
                className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white font-black text-sm hover:brightness-110 active:scale-98 shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                <span>هجوم كاسح الآن!</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
