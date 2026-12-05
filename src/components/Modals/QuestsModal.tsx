import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Award,
  CheckCircle2,
  Gift,
  Coins,
  Gem,
  Trees,
  FlaskConical,
  Pickaxe,
  Sparkles,
} from 'lucide-react';

export const QuestsModal: React.FC = () => {
  const { quests, claimQuestReward, closeModal } = useGameStore();

  const completedCount = quests.filter((q) => q.claimed).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl select-none" dir="rtl">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 shadow-lg font-black">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-lg text-amber-300">مهام الكتائب وإنجازات القائد</h2>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {completedCount} / {quests.length} مكتملة
                </span>
              </div>
              <p className="text-xs text-slate-400">أنجز أهداف الحرب واحصد الجواهر والموارد الملكية لدعم قريتك</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quests List */}
        <div className="flex-1 overflow-y-auto py-3 space-y-2.5 pr-1">
          {quests.map((q) => {
            const isCompleted = q.progress >= q.target;
            const progressPct = Math.min(100, Math.round((q.progress / q.target) * 100));

            return (
              <div
                key={q.id}
                className={`p-3 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  q.claimed
                    ? 'bg-slate-950/40 border-slate-800/60 opacity-60'
                    : isCompleted
                    ? 'bg-gradient-to-r from-amber-950/40 to-slate-900 border-amber-500/50 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Left: Icon and Info */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center text-2xl shadow shrink-0">
                    {q.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-100">{q.titleAr}</h4>
                      {q.claimed && (
                        <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>تم الاستلام</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{q.descAr}</p>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-2 mt-2 w-48 sm:w-56">
                      <div className="flex-1 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isCompleted ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-300 tabular-nums">
                        {q.progress}/{q.target}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Rewards & Claim Button */}
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                  {/* Rewards preview */}
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {q.reward.gems && (
                      <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded-lg border border-emerald-500/20">
                        <Gem className="w-3.5 h-3.5" />
                        <span>+{q.reward.gems}</span>
                      </span>
                    )}
                    {q.reward.gold && (
                      <span className="flex items-center gap-1 text-amber-400 bg-amber-950/50 px-2 py-1 rounded-lg border border-amber-500/20">
                        <Coins className="w-3.5 h-3.5" />
                        <span>+{q.reward.gold}</span>
                      </span>
                    )}
                    {q.reward.elixir && (
                      <span className="flex items-center gap-1 text-purple-400 bg-purple-950/50 px-2 py-1 rounded-lg border border-purple-500/20">
                        <FlaskConical className="w-3.5 h-3.5" />
                        <span>+{q.reward.elixir}</span>
                      </span>
                    )}
                    {q.reward.wood && (
                      <span className="flex items-center gap-1 text-amber-600 bg-amber-950/50 px-2 py-1 rounded-lg border border-amber-700/20">
                        <Trees className="w-3.5 h-3.5" />
                        <span>+{q.reward.wood}</span>
                      </span>
                    )}
                    {q.reward.iron && (
                      <span className="flex items-center gap-1 text-slate-300 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
                        <Pickaxe className="w-3.5 h-3.5" />
                        <span>+{q.reward.iron}</span>
                      </span>
                    )}
                  </div>

                  {/* Claim Button */}
                  {q.claimed ? (
                    <div className="px-3 py-1.5 rounded-xl bg-slate-800/50 text-slate-500 text-xs font-bold text-center min-w-[90px]">
                      مكتمل
                    </div>
                  ) : isCompleted ? (
                    <button
                      onClick={() => claimQuestReward(q.id)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 font-black text-xs hover:brightness-110 active:scale-95 shadow-lg shadow-amber-500/30 flex items-center gap-1.5 cursor-pointer animate-pulse"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>استلام</span>
                    </button>
                  ) : (
                    <div className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold text-center min-w-[90px]">
                      قيد الإنجاز
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
