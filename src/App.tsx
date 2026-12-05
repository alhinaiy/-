import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/useGameStore';
import { VillageView } from './components/VillageView';
import { BattleScene } from './components/BattleScene';
import { TitleScreen } from './components/TitleScreen';
import { HeroesModal } from './components/Modals/HeroesModal';
import { ResearchLabModal } from './components/Modals/ResearchLabModal';
import { ArmyTrainingModal } from './components/Modals/ArmyTrainingModal';
import { ClanModal } from './components/Modals/ClanModal';
import { MatchmakingModal } from './components/Modals/MatchmakingModal';
import { GemStoreModal } from './components/Modals/GemStoreModal';
import { MapModal } from './components/Modals/MapModal';
import { BattleReplaysModal } from './components/Modals/BattleReplaysModal';
import { ConstitutionModal } from './components/ConstitutionModal';
import { BuildMenuModal } from './components/BuildMenuModal';
import { HeroSkillTreeModal } from './components/HeroSkillTreeModal';
import { QuestsModal } from './components/Modals/QuestsModal';
import { CampaignModal } from './components/CampaignModal';
import { ExportModal } from './components/ExportModal';
import { WarAdvisorModal } from './components/Modals/WarAdvisorModal';
import { BUILDING_TEMPLATES } from './data/initialData';
import { BuildingType } from './types/game';
import { sounds } from './audio/soundEffects';
import {
  Smartphone,
  Maximize2,
  Volume2,
  VolumeX,
  Scroll,
  RotateCcw,
  Home,
  Swords,
  Download,
  Bot,
} from 'lucide-react';

export default function App() {
  const [showTitle, setShowTitle] = useState<boolean>(true);
  // Default to full-screen 100vw/100vh to resolve split-screen bug
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const {
    currentScreen,
    activeModal,
    resources,
    buildings,
    heroes,
    activeHeroId,
    setActiveHero,
    upgradeHero,
    unlockHeroRune,
    openModal,
    closeModal,
    placeNewBuilding,
    endBattle,
    setScreen,
    tick,
  } = useGameStore();

  // Run game tick every second
  useEffect(() => {
    const interval = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    sounds.setMuted(next);
  };

  const handleSelectBuildingToPlace = (type: BuildingType) => {
    const template = BUILDING_TEMPLATES[type];
    if (!template) return;

    // Place building at reasonable default offset near center
    const ok = placeNewBuilding({
      type,
      name: template.name || 'Building',
      nameAr: template.nameAr || 'مبنى جديد',
      category: template.category || 'economy',
      gridX: 16 + Math.floor(Math.random() * 8) - 4,
      gridZ: 16 + Math.floor(Math.random() * 8) - 4,
      width: template.width || 2,
      depth: template.depth || 2,
      level: 1,
      maxLevel: 15,
      hp: template.hp || 800,
      maxHp: template.maxHp || 800,
      upgradeCost: template.upgradeCost || {},
      upgradeTimeSeconds: template.upgradeTimeSeconds || 60,
    });

    if (ok) {
      sounds.playPlace();
      closeModal();
    } else {
      sounds.playError();
    }
  };

  return (
    <div className="w-screen h-screen bg-[#07090E] flex items-center justify-center overflow-hidden font-sans select-none text-right relative" dir="rtl">
      {/* Top Floating Utility Bar (Fullscreen, 9:16 toggle, Audio, Master Constitution) */}
      <div className="fixed top-2 left-2 z-50 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-slate-700/60 rounded-xl p-1 shadow-lg">
        <button
          onClick={() => setIsMobileFrame((prev) => !prev)}
          title={isMobileFrame ? 'التبديل إلى ملء الشاشة' : 'التبديل إلى وضع الهاتف 9:16'}
          className={`p-2 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
            isMobileFrame
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          {isMobileFrame ? <Maximize2 className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
          <span className="hidden sm:inline text-[11px]">{isMobileFrame ? 'شاشة كاملة' : 'وضع 9:16'}</span>
        </button>

        <button
          onClick={handleToggleMute}
          title={isMuted ? 'تشغيل المؤثرات الصوتية' : 'كتم المؤثرات الصوتية'}
          className="p-2 rounded-lg text-slate-300 hover:text-amber-400 transition"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            if (currentScreen === 'battle') {
              endBattle(true);
            }
            setShowTitle(true);
          }}
          title="العودة لشاشة البداية"
          className="p-2 rounded-lg text-slate-300 hover:text-amber-400 transition flex items-center gap-1"
        >
          <Home className="w-4 h-4 text-amber-400" />
          <span className="hidden md:inline text-[11px] font-bold">الرئيسية</span>
        </button>

        {currentScreen === 'battle' && (
          <button
            onClick={() => {
              sounds.playPlace();
              endBattle(true);
            }}
            title="الانسحاب والعودة للقرية فوراً"
            className="p-2 rounded-lg bg-red-950/70 border border-red-500/50 text-red-300 hover:text-white transition flex items-center gap-1 font-bold animate-pulse"
          >
            <Home className="w-4 h-4 text-red-400" />
            <span className="hidden sm:inline text-[11px] font-bold">القرية</span>
          </button>
        )}

        <button
          onClick={() => openModal('constitution')}
          title="دستور لعبة حرب الكتائب الشامل"
          className="p-2 rounded-lg text-slate-300 hover:text-amber-300 transition flex items-center gap-1"
        >
          <Scroll className="w-4 h-4 text-amber-400" />
          <span className="hidden md:inline text-[11px] font-bold">الدستور</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            openModal('campaign');
          }}
          title="حملة حرب الكتائب (10 مراحل قصصية)"
          className="p-2 rounded-lg bg-gradient-to-r from-red-600/30 to-amber-600/30 text-amber-300 border border-amber-500/40 hover:brightness-110 transition flex items-center gap-1 font-bold"
        >
          <Swords className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline text-[11px] font-bold">الحملة</span>
        </button>

        <button
          onClick={() => openModal('replays')}
          title="سجل المعارك والإعادات"
          className="p-2 rounded-lg text-slate-300 hover:text-blue-300 transition flex items-center gap-1"
        >
          <RotateCcw className="w-4 h-4 text-blue-400" />
          <span className="hidden md:inline text-[11px] font-bold">الإعادات</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            openModal('advisor');
          }}
          title="المستشار الذكي والمحادثة الصوتية (Gemini)"
          className="p-2 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:brightness-110 transition flex items-center gap-1 font-bold"
        >
          <Bot className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline text-[11px] font-bold">المستشار</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            openModal('export');
          }}
          title="تصدير وتحميل اللعبة (Export)"
          className="p-2 rounded-lg bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 hover:brightness-110 transition flex items-center gap-1 font-bold"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline text-[11px] font-bold">تصدير</span>
        </button>
      </div>

      {/* Main Game Shell Container (100vw x 100vh absolute edge-to-edge or 9:16 frame if toggled) */}
      <div
        className={`relative w-full h-full overflow-hidden transition-all duration-300 bg-[#0B0E14] shadow-2xl ${
          isMobileFrame
            ? 'max-w-[430px] max-h-[920px] rounded-[36px] border-[6px] border-slate-800 ring-1 ring-amber-500/30'
            : 'w-screen h-screen max-w-none max-h-none rounded-none border-none'
        }`}
      >
        {/* Title Screen Overlay */}
        {showTitle && (
          <TitleScreen
            onStartGame={() => {
              setShowTitle(false);
            }}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
          />
        )}

        {/* 3D Village View Screen */}
        {currentScreen === 'village' && <VillageView />}

        {/* 3D Battle & Dragon Boss Arena Screen */}
        {currentScreen === 'battle' && <BattleScene />}

        {/* Modals */}
        {activeModal === 'heroes' && <HeroesModal />}
        {activeModal === 'hero_tree' && (
          <HeroSkillTreeModal
            resources={resources}
            heroes={heroes}
            selectedHeroId={activeHeroId}
            onSelectHero={(h) => setActiveHero(h.id)}
            onUpgradeHeroLevel={(hId) => upgradeHero(hId)}
            onUnlockHeroRune={(hId) => unlockHeroRune(hId)}
            onClose={closeModal}
          />
        )}
        {activeModal === 'research' && <ResearchLabModal />}
        {activeModal === 'army' && <ArmyTrainingModal />}
        {(activeModal === 'clan' || activeModal === 'clan_war') && <ClanModal />}
        {activeModal === 'matchmaking' && <MatchmakingModal />}
        {activeModal === 'gem_store' && <GemStoreModal />}
        {activeModal === 'map' && <MapModal />}
        {activeModal === 'replays' && <BattleReplaysModal />}
        {activeModal === 'constitution' && <ConstitutionModal onClose={closeModal} />}
        {activeModal === 'build' && (
          <BuildMenuModal
            resources={resources}
            currentBuilderHutsCount={buildings.filter((b) => b.type === 'builder_hut').length}
            onSelectBuildingToPlace={handleSelectBuildingToPlace}
            onClose={closeModal}
          />
        )}
        {activeModal === 'quests' && <QuestsModal />}
        {activeModal === 'campaign' && <CampaignModal />}
        {activeModal === 'export' && <ExportModal onClose={closeModal} />}
        {activeModal === 'advisor' && <WarAdvisorModal />}
      </div>
    </div>
  );
}

