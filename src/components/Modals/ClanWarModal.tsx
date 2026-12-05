import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Users,
  Swords,
  Shield,
  Star,
  Send,
  MessageSquare,
  Gift,
  Coins,
  FlaskConical,
  Pickaxe,
  Clock,
  ChevronLeft,
} from 'lucide-react';

export const ClanWarModal: React.FC = () => {
  const {
    clan,
    setTargetPlace,
    setScreen,
    setActiveClanWarTargetBaseId,
    sendClanMessage,
    requestClanDonation,
    donateClanTroops,
    closeModal,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'war' | 'chat' | 'members'>('war');
  const [chatInput, setChatInput] = useState<string>('');

  const war = clan.war;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendClanMessage(chatInput.trim());
    setChatInput('');
    sounds.playClick();
  };

  const handleRequestDonation = () => {
    requestClanDonation('البيكا الحديدي والتنين الناري');
    sounds.playHorn();
  };

  const handleAttackEnemyBase = (baseId: string) => {
    if (war.attacksRemaining <= 0) {
      sounds.playError();
      return;
    }
    setActiveClanWarTargetBaseId(baseId);
    sounds.playHorn();
    closeModal();
    setScreen('battle');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl" dir="rtl">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center font-black text-lg shadow">
              🛡️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-lg text-amber-300">{clan.name}</h2>
                <span className="text-[10px] text-slate-400 font-mono">{clan.tag}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  مستوى {clan.level}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                سلسلة انتصارات الحرب: <span className="text-amber-400 font-bold">{clan.warWinStreak} انتصارات متتالية</span>
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clan Treasury Banner */}
        <div className="grid grid-cols-3 gap-2 my-2 p-2 bg-slate-950/60 rounded-xl border border-slate-800 text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-amber-400 font-bold">
            <Coins className="w-4 h-4" />
            <span>خزينة الذهب: {clan.treasury.gold?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-purple-400 font-bold">
            <FlaskConical className="w-4 h-4" />
            <span>خزينة الإكسير: {clan.treasury.elixir?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-300 font-bold">
            <Pickaxe className="w-4 h-4" />
            <span>خزينة الحديد: {clan.treasury.iron?.toLocaleString()}</span>
          </div>
        </div>

        {/* Tabs: War Map / Chat / Members */}
        <div className="flex gap-2 my-2">
          <button
            onClick={() => setActiveTab('war')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'war'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>خريطة حرب العشائر</span>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'chat'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>شات القبيلة والدعم</span>
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'members'
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>المحاربون ({clan.members.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto pr-1 my-2 flex-1">
          {activeTab === 'war' && (
            <div className="flex flex-col gap-3">
              {/* Live War Scoreboard */}
              <div className="bg-gradient-to-r from-red-950/60 via-slate-900 to-slate-900 border border-red-500/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-right">
                    <div className="font-extrabold text-sm text-red-400">{clan.name}</div>
                    <div className="text-2xl font-black text-white mt-1 flex items-center gap-1">
                      <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                      <span>{war.ourStars}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="px-3 py-1 rounded-full bg-red-600/30 text-red-300 border border-red-500/40 text-xs font-bold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>متبقي {war.hoursRemaining} ساعات</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">يوم الحرب الفعلي</div>
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-sm text-slate-400">{war.enemyClanName}</div>
                    <div className="text-2xl font-black text-white mt-1 flex items-center justify-end gap-1">
                      <span>{war.enemyStars}</span>
                      <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                  <span className="text-slate-400">
                    هجماتك المتبقية:{' '}
                    <span className="font-extrabold text-amber-400">
                      {war.attacksRemaining}/{war.maxAttacks} هجمات
                    </span>
                  </span>
                  <span className="text-emerald-400 font-bold">مكافأة النصر: +500K من كل مورد</span>
                </div>
              </div>

              {/* Enemy Bases List (Bases 1 to 5) */}
              <div className="flex flex-col gap-2">
                <h4 className="text-xs font-bold text-slate-400 px-1">قواعد الخصم المستهدفة</h4>
                {war.enemyBases.map((base, idx) => (
                  <div
                    key={base.id}
                    className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3 flex items-center justify-between hover:border-slate-600 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-xs text-amber-400">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-white">{base.name}</span>
                          <span className="text-[10px] text-slate-400">(قاعة {base.thLevel})</span>
                        </div>
                        {base.attackerName ? (
                          <div className="text-[10px] text-emerald-400 mt-0.5">
                            تم الهجوم بواسطة {base.attackerName} ({base.destruction}%)
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-500 mt-0.5">لم يتم الهجوم عليها بعد</div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Stars Earned */}
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              base.starsEarned >= starIdx
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-700'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={() => handleAttackEnemyBase(base.id)}
                        disabled={war.attacksRemaining <= 0}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
                          war.attacksRemaining > 0
                            ? 'bg-gradient-to-r from-red-600 to-amber-600 hover:brightness-110 active:scale-95 text-white shadow'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        هجوم
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="flex flex-col h-80 justify-between">
              {/* Message List */}
              <div className="overflow-y-auto space-y-2 pr-1 mb-2">
                {clan.chat.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-300">
                        <span>{msg.sender}</span>
                        <span className="text-[10px] font-normal text-slate-400">({msg.role})</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{msg.time}</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed">{msg.message}</p>

                    {msg.isDonationRequest && (
                      <div className="mt-2 pt-2 border-t border-slate-700/50 flex items-center justify-between">
                        <span className="text-[11px] text-blue-400">
                          تم التبرع بـ {msg.donatedCount || 0} جنود
                        </span>
                        <button
                          onClick={() => {
                            donateClanTroops(msg.id);
                            sounds.playCollect();
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition flex items-center gap-1"
                        >
                          <Gift className="w-3 h-3" />
                          <span>تبرع بقوات</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chat Input & Donation Request button */}
              <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={handleRequestDonation}
                  className="w-full py-1.5 rounded-lg bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-bold hover:bg-blue-900/60 transition flex items-center justify-center gap-1.5"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>طلب دعم عسكري من أعضاء التحالف</span>
                </button>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="اكتب رسالة لأعضاء التحالف..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <div className="flex flex-col gap-2">
              {clan.members.map((member) => (
                <div
                  key={member.id}
                  className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center font-bold text-xs text-amber-400">
                      {member.level}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-white">{member.name}</div>
                      <div className="text-[10px] text-amber-400 font-semibold">{member.role}</div>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <div className="text-amber-300 font-bold">{member.trophies} كؤوس 🏆</div>
                    <div className="text-[10px] text-slate-400">تبرعات: {member.donations}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
