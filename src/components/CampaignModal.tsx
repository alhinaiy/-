import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { sounds } from '../audio/soundEffects';
import {
  X,
  Swords,
  Star,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Award,
  ChevronLeft,
  Flame,
  Shield,
  Coins,
  FlaskConical,
  Gem,
  Sparkles,
} from 'lucide-react';

export interface CampaignLevelDef {
  id: number;
  titleAr: string;
  subtitleAr: string;
  storyAr: string;
  challengeAr: string;
  isRestrictedHeroes?: boolean;
  enemyThLevel: number;
  placeId: string;
  placeNameAr: string;
  rewards: {
    gold: number;
    elixir: number;
    iron?: number;
    gems: number;
  };
  bgGradient: string;
  icon: string;
}

export const CAMPAIGN_LEVELS: CampaignLevelDef[] = [
  {
    id: 1,
    titleAr: 'المرحلة 1: بوابة الصحراء',
    subtitleAr: 'معركة الاستطلاع الأولى',
    storyAr: 'خط الدفاع الخارجي لحلف المتمردين في الرمال المتحركة. اختبر قواتك الأساسية في اختراق التحصينات الأولى.',
    challengeAr: 'لا يوجد قيود - معركة تمهيدية مفتوحة لكل القوات والأبطال.',
    isRestrictedHeroes: false,
    enemyThLevel: 2,
    placeId: 'place_desert_gate',
    placeNameAr: 'بوابة الصحراء الغربية',
    rewards: { gold: 12000, elixir: 12000, gems: 15 },
    bgGradient: 'from-amber-950/60 to-slate-900/90',
    icon: '🏜️',
  },
  {
    id: 2,
    titleAr: 'المرحلة 2: واحة الظلال',
    subtitleAr: 'حصار الآبار الحيوية',
    storyAr: 'منجم مائي استراتيجي محمي بأبراج الرماة المترابطة. قطع إمدادات العدو هو مفتاح السيطرة على الإقليم.',
    challengeAr: 'أبراج الرماة تطلق السهام بنمط ناري متسارع بنسبة 20%.',
    isRestrictedHeroes: false,
    enemyThLevel: 3,
    placeId: 'place_oasis_shadows',
    placeNameAr: 'واحة الظلال العميقة',
    rewards: { gold: 20000, elixir: 20000, gems: 20 },
    bgGradient: 'from-teal-950/60 to-slate-900/90',
    icon: '🌴',
  },
  {
    id: 3,
    titleAr: 'المرحلة 3: حصن الجرانيت',
    subtitleAr: 'اختراق الجدران الصخرية',
    storyAr: 'أسوار صخرية مزدوجة ومدافع ثقيلة تحرس مخازن الحديد الملكية. جهّز محطمي الأسوار والآلات الثقيلة.',
    challengeAr: 'نقاط تحمل الأسوار الجرانيتية مضاعفة؛ ركّز على نيران المدافع.',
    isRestrictedHeroes: false,
    enemyThLevel: 4,
    placeId: 'place_granite_fort',
    placeNameAr: 'حصن الجرانيت الأسود',
    rewards: { gold: 35000, elixir: 25000, iron: 15000, gems: 25 },
    bgGradient: 'from-stone-900/80 to-slate-950/90',
    icon: '🪨',
  },
  {
    id: 4,
    titleAr: 'المرحلة 4: مستنقع الأفاعي',
    subtitleAr: 'الزحف وسط الأوحال',
    storyAr: 'أمطار غزيرة ومستنقع موحل يعيق خطى المشاة، وتمركز خفي لقذائف الهاون داخل الجزيرة الوسطى.',
    challengeAr: 'طقس ممطر وموحل يبطئ سرعة حركة المشاة بنسبة 25%.',
    isRestrictedHeroes: false,
    enemyThLevel: 5,
    placeId: 'place_serpent_swamp',
    placeNameAr: 'مستنقع الأفاعي المظلم',
    rewards: { gold: 48000, elixir: 48000, iron: 20000, gems: 30 },
    bgGradient: 'from-emerald-950/60 to-slate-900/90',
    icon: '🌧️',
  },
  {
    id: 5,
    titleAr: 'المرحلة 5: ممر النار - حظر الأبطال',
    subtitleAr: 'امتحان الشجاعة الميداني',
    storyAr: 'حقل طاقي ملتهب يمنع الأبطال الخالدين من التدخل. النصر يعتمد كلياً على انضباط جيشك وتكتيك تعاويذك.',
    challengeAr: '⚠️ الأبطال محظورون في هذه المرحلة! الاعتماد فقط على القوات والتعاويذ وآلات الحصار.',
    isRestrictedHeroes: true,
    enemyThLevel: 6,
    placeId: 'place_fire_pass',
    placeNameAr: 'ممر النار الملتهب',
    rewards: { gold: 75000, elixir: 75000, iron: 35000, gems: 50 },
    bgGradient: 'from-red-950/70 to-slate-900/90',
    icon: '🔥',
  },
  {
    id: 6,
    titleAr: 'المرحلة 6: مرتفعات الضباب',
    subtitleAr: 'قتال في الرؤية المحجوبة',
    storyAr: 'قمم جبلية يلفها ضباب كثيف، مما يقلص مدى رؤية القوات ويخفي أفخاخ المتفجرات في الممرات الضيقة.',
    challengeAr: 'ضباب يحجب مدى الأبراج والقوات بنسبة 30% مع فخاخ أرضية فتاكة.',
    isRestrictedHeroes: false,
    enemyThLevel: 7,
    placeId: 'place_mist_highlands',
    placeNameAr: 'مرتفعات الضباب الأبدي',
    rewards: { gold: 90000, elixir: 70000, iron: 45000, gems: 60 },
    bgGradient: 'from-slate-900/80 to-blue-950/70',
    icon: '🌫️',
  },
  {
    id: 7,
    titleAr: 'المرحلة 7: قلعة الفولاذ - قبة الدفاع الجوي',
    subtitleAr: 'جحيم الطيران الحربي',
    storyAr: 'معقل حربي متطور محاط بشبكة دفاع جوي ثلاثية وبطاريات صواريخ لا ترحم أي كائن يطير في أجوائها.',
    challengeAr: 'الدفاعات الجوية شديدة الكثافة، القوات البرية وآلات الحصار هي الخيار الأكثر أماناً.',
    isRestrictedHeroes: false,
    enemyThLevel: 8,
    placeId: 'place_steel_citadel',
    placeNameAr: 'قلعة الفولاذ المسلح',
    rewards: { gold: 120000, elixir: 110000, iron: 60000, gems: 75 },
    bgGradient: 'from-zinc-900/80 to-slate-950/90',
    icon: '⚙️',
  },
  {
    id: 8,
    titleAr: 'المرحلة 8: جمر التنين الأسود',
    subtitleAr: 'حمم البركان الثائر',
    storyAr: 'قاعدة بركانية مجهزة بأبراج النار الحارقة (Inferno Towers) التي تذيب أقوى العمالقة ومدرعات الحصار.',
    challengeAr: 'نيران مستمرة ترفع حرارة ساحة المعركة؛ استخدم تعاويذ التجميد بحكمة.',
    isRestrictedHeroes: false,
    enemyThLevel: 9,
    placeId: 'place_dragon_embers',
    placeNameAr: 'جمر التنين الأسود',
    rewards: { gold: 160000, elixir: 140000, iron: 80000, gems: 90 },
    bgGradient: 'from-orange-950/70 to-slate-950/90',
    icon: '🐲',
  },
  {
    id: 9,
    titleAr: 'المرحلة 9: عرين الصقيع الأبدي',
    subtitleAr: 'صقيع يجمّد العظام',
    storyAr: 'معقل متجمد في أقصى الشمال، تغطيه الثلوج وتديره نخبة الحرس الجليدي المحصنة بأحدث التقنيات الدفاعية.',
    challengeAr: 'عاصفة ثلجية ترفع مقاومة مباني العدو بنسبة 25% ضد الأضرار العادية.',
    isRestrictedHeroes: false,
    enemyThLevel: 10,
    placeId: 'place_frost_lair',
    placeNameAr: 'عرين الصقيع الأبدي',
    rewards: { gold: 210000, elixir: 210000, iron: 100000, gems: 120 },
    bgGradient: 'from-sky-950/70 to-slate-950/90',
    icon: '❄️',
  },
  {
    id: 10,
    titleAr: 'المرحلة 10: معركة الملوك الخالدين',
    subtitleAr: 'معركة الحسم الإمبراطورية الكبرى',
    storyAr: 'عاصمة الحلف الإمبراطوري المحمية بـ 55 مبنى ونواة دفاعية مركزية وقاعة قيادة جبارة. أسقط العاصمة وتوّج ملكاً للكتائب!',
    challengeAr: 'أقصى تحدٍ استراتيجي: قاعة قيادة مستوى 12 وحامية نخبة كاملة ونيران دفاعية متقاطعة.',
    isRestrictedHeroes: false,
    enemyThLevel: 12,
    placeId: 'place_immortal_kings',
    placeNameAr: 'معقل الملوك الخالدين',
    rewards: { gold: 350000, elixir: 350000, iron: 150000, gems: 200 },
    bgGradient: 'from-amber-900/80 via-slate-950 to-amber-950/80',
    icon: '👑',
  },
];

export const CampaignModal: React.FC = () => {
  const { campaignProgress, startCampaignBattle, closeModal } = useGameStore();
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);

  const selectedDef = CAMPAIGN_LEVELS.find((lvl) => lvl.id === selectedLevelId) || CAMPAIGN_LEVELS[0];
  const progressInfo = campaignProgress[selectedDef.id] || { stars: 0, completed: false, highDestruction: 0 };

  // Calculate total campaign stars
  const totalStarsEarned = Object.values(campaignProgress).reduce((acc, p) => acc + (p?.stars || 0), 0);
  const maxPossibleStars = CAMPAIGN_LEVELS.length * 3;

  const isLevelUnlocked = (levelId: number) => {
    if (levelId === 1) return true;
    const prev = campaignProgress[levelId - 1];
    return !!prev && prev.completed;
  };

  const handleStartBattle = (level: CampaignLevelDef) => {
    if (!isLevelUnlocked(level.id)) {
      sounds.playError();
      return;
    }
    sounds.playHorn();
    startCampaignBattle(level.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200" dir="rtl">
      <div className="w-full max-w-5xl bg-[#0B0E14] border-2 border-amber-500/50 rounded-3xl p-5 shadow-2xl flex flex-col gap-4 max-h-[92vh] overflow-hidden text-white font-sans">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-black shadow-lg">
              <Swords className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-amber-300">حملة حرب الكتائب (Campaign Story)</h2>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  10 مراحل ملحمية
                </span>
              </div>
              <p className="text-xs text-slate-400">
                أخضع قلاع المتمردين، افتح الفصول القصصية، وانل غنائم الذهب والإكسير والجواهر الملكية
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Total Stars Pill */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 border border-amber-500/30 px-3 py-1.5 rounded-xl shadow">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs font-mono font-bold text-amber-200">
                {totalStarsEarned} / {maxPossibleStars} نجمة
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                sounds.playClick();
                closeModal();
              }}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2-Column Layout: Left Level Roster & Right Level Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 overflow-hidden min-h-0">
          {/* Levels Roster List (Scrollable) */}
          <div className="md:col-span-5 overflow-y-auto space-y-2 pr-1 max-h-[62vh]">
            {CAMPAIGN_LEVELS.map((lvl) => {
              const isSelected = lvl.id === selectedLevelId;
              const unlocked = isLevelUnlocked(lvl.id);
              const p = campaignProgress[lvl.id] || { stars: 0, completed: false, highDestruction: 0 };

              return (
                <div
                  key={lvl.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedLevelId(lvl.id);
                  }}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-500 shadow-lg scale-[1.01]'
                      : unlocked
                      ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                      : 'bg-slate-950/60 border-slate-900 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center text-xl shadow">
                      {lvl.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-100">{lvl.titleAr}</span>
                        {!unlocked && <Lock className="w-3 h-3 text-red-400" />}
                      </div>
                      <p className="text-[10px] text-slate-400">{lvl.subtitleAr}</p>
                    </div>
                  </div>

                  {/* Stars Status */}
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          p.stars >= starIdx
                            ? 'fill-amber-400 text-amber-400 drop-shadow'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Level Briefing & Attack Card */}
          <div className="md:col-span-7 bg-gradient-to-b from-slate-900/90 to-[#0B0E14] border border-amber-500/40 rounded-2xl p-4 shadow-xl flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              {/* Level Banner & Title */}
              <div className="flex items-start justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow">
                    {selectedDef.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-black text-amber-200">{selectedDef.titleAr}</h3>
                    <p className="text-xs text-amber-400/90 font-bold">{selectedDef.subtitleAr}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">الموقع: {selectedDef.placeNameAr} (قاعة قيادة مستوى {selectedDef.enemyThLevel})</p>
                  </div>
                </div>

                {/* Stars earned badge */}
                <div className="flex items-center gap-1 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-amber-500/30">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        progressInfo.stars >= s
                          ? 'fill-amber-400 text-amber-400 drop-shadow'
                          : 'text-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Story Narrative */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                <div className="text-[10px] text-amber-400/80 font-bold mb-1">التقرير الاستخباراتي والقصة:</div>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedDef.storyAr}</p>
              </div>

              {/* Tactical Challenge Box */}
              <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                selectedDef.isRestrictedHeroes
                  ? 'bg-red-950/40 border-red-500/40 text-red-200'
                  : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
              }`}>
                {selectedDef.isRestrictedHeroes ? (
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                ) : (
                  <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-bold mb-0.5">
                    {selectedDef.isRestrictedHeroes ? 'قيد خاص للمرحلة:' : 'التحدي التكتيكي:'}
                  </div>
                  <div className="text-[11px] leading-snug opacity-90">{selectedDef.challengeAr}</div>
                </div>
              </div>

              {/* Guaranteed Victory Loot */}
              <div>
                <div className="text-[11px] text-slate-400 font-bold mb-2">غنائم النصر المؤزر:</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-amber-500/20 flex items-center gap-2">
                    <span className="text-base">🪙</span>
                    <div>
                      <div className="text-[9px] text-amber-400 font-bold">ذهب</div>
                      <div className="text-xs font-mono font-bold text-white">+{selectedDef.rewards.gold.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="bg-slate-900/80 p-2 rounded-xl border border-purple-500/20 flex items-center gap-2">
                    <span className="text-base">🧪</span>
                    <div>
                      <div className="text-[9px] text-purple-400 font-bold">إكسير</div>
                      <div className="text-xs font-mono font-bold text-white">+{selectedDef.rewards.elixir.toLocaleString()}</div>
                    </div>
                  </div>

                  {selectedDef.rewards.iron && (
                    <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-500/20 flex items-center gap-2">
                      <span className="text-base">🔩</span>
                      <div>
                        <div className="text-[9px] text-slate-300 font-bold">حديد</div>
                        <div className="text-xs font-mono font-bold text-white">+{selectedDef.rewards.iron.toLocaleString()}</div>
                      </div>
                    </div>
                  )}

                  <div className="bg-slate-900/80 p-2 rounded-xl border border-emerald-500/20 flex items-center gap-2">
                    <span className="text-base">💎</span>
                    <div>
                      <div className="text-[9px] text-emerald-400 font-bold">جواهر</div>
                      <div className="text-xs font-mono font-bold text-emerald-200">+{selectedDef.rewards.gems}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Attack Button Action */}
            <div className="pt-4 border-t border-slate-800 mt-4">
              {isLevelUnlocked(selectedDef.id) ? (
                <button
                  onClick={() => handleStartBattle(selectedDef)}
                  className="w-full py-3 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:brightness-110 active:scale-[0.99] text-white font-black text-sm rounded-xl shadow-xl border border-red-400/50 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Swords className="w-5 h-5" />
                  <span>بدء هجوم الحملة على {selectedDef.titleAr}</span>
                </button>
              ) : (
                <div className="w-full py-3 bg-slate-900/80 text-slate-500 font-bold text-xs rounded-xl border border-slate-800 flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4 text-red-400" />
                  <span>المرحلة مقفلة - يجب إكمال المرحلة السابقة بنجمة واحدة على الأقل</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
