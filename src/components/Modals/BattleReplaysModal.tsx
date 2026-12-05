import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  History,
  Star,
  Play,
  Coins,
  FlaskConical,
  Clock,
  Shield,
} from 'lucide-react';

export const BattleReplaysModal: React.FC = () => {
  const { battleReplays, closeModal, setScreen } = useGameStore();

  const handleWatchReplay = () => {
    sounds.playHorn();
    closeModal();
    setScreen('battle');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl" dir="rtl">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-amber-300">سجل المعارك والإعادة التكتيكية</h2>
              <p className="text-xs text-slate-400">مراجعة نتائج الهجمات السابقة ومشاهدة الإعادات</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Replays List */}
        <div className="overflow-y-auto space-y-2.5 my-3 pr-1 max-h-[60vh]">
          {battleReplays.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              <History className="w-10 h-10 mx-auto mb-2 text-slate-600" />
              <p>لم تخض معارك بعد. افتح الخريطة وشن هجومك الأول!</p>
            </div>
          ) : (
            battleReplays.map((rep) => (
              <div
                key={rep.id}
                className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 flex items-center justify-between hover:border-slate-600 transition"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white">{rep.targetPlaceName}</span>
                    <span className="text-[10px] text-slate-400">{rep.date}</span>
                  </div>
                  <div className="flex items-center gap-1 my-1">
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          rep.stars >= starIdx ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-amber-300 mr-1.5">
                      {rep.destruction}% دمار
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <span className="text-amber-400">+{rep.lootGained.gold || 0} ذهب</span>
                    <span className="text-purple-400">+{rep.lootGained.elixir || 0} إكسير</span>
                  </div>
                </div>

                <button
                  onClick={handleWatchReplay}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 font-bold text-xs flex items-center gap-1 shadow hover:brightness-110 active:scale-95 transition"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>إعادة</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
