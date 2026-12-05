import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import { ALL_TROOPS } from '../../data/initialData';
import {
  X,
  Users,
  Shield,
  Swords,
  MessageSquare,
  Gift,
  Clock,
  Send,
  Plus,
  Star,
  Award,
  Crown,
  ChevronRight,
  Flame,
  CheckCircle2,
} from 'lucide-react';

export const ClanModal: React.FC = () => {
  const {
    clan,
    trainedTroops,
    resources,
    closeModal,
    sendClanMessage,
    requestClanDonation,
    donateClanTroop,
    createClan,
    promoteClanMember,
    kickClanMember,
    startClanWar,
    setActiveClanWarTargetBaseId,
    setTargetPlace,
    setScreen,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'chat' | 'war'>('profile');
  const [chatInput, setChatInput] = useState<string>('');
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showRequestModal, setShowRequestModal] = useState<boolean>(false);
  const [selectedTroopForRequest, setSelectedTroopForRequest] = useState<string>('swordsman');

  // Create clan form state
  const [newClanName, setNewClanName] = useState<string>('');
  const [newClanDesc, setNewClanDesc] = useState<string>('');
  const [newClanBadge, setNewClanBadge] = useState<string>('🦅');
  const [newClanColor, setNewClanColor] = useState<string>('#EF4444');
  const [newClanType, setNewClanType] = useState<'open' | 'invite_only' | 'closed'>('open');
  const [newClanMinTrophies, setNewClanMinTrophies] = useState<number>(1000);

  const BADGE_OPTIONS = ['🦅', '🛡️', '⚔️', '🦁', '👑', '🐉', '🏰', '⚡'];
  const COLOR_OPTIONS = ['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendClanMessage(chatInput.trim());
    setChatInput('');
    sounds.playClick();
  };

  const handleSendRequest = () => {
    const troop = ALL_TROOPS.find((t) => t.id === selectedTroopForRequest);
    const troopName = troop ? troop.nameAr : 'مقاتل بربري';
    requestClanDonation(troopName);
    setShowRequestModal(false);
    sounds.playDonation();
  };

  const handleCreateClanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClanName.trim()) return;
    const ok = createClan(
      newClanName.trim(),
      newClanDesc.trim() || 'تحالف أبطال حرب الكتائب الأوفياء.',
      newClanBadge,
      newClanColor,
      newClanType,
      newClanMinTrophies
    );
    if (ok) {
      setShowCreateModal(false);
    } else {
      sounds.playError();
    }
  };

  const handleAttackWarBase = (baseId: string) => {
    const targetBase = clan.war.enemyBases.find((b) => b.id === baseId);
    if (!targetBase) return;

    setActiveClanWarTargetBaseId(baseId);
    setTargetPlace({
      id: `clan_war_${baseId}`,
      nameAr: targetBase.name,
      category: 'battlefield',
      categoryAr: 'حرب العشائر 48 ساعة',
      descAr: `قاعدة حربية للعدو بمستوى قاعة ${targetBase.thLevel}. النصر يمنح نجوماً لتحالفك وغنائم لحسابك!`,
      tacticalAdvantageAr: `غنائم حرب التحالف: +${(targetBase.loot.gold || 100000).toLocaleString()} ذهب وإكسير!`,
      recommendedPower: targetBase.thLevel * 1000,
      lootReward: {
        gold: targetBase.loot.gold || 120000,
        elixir: targetBase.loot.elixir || 120000,
        iron: 60000,
        wood: 80000,
        gems: 10,
      },
      icon: '⚔️',
      unlockedAtTh: 1,
    });
    closeModal();
    setScreen('battle');
    sounds.playHorn();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in select-none font-sans dir-rtl" dir="rtl">
      <div className="relative w-full max-w-2xl bg-[#0B0E14] border border-amber-500/40 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg border border-white/20"
              style={{ backgroundColor: clan.badgeColor || '#EF4444' }}
            >
              {clan.badgeIcon || '🦅'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-amber-400">{clan.name}</h2>
                <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                  {clan.tag}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300 mt-0.5">
                <span>المستوى {clan.level}</span>
                <span>•</span>
                <span className="text-amber-300 font-bold">{clan.trophies} 🏆 كؤوس</span>
                <span>•</span>
                <span>{clan.membersCount}/{clan.maxMembers} عضو</span>
              </div>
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

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-3 p-1 bg-slate-900/80 rounded-2xl border border-slate-800">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('profile');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'profile'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>التحالف والأعضاء</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('chat');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'chat'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>الدردشة والتبرعات</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('war');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'war'
                ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>حرب الكتائب (48 س)</span>
          </button>
        </div>

        {/* Tab 1: Clan Profile & Members */}
        {activeTab === 'profile' && (
          <div className="flex-1 overflow-y-auto pr-1 mt-3 space-y-3">
            {/* Clan Banner & Description */}
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col gap-2">
              <p className="text-xs text-slate-300 leading-relaxed">{clan.description}</p>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                <span className="text-slate-400">
                  نوع التحالف: <span className="text-amber-400 font-bold">{clan.clanType === 'open' ? 'مفتوح للجميع' : 'بالدعوة فقط'}</span>
                </span>
                <span className="text-slate-400">
                  سلسلة انتصارات الحرب: <span className="text-emerald-400 font-bold">{clan.warWinStreak} متتالية 🔥</span>
                </span>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 hover:border-amber-400 text-[11px] text-amber-300 transition"
                >
                  تأسيس تحالف جديد
                </button>
              </div>
            </div>

            {/* Clan Castle Troops Storage */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/80 border border-blue-500/30 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span>قوات قلعة التحالف (Clan Castle Troops):</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  تشارك تلقائياً في الدفاع عن قريتك وتدعم هجماتك الحربية!
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-900/40 px-3 py-1 rounded-xl border border-blue-400/30 text-xs font-bold text-blue-300">
                <span>⚔️ {Object.values(clan.castleTroops || {}).reduce((a, b) => a + b, 0)}</span>
                <span className="text-slate-400">/{clan.maxCastleCapacity || 25} سعة</span>
              </div>
            </div>

            {/* Members Roster */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-1.5 px-1">
                <span>قائمة المحاربين ({clan.members.length})</span>
                <span>الكؤوس / التبرعات</span>
              </div>

              <div className="space-y-1.5">
                {clan.members.map((member) => (
                  <div
                    key={member.id}
                    className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 flex items-center justify-between transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-bold text-xs flex items-center justify-center border border-amber-500/30">
                        {member.level}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-200">{member.name}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                              member.role === 'قائد'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                : member.role === 'نائب قائد'
                                ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {member.role}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">تبرعات: {member.donations} جندي</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-xs font-bold text-amber-400 font-mono flex items-center gap-1">
                        <span>{member.trophies}</span>
                        <span>🏆</span>
                      </div>
                      {member.id !== 'me' && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => promoteClanMember(member.id)}
                            title="ترقية الرتبة"
                            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-amber-300 text-[10px]"
                          >
                            ⭐
                          </button>
                          <button
                            onClick={() => kickClanMember(member.id)}
                            title="طرد من التحالف"
                            className="p-1 rounded bg-red-950/50 text-red-400 hover:bg-red-900 text-[10px]"
                          >
                            ❌
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Chat & Troop Donations */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col mt-3 overflow-hidden">
            {/* Top Action: Request Troops */}
            <div className="flex items-center justify-between p-2.5 bg-slate-900/80 rounded-2xl border border-slate-800 mb-2">
              <div className="flex items-center gap-2 text-xs">
                <Gift className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">هل تحتاج دعماً لقاعدتك؟</span>
              </div>
              <button
                onClick={() => setShowRequestModal(true)}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold hover:brightness-110 active:scale-95 shadow transition flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>طلب دعم قوات</span>
              </button>
            </div>

            {/* Chat Feed */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 p-2 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              {clan.chat.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-2xl border transition ${
                    msg.isDonationRequest
                      ? 'bg-gradient-to-r from-amber-950/40 to-slate-900 border-amber-500/40 shadow'
                      : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-amber-300">{msg.sender}</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-slate-800 rounded text-slate-400">{msg.role}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">{msg.time}</span>
                  </div>

                  <p className="text-xs text-slate-200 leading-normal">{msg.message}</p>

                  {/* Donation Card */}
                  {msg.isDonationRequest && (
                    <div className="mt-2 pt-2 border-t border-amber-500/20 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-300">
                          المطلوب: <span className="font-bold text-amber-400">{msg.troopRequested}</span>
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                          {msg.donatedCount || 0}/{msg.maxDonations || 5} تم تبرعها
                        </span>
                      </div>

                      {/* Donate Buttons for each available troop */}
                      <div className="flex items-center gap-1">
                        {ALL_TROOPS.slice(0, 3).map((troop) => {
                          const available = trainedTroops[troop.id] || 0;
                          return (
                            <button
                              key={troop.id}
                              disabled={available <= 0}
                              onClick={() => donateClanTroop(msg.id, troop.id)}
                              className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition flex items-center gap-1 ${
                                available > 0
                                  ? 'bg-amber-500 text-slate-950 border-amber-300 hover:brightness-110 active:scale-95 cursor-pointer'
                                  : 'bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed opacity-40'
                              }`}
                              title={`تبرع بـ ${troop.nameAr} (+400 ذهب وXP)`}
                            >
                              <span>{troop.icon}</span>
                              <span>تبرع</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Chat Input Form */}
            <form onSubmit={handleSendMessage} className="mt-2 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="اكتب رسالة لأعضاء التحالف..."
                className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:brightness-110 transition active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Clan Wars 48-Hour Map */}
        {activeTab === 'war' && (
          <div className="flex-1 overflow-y-auto pr-1 mt-3 space-y-3">
            {/* War Status Header Banner */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-red-950/70 via-slate-900 to-amber-950/70 border border-red-500/40 shadow-xl flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-red-500 animate-bounce" />
                  <span className="text-sm font-black text-red-300">حرب الكتائب الكبرى (48 ساعة)</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  ضد: <span className="font-bold text-amber-300">{clan.war.enemyClanName}</span> ({clan.war.enemyClanTag})
                </div>
              </div>

              {/* Score Stars */}
              <div className="flex items-center gap-4 bg-slate-950/80 px-4 py-2 rounded-xl border border-amber-500/30">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400">كتائبنا</div>
                  <div className="text-base font-black text-amber-400">{clan.war.ourStars} ⭐</div>
                </div>
                <div className="text-slate-600 font-bold text-sm">VS</div>
                <div className="text-center">
                  <div className="text-[10px] text-slate-400">العدو</div>
                  <div className="text-base font-black text-red-400">{clan.war.enemyStars} ⭐</div>
                </div>
              </div>
            </div>

            {/* War Countdown & Attack Quota */}
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>متبقي على نهاية الحرب: {clan.war.hoursRemaining} ساعة</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2 text-slate-300">
                <Swords className="w-4 h-4 text-red-400" />
                <span>هجماتك المتبقية: {clan.war.attacksRemaining}/{clan.war.maxAttacks}</span>
              </div>
            </div>

            {/* Enemy Bases List on War Map */}
            <div>
              <div className="text-xs font-bold text-slate-400 mb-2 px-1">
                قواعد العدو المتاحة للهجوم (كل هجوم يسجل نجوماً ودماراً لتحالفك):
              </div>

              <div className="space-y-2">
                {clan.war.enemyBases.map((base, idx) => (
                  <div
                    key={base.id}
                    className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-red-500/40 flex items-center justify-between transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-red-950 text-red-400 font-black text-sm flex items-center justify-center border border-red-800">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-200">{base.name}</h4>
                          <span className="text-[10px] px-1.5 py-0.2 bg-amber-500/20 text-amber-300 rounded font-bold border border-amber-500/30">
                            قاعة {base.thLevel}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {base.starsEarned > 0 ? (
                            <span className="text-amber-400 font-bold">
                              أفضل هجوم: {base.starsEarned}⭐ ({base.destruction}%) بواسطة {base.attackerName}
                            </span>
                          ) : (
                            <span className="text-slate-500">لم تُهاجم بعد</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAttackWarBase(base.id)}
                      disabled={clan.war.attacksRemaining <= 0}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                        clan.war.attacksRemaining > 0
                          ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white hover:brightness-110 active:scale-95 shadow-lg cursor-pointer'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <Swords className="w-3.5 h-3.5" />
                      <span>هجوم على القاعدة</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {!clan.war.isActive && (
              <button
                onClick={startClanWar}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white font-black text-sm hover:brightness-110 active:scale-98 shadow-xl transition"
              >
                بدء حرب كتائب جديدة (48 ساعة) ⚔️
              </button>
            )}
          </div>
        )}

        {/* Modal: Request Troops Selection */}
        {showRequestModal && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
            <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
                <h3 className="font-bold text-sm text-emerald-400 flex items-center gap-1.5">
                  <Gift className="w-4 h-4" />
                  <span>طلب قوات دعم من التحالف</span>
                </h3>
                <button onClick={() => setShowRequestModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {ALL_TROOPS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTroopForRequest(t.id)}
                    className={`p-2 rounded-xl border flex items-center gap-2 transition ${
                      selectedTroopForRequest === t.id
                        ? 'border-emerald-400 bg-emerald-950/60 shadow text-emerald-300'
                        : 'border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xl">{t.icon}</span>
                    <span className="text-xs font-bold truncate">{t.nameAr}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleSendRequest}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs hover:brightness-110 active:scale-98 shadow transition"
              >
                إرسال الطلب في شات التحالف
              </button>
            </div>
          </div>
        )}

        {/* Modal: Create Clan Form */}
        {showCreateModal && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
            <form onSubmit={handleCreateClanSubmit} className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="font-bold text-sm text-amber-400 flex items-center gap-1.5">
                  <Crown className="w-4 h-4" />
                  <span>تأسيس تحالف جديد (1,000 ذهب)</span>
                </h3>
                <button type="button" onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">اسم التحالف:</label>
                <input
                  type="text"
                  required
                  value={newClanName}
                  onChange={(e) => setNewClanName(e.target.value)}
                  placeholder="مثال: كتائب الفاتحين"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">الوصف:</label>
                <textarea
                  rows={2}
                  value={newClanDesc}
                  onChange={(e) => setNewClanDesc(e.target.value)}
                  placeholder="وصف وأهداف التحالف..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Badge Selection */}
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">الشعار واللون:</label>
                <div className="flex items-center gap-1.5 mb-2 overflow-x-auto pb-1">
                  {BADGE_OPTIONS.map((badge) => (
                    <button
                      type="button"
                      key={badge}
                      onClick={() => setNewClanBadge(badge)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-base border transition ${
                        newClanBadge === badge ? 'border-amber-400 bg-amber-500/20 scale-110' : 'border-slate-800 bg-slate-950'
                      }`}
                    >
                      {badge}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {COLOR_OPTIONS.map((col) => (
                    <button
                      type="button"
                      key={col}
                      onClick={() => setNewClanColor(col)}
                      className={`w-6 h-6 rounded-full border-2 transition ${
                        newClanColor === col ? 'border-white scale-125' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={resources.gold < 1000}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition ${
                  resources.gold >= 1000
                    ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 hover:brightness-110 active:scale-98 shadow'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                تأكيد التأسيس (1,000 ذهب)
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
