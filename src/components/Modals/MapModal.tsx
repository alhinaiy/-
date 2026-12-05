import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ALL_PLACES } from '../../data/initialData';
import { PlaceInfo } from '../../types/game';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Map,
  Swords,
  Flame,
  Shield,
  Coins,
  Gem,
  Award,
  Lock,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const MapModal: React.FC = () => {
  const {
    townHallLevel,
    setTargetPlace,
    setScreen,
    closeModal,
  } = useGameStore();

  const [activeCategory, setActiveCategory] = useState<'all' | 'village' | 'battlefield' | 'special'>('all');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>('p1_mother_village');

  const filteredPlaces =
    activeCategory === 'all'
      ? ALL_PLACES
      : ALL_PLACES.filter((p) => p.category === activeCategory);

  const selectedPlace = ALL_PLACES.find((p) => p.id === selectedPlaceId) || ALL_PLACES[0];
  const isUnlocked = townHallLevel >= selectedPlace.unlockedAtTh;

  const handleLaunchBattle = (place: PlaceInfo) => {
    if (townHallLevel < place.unlockedAtTh) {
      sounds.playError();
      return;
    }

    sounds.playHorn();
    setTargetPlace(place);
    closeModal();
    setScreen('battle');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md font-sans dir-rtl" dir="rtl">
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 shadow font-black">
              <Map className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-amber-300">خريطة العالم والفتوحات (25 مكاناً)</h2>
              <p className="text-xs text-slate-400">12 قرية، 7 ميادين معارك كبرى، و6 مواقع أسطورية خاصة</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex gap-1.5 my-3 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'جميع الأماكن (25)' },
            { id: 'village', label: 'أماكن القرى (12)' },
            { id: 'battlefield', label: 'مواقع المعارك (7)' },
            { id: 'special', label: 'أماكن خاصة وزعماء (6)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Places Grid & Detail Inspector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 overflow-y-auto pr-1 my-2 flex-1">
          {/* Places List (25 cards) */}
          <div className="md:col-span-5 grid grid-cols-2 gap-2 max-h-80 md:max-h-none overflow-y-auto pr-1">
            {filteredPlaces.map((place) => {
              const isSelected = place.id === selectedPlaceId;
              const unlocked = townHallLevel >= place.unlockedAtTh;

              return (
                <button
                  key={place.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedPlaceId(place.id);
                  }}
                  className={`flex flex-col items-center p-2.5 rounded-xl border text-center transition relative ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/40 shadow-lg shadow-amber-500/10'
                      : 'border-slate-800 bg-slate-800/60 hover:border-slate-700'
                  } ${!unlocked ? 'opacity-60' : ''}`}
                >
                  {!unlocked && (
                    <div className="absolute inset-0 bg-slate-950/70 rounded-xl flex items-center justify-center">
                      <Lock className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                  <span className="text-2xl mb-1">{place.icon}</span>
                  <div className="font-bold text-xs truncate max-w-full text-slate-200">{place.nameAr}</div>
                  <div className="text-[10px] text-amber-400 font-semibold">{place.categoryAr}</div>
                </button>
              );
            })}
          </div>

          {/* Place Detailed Card */}
          <div className="md:col-span-7 bg-slate-800/40 border border-slate-700/60 rounded-xl p-4 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl p-2.5 bg-slate-900 rounded-2xl border border-slate-700/50">
                    {selectedPlace.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-amber-300">{selectedPlace.nameAr}</h3>
                    <div className="text-xs text-blue-400 font-semibold">{selectedPlace.categoryAr}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      القوة الموصى بها: {selectedPlace.recommendedPower} نقطة
                    </div>
                  </div>
                </div>

                {!isUnlocked && (
                  <span className="px-2 py-1 rounded bg-red-950/60 text-red-400 border border-red-500/30 text-[10px] font-bold flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>يفتح بقاعة {selectedPlace.unlockedAtTh}</span>
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/40 mb-3 leading-relaxed">
                {selectedPlace.descAr}
              </p>

              {/* Tactical Advantage */}
              <div className="bg-gradient-to-r from-amber-950/40 to-slate-900/40 border border-amber-500/30 rounded-xl p-3 mb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 mb-1">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>الميزة التكتيكية للموقع</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{selectedPlace.tacticalAdvantageAr}</p>
              </div>

              {/* Boss Warning if Dragon Cave */}
              {selectedPlace.boss && (
                <div className="bg-red-950/40 border border-red-500/30 rounded-xl p-3 mb-3 flex items-center gap-3">
                  <Flame className="w-6 h-6 text-red-500 animate-pulse" />
                  <div>
                    <div className="font-bold text-xs text-red-400">
                      غارة زعيم أسطوري: {selectedPlace.boss.nameAr}
                    </div>
                    <div className="text-[10px] text-slate-300">
                      الصحة: {selectedPlace.boss.hp.toLocaleString()} HP • الحركة الخاصة: {selectedPlace.boss.specialMoveAr}
                    </div>
                  </div>
                </div>
              )}

              {/* Loot Rewards */}
              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/40 mb-3">
                <div className="text-[10px] text-slate-400 mb-1.5 font-bold">الغنائم المكتسبة عند النصر:</div>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {selectedPlace.lootReward.gold && (
                    <span className="text-amber-400 bg-slate-800 px-2 py-0.5 rounded">
                      +{selectedPlace.lootReward.gold.toLocaleString()} ذهب
                    </span>
                  )}
                  {selectedPlace.lootReward.elixir && (
                    <span className="text-purple-400 bg-slate-800 px-2 py-0.5 rounded">
                      +{selectedPlace.lootReward.elixir.toLocaleString()} إكسير
                    </span>
                  )}
                  {selectedPlace.lootReward.wood && (
                    <span className="text-amber-600 bg-slate-800 px-2 py-0.5 rounded">
                      +{selectedPlace.lootReward.wood.toLocaleString()} خشب
                    </span>
                  )}
                  {selectedPlace.lootReward.iron && (
                    <span className="text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                      +{selectedPlace.lootReward.iron.toLocaleString()} حديد
                    </span>
                  )}
                  {selectedPlace.lootReward.gems && (
                    <span className="text-emerald-400 bg-slate-800 px-2 py-0.5 rounded">
                      +{selectedPlace.lootReward.gems} جوهرة 💎
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Launch Attack Action */}
            <button
              onClick={() => handleLaunchBattle(selectedPlace)}
              disabled={!isUnlocked}
              className={`w-full py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition ${
                isUnlocked
                  ? 'bg-gradient-to-r from-red-600 via-amber-600 to-amber-700 text-white hover:brightness-110 active:scale-98 shadow-xl'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Swords className="w-4 h-4" />
              <span>
                {selectedPlace.boss ? 'شن غارة الزعيم الأسطوري في الكهف' : `شن هجوم واقتحام ${selectedPlace.nameAr}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
