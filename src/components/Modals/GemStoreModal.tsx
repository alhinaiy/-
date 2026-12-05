import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Gem,
  Palette,
  Shield,
  Zap,
  Check,
  Sparkles,
  Hammer,
  Crown,
  Lock,
} from 'lucide-react';

export const GemStoreModal: React.FC = () => {
  const {
    resources,
    skins,
    buildersTotal,
    closeModal,
    unlockSkin,
    equipSkin,
    buyShieldWithGems,
    buyResourceBooster,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'skins' | 'services'>('skins');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'townhall' | 'hero'>('all');

  const filteredSkins = skins.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  const handleBuyOrEquipSkin = (skinId: string) => {
    const skin = skins.find((s) => s.id === skinId);
    if (!skin) return;

    if (skin.unlocked) {
      equipSkin(skinId);
      sounds.playClick();
    } else {
      if (resources.gems < skin.costGems) {
        sounds.playError();
        return;
      }
      unlockSkin(skinId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in select-none font-sans dir-rtl" dir="rtl">
      <div className="relative w-full max-w-2xl bg-[#0B0E14] border border-emerald-500/40 rounded-3xl p-5 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
              <Gem className="w-6 h-6 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-emerald-400">متجر الجواهر والسكنات</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  مجاني 100%
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                جواهرك المكتسبة من إزالة الصخور والأشجار والمهام: <span className="font-bold text-emerald-300">{resources.gems} 💎</span>
              </p>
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
              setActiveTab('skins');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'skins'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>السكنات التجميلية (Skins)</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('services');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              activeTab === 'services'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>الدروع والمسرعات</span>
          </button>
        </div>

        {/* Tab 1: Skins Store */}
        {activeTab === 'skins' && (
          <div className="flex-1 flex flex-col overflow-hidden mt-3">
            {/* Filter Pills */}
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                الكل
              </button>
              <button
                onClick={() => setSelectedCategory('townhall')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  selectedCategory === 'townhall'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                قاعة القيادة
              </button>
              <button
                onClick={() => setSelectedCategory('hero')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  selectedCategory === 'hero'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                الأبطال الأسطوريين
              </button>
            </div>

            {/* Skins Grid */}
            <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredSkins.map((skin) => (
                <div
                  key={skin.id}
                  className={`p-3.5 rounded-2xl border transition flex flex-col justify-between ${
                    skin.active
                      ? 'bg-slate-900/90 border-emerald-400 shadow-lg shadow-emerald-500/10'
                      : skin.unlocked
                      ? 'bg-slate-900/70 border-slate-700 hover:border-slate-500'
                      : 'bg-slate-950/60 border-slate-800/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow"
                          style={{ backgroundColor: `${skin.previewColor}30`, borderColor: skin.previewColor }}
                        >
                          {skin.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-slate-100">{skin.nameAr}</h4>
                          <span className="text-[10px] text-slate-400">
                            {skin.category === 'townhall' ? 'سكن قاعة القيادة' : 'سكن بطل'}
                          </span>
                        </div>
                      </div>

                      {skin.active && (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/40 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>مفعل</span>
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                      {skin.descriptionAr}
                    </p>
                  </div>

                  <button
                    onClick={() => handleBuyOrEquipSkin(skin.id)}
                    disabled={!skin.unlocked && resources.gems < skin.costGems}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      skin.active
                        ? 'bg-slate-800 text-slate-400 cursor-default'
                        : skin.unlocked
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500 active:scale-95 shadow cursor-pointer'
                        : resources.gems >= skin.costGems
                        ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 hover:brightness-110 active:scale-95 shadow cursor-pointer'
                        : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                    }`}
                  >
                    {skin.active ? (
                      <span>مفعل حالياً</span>
                    ) : skin.unlocked ? (
                      <span>ارتداء وتفعيل</span>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>فتح السكن ({skin.costGems} 💎)</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Boosters & Builders */}
        {activeTab === 'services' && (
          <div className="flex-1 overflow-y-auto pr-1 mt-3 space-y-3">
            {/* 10 Free Builders Notice */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400 flex items-center justify-center text-blue-300">
                  <Hammer className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-blue-300">10 بنّاؤون مجاناً للجميع</h4>
                  <p className="text-[11px] text-slate-400">
                    قريتك مجهزة بـ 10 بنّائين مجاناً منذ البداية لتسريع البناء والترقيات!
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950 px-2.5 py-1 rounded-xl border border-blue-500/30">
                10/10 متوفر
              </span>
            </div>

            {/* 24-Hour Shield */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-400 flex items-center justify-center text-emerald-300">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">درع حماية فوري (24 ساعة)</h4>
                  <p className="text-[11px] text-slate-400">
                    يحمي قريتك من جميع هجمات وغارات اللاعبين لمدة يوم كامل.
                  </p>
                </div>
              </div>
              <button
                onClick={() => buyShieldWithGems(24, 100)}
                disabled={resources.gems < 100}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  resources.gems >= 100
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:brightness-110 active:scale-95 shadow cursor-pointer'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <Gem className="w-3.5 h-3.5" />
                <span>100 💎</span>
              </button>
            </div>

            {/* 7-Day Shield */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-400 flex items-center justify-center text-emerald-300">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">درع حماية ملكي (7 أيام)</h4>
                  <p className="text-[11px] text-slate-400">
                    أسبوع كامل من الحماية المطلقة لقريتك ومخازنك ضد أي هجوم.
                  </p>
                </div>
              </div>
              <button
                onClick={() => buyShieldWithGems(168, 350)}
                disabled={resources.gems < 350}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  resources.gems >= 350
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:brightness-110 active:scale-95 shadow cursor-pointer'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <Gem className="w-3.5 h-3.5" />
                <span>350 💎</span>
              </button>
            </div>

            {/* Turbo Resource Production Booster */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600/30 border border-amber-400 flex items-center justify-center text-amber-300">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">جرعة مضاعفة إنتاج المناجم</h4>
                  <p className="text-[11px] text-slate-400">
                    تضخ إنتاجاً فورياً يعادل ساعتين من الإنتاج لجميع مناجم ومضخات القرية!
                  </p>
                </div>
              </div>
              <button
                onClick={() => buyResourceBooster(50)}
                disabled={resources.gems < 50}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  resources.gems >= 50
                    ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 hover:brightness-110 active:scale-95 shadow cursor-pointer'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <Gem className="w-3.5 h-3.5" />
                <span>50 💎</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
