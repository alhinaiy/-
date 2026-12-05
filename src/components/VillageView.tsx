import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { VillageScene } from '../game3d/VillageScene';
import { BuildingData, ObstacleData } from '../types/game';
import { TOWN_HALL_LEVELS } from '../data/initialData';
import { sounds } from '../audio/soundEffects';
import {
  Shield,
  Hammer,
  Pickaxe,
  Swords,
  Map,
  FlaskConical,
  Crown,
  Users,
  Sparkles,
  X,
  Coins,
  Trees,
  Gem,
  RotateCcw,
  RotateCw,
  Move,
  Award,
  Crosshair,
  Palette,
  Bot,
} from 'lucide-react';

export const VillageView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<VillageScene | null>(null);

  const {
    resources,
    buildersTotal,
    buildersBusy,
    townHallLevel,
    buildings,
    obstacles,
    selectedBuildingId,
    shieldEndTime,
    quests,
    selectBuilding,
    collectResource,
    collectAllResources,
    startBuildingUpgrade,
    startClearingObstacle,
    moveBuilding,
    openModal,
  } = useGameStore();

  const [selectedObstacle, setSelectedObstacle] = useState<ObstacleData | null>(null);
  const [shieldRemaining, setShieldRemaining] = useState<string | null>(null);
  const [isMovingMode, setIsMovingMode] = useState<boolean>(false);

  const unclaimedQuestsCount = quests.filter((q) => !q.claimed && q.progress >= q.target).length;

  // Initialize 3D Village Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new VillageScene(containerRef.current, {
      onSelectBuilding: (b) => {
        selectBuilding(b ? b.id : null);
        setSelectedObstacle(null);
        setIsMovingMode(false);
      },
      onSelectObstacle: (obs) => {
        setSelectedObstacle(obs);
        selectBuilding(null);
        setIsMovingMode(false);
      },
      onCollectResource: (bId) => {
        collectResource(bId);
      },
      onConfirmPlace: () => {
        // Placement handled by build modal
      },
      onConfirmMove: (bId, newGridX, newGridZ) => {
        moveBuilding(bId, newGridX, newGridZ);
        setIsMovingMode(false);
      },
    });

    scene.updateBuildings(buildings);
    scene.updateObstacles(obstacles);
    sceneRef.current = scene;

    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, []);

  // Sync buildings updates to 3D scene
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.updateBuildings(buildings);
    }
  }, [buildings]);

  // Sync obstacles updates to 3D scene
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.updateObstacles(obstacles);
    }
  }, [obstacles]);

  // Sync selection highlight in 3D scene
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.selectBuilding(selectedBuildingId);
    }
  }, [selectedBuildingId]);

  // Shield countdown ticker
  useEffect(() => {
    const updateShield = () => {
      if (!shieldEndTime || Date.now() >= shieldEndTime) {
        setShieldRemaining(null);
        return;
      }
      const diffSec = Math.floor((shieldEndTime - Date.now()) / 1000);
      const hours = Math.floor(diffSec / 3600);
      const mins = Math.floor((diffSec % 3600) / 60);
      const secs = diffSec % 60;
      setShieldRemaining(`${hours}س ${mins}د ${secs}ث`);
    };

    updateShield();
    const interval = setInterval(updateShield, 1000);
    return () => clearInterval(interval);
  }, [shieldEndTime]);

  const selectedBuilding: BuildingData | undefined = buildings.find(
    (b) => b.id === selectedBuildingId
  );

  const thConfig = TOWN_HALL_LEVELS[townHallLevel] || TOWN_HALL_LEVELS[1];
  const freeBuilders = Math.max(0, buildersTotal - buildersBusy);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return Math.floor(num).toString();
  };

  const handleUpgrade = () => {
    if (!selectedBuilding) return;
    const ok = startBuildingUpgrade(selectedBuilding.id);
    if (ok) {
      sounds.playPlace();
    } else {
      sounds.playError();
    }
  };

  const handleStartMove = () => {
    if (!selectedBuilding || !sceneRef.current) return;
    setIsMovingMode(true);
    sceneRef.current.startMovingBuilding(selectedBuilding.id);
    sounds.playClick();
  };

  const handleCancelMove = () => {
    if (sceneRef.current) {
      sceneRef.current.cancelMoving();
    }
    setIsMovingMode(false);
  };

  const handleClearObstacle = (obs: ObstacleData) => {
    const ok = startClearingObstacle(obs.id);
    if (ok) {
      sounds.playCollect();
      setSelectedObstacle(null);
    } else {
      sounds.playError();
    }
  };

  return (
    <div className="relative w-full h-full select-none overflow-hidden bg-[#0B0E14] text-white font-sans dir-rtl" dir="rtl">
      {/* 3D Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Header Bar */}
      <div className="absolute top-0 inset-x-0 p-3 pointer-events-none flex flex-col gap-2 bg-gradient-to-b from-[#0B0E14]/95 via-[#0B0E14]/70 to-transparent">
        {/* Row 1: Profile, Builders, Shield, Quests, and Gems */}
        <div className="flex items-center justify-between gap-2 pointer-events-auto">
          {/* Town Hall Badge */}
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-amber-500/30 rounded-xl px-3 py-1.5 shadow-lg">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-bold text-slate-950 text-sm shadow">
              {townHallLevel}
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300">{thConfig.titleAr}</div>
              <div className="text-[10px] text-slate-400">قاعة القيادة (مستوى {townHallLevel}/15)</div>
            </div>
          </div>

          {/* 10 Free Builders Status */}
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-blue-500/30 rounded-xl px-3 py-1.5 shadow-lg">
            <Hammer className="w-4 h-4 text-blue-400" />
            <div className="text-xs font-bold">
              <span className="text-blue-300">{freeBuilders}</span>
              <span className="text-slate-400">/{buildersTotal}</span>
            </div>
            <div className="text-[10px] text-blue-200 hidden sm:inline">بنّاؤون مجاناً</div>
          </div>

          {/* Quests Button with Reward Notification Badge */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('quests');
            }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-900/60 to-slate-900/80 backdrop-blur-md border border-amber-500/40 rounded-xl px-3 py-1.5 shadow-lg hover:border-amber-400 transition cursor-pointer relative"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-amber-300 hidden sm:inline">المهام</span>
            {unclaimedQuestsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow-lg animate-bounce">
                {unclaimedQuestsCount}
              </span>
            )}
          </button>

          {/* Shield Status */}
          {shieldRemaining ? (
            <div className="flex items-center gap-1.5 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/40 rounded-xl px-3 py-1.5 text-emerald-300 shadow-lg text-xs font-bold animate-pulse">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>درع: {shieldRemaining}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl px-2.5 py-1.5 text-slate-400 text-xs">
              <Shield className="w-3.5 h-3.5" />
              <span className="text-[10px]">بدون درع</span>
            </div>
          )}

          {/* Campaign Story Mode Button */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('campaign');
            }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-600/90 to-red-600/90 backdrop-blur-md border border-amber-400/50 rounded-xl px-3 py-1.5 shadow-lg hover:brightness-110 transition cursor-pointer text-xs font-bold text-white active:scale-95"
            title="حملة حرب الكتائب (10 مراحل ملحمية)"
          >
            <Swords className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">الحملة</span>
          </button>

          {/* PvP Matchmaking Button */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('matchmaking');
            }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-red-600/80 to-amber-600/80 backdrop-blur-md border border-amber-500/40 rounded-xl px-3 py-1.5 shadow-lg hover:brightness-110 transition cursor-pointer text-xs font-bold text-white active:scale-95"
            title="مطابقة وهجوم لاعبين PvP"
          >
            <Crosshair className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">معركة PvP</span>
          </button>

          {/* Gem Store Button */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('gem_store');
            }}
            className="flex items-center gap-1.5 bg-emerald-900/60 backdrop-blur-md border border-emerald-500/40 rounded-xl px-3 py-1.5 shadow-lg hover:border-emerald-400 transition cursor-pointer active:scale-95"
            title="متجر الجواهر والسكنات"
          >
            <Gem className="w-4 h-4 text-emerald-400 fill-emerald-500/30" />
            <span className="text-xs font-bold text-emerald-300">{resources.gems}</span>
            <span className="text-[10px] text-emerald-400 hidden md:inline">💎 متجر</span>
          </button>
        </div>

        {/* Row 2: 4 Primary Resources Breakdown */}
        <div className="grid grid-cols-4 gap-1.5 pointer-events-auto">
          {/* Gold */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-amber-500/20 rounded-lg p-1.5">
            <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <div className="truncate text-right">
              <div className="text-[10px] text-amber-300 font-bold leading-none">{formatNumber(resources.gold)}</div>
              <div className="text-[8px] text-slate-400">ذهب</div>
            </div>
          </div>
          {/* Wood */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-amber-800/30 rounded-lg p-1.5">
            <Trees className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <div className="truncate text-right">
              <div className="text-[10px] text-amber-500 font-bold leading-none">{formatNumber(resources.wood)}</div>
              <div className="text-[8px] text-slate-400">خشب</div>
            </div>
          </div>
          {/* Iron */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-slate-500/30 rounded-lg p-1.5">
            <Pickaxe className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            <div className="truncate text-right">
              <div className="text-[10px] text-slate-200 font-bold leading-none">{formatNumber(resources.iron)}</div>
              <div className="text-[8px] text-slate-400">حديد</div>
            </div>
          </div>
          {/* Elixir */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md border border-purple-500/20 rounded-lg p-1.5">
            <FlaskConical className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <div className="truncate text-right">
              <div className="text-[10px] text-purple-300 font-bold leading-none">{formatNumber(resources.elixir)}</div>
              <div className="text-[8px] text-slate-400">إكسير</div>
            </div>
          </div>
        </div>
      </div>

      {/* Camera Controls Overlay (Left Side) */}
      <div className="absolute left-3 top-32 flex flex-col gap-2 z-10">
        <button
          onClick={() => sceneRef.current?.rotateCamera(-Math.PI / 8)}
          title="تدوير الكاميرا لليسار"
          className="w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 flex items-center justify-center text-slate-200 hover:text-amber-400 active:scale-95 shadow-lg transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={() => sceneRef.current?.rotateCamera(Math.PI / 8)}
          title="تدوير الكاميرا لليمين"
          className="w-10 h-10 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 flex items-center justify-center text-slate-200 hover:text-amber-400 active:scale-95 shadow-lg transition cursor-pointer"
        >
          <RotateCw className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            collectAllResources();
            sounds.playCollect();
          }}
          title="جمع كل الموارد المنتجة"
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold hover:brightness-110 active:scale-95 shadow-lg transition cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
        </button>
      </div>

      {/* Moving Mode Top Bar */}
      {isMovingMode && (
        <div className="absolute top-24 inset-x-4 max-w-sm mx-auto bg-amber-950/90 backdrop-blur-md border border-amber-500/60 rounded-2xl p-3 shadow-2xl flex items-center justify-between z-30 animate-in fade-in">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
            <Move className="w-4 h-4 animate-bounce text-amber-400" />
            <span>انقر على المربع المطلوب لنقل المبنى</span>
          </div>
          <button
            onClick={handleCancelMove}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-slate-300 hover:text-white"
          >
            إلغاء
          </button>
        </div>
      )}

      {/* Obstacles Floating Quick Menu (Right Side) */}
      {obstacles.length > 0 && (
        <div className="absolute right-3 top-32 flex flex-col gap-1.5 z-10 max-h-48 overflow-y-auto pr-1">
          <div className="text-[10px] font-bold text-emerald-400 bg-slate-950/80 px-2 py-0.5 rounded border border-emerald-500/20">
            عوائق القرية (+جواهر)
          </div>
          {obstacles.slice(0, 3).map((obs) => (
            <button
              key={obs.id}
              onClick={() => {
                setSelectedObstacle(obs);
                selectBuilding(null);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-emerald-500/30 text-xs hover:border-emerald-400 transition cursor-pointer"
            >
              <span>{obs.icon}</span>
              <span className="truncate max-w-[80px] text-[10px]">{obs.nameAr}</span>
              <span className="text-[10px] text-emerald-400 font-bold">+{obs.gemReward}💎</span>
            </button>
          ))}
        </div>
      )}

      {/* Obstacle Detail Drawer */}
      {selectedObstacle && (
        <div className="absolute bottom-24 inset-x-4 max-w-sm mx-auto bg-slate-900/95 backdrop-blur-xl border border-emerald-500/40 rounded-2xl p-4 shadow-2xl z-20 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedObstacle.icon}</span>
              <div>
                <h4 className="font-bold text-sm text-emerald-300">{selectedObstacle.nameAr}</h4>
                <p className="text-[11px] text-slate-400">إزالة العائق تمنح جواهر مجانية للقرية</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedObstacle(null)}
              className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-2.5 mb-3 flex items-center justify-between">
            <span className="text-xs text-slate-300">المكافأة المكتسبة:</span>
            <span className="text-sm font-bold text-emerald-400">+{selectedObstacle.gemReward} جوهرة خضراء</span>
          </div>

          <button
            onClick={() => handleClearObstacle(selectedObstacle)}
            disabled={freeBuilders === 0}
            className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer ${
              freeBuilders > 0
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 active:scale-98 text-white'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Pickaxe className="w-4 h-4" />
            <span>إزالة العائق ({selectedObstacle.clearTimeSeconds} ثانية)</span>
          </button>
        </div>
      )}

      {/* Selected Building Details Drawer */}
      {selectedBuilding && !selectedObstacle && !isMovingMode && (
        <div className="absolute bottom-24 inset-x-4 max-w-md mx-auto bg-slate-900/95 backdrop-blur-xl border border-amber-500/40 rounded-2xl p-4 shadow-2xl z-20 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-amber-300">{selectedBuilding.nameAr}</h3>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  مستوى {selectedBuilding.level}/{selectedBuilding.maxLevel}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                نقاط الصحة: {selectedBuilding.hp}/{selectedBuilding.maxHp}
              </p>
            </div>
            <button
              onClick={() => selectBuilding(null)}
              className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Building Specific Info */}
          <div className="grid grid-cols-2 gap-2 my-3">
            {selectedBuilding.damage && (
              <div className="bg-slate-800/60 rounded-xl p-2 border border-slate-700/50">
                <div className="text-[10px] text-slate-400">قوة الضرر</div>
                <div className="text-xs font-bold text-red-400">{selectedBuilding.damage} نقطة/طلقة</div>
              </div>
            )}
            {selectedBuilding.attackRange && (
              <div className="bg-slate-800/60 rounded-xl p-2 border border-slate-700/50">
                <div className="text-[10px] text-slate-400">المدى الدفاعي</div>
                <div className="text-xs font-bold text-blue-400">{selectedBuilding.attackRange} رقعات</div>
              </div>
            )}
            {selectedBuilding.productionRatePerHour && (
              <div className="bg-slate-800/60 rounded-xl p-2 border border-slate-700/50 col-span-2">
                <div className="text-[10px] text-slate-400">معدل الإنتاج</div>
                <div className="text-xs font-bold text-amber-400">
                  {selectedBuilding.productionRatePerHour} في الساعة (المخزون الحالي: {Math.floor(selectedBuilding.uncollected || 0)})
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Move Button */}
            <button
              onClick={handleStartMove}
              className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition border border-slate-700 shadow cursor-pointer"
              title="تحريك المبنى إلى موقع آخر"
            >
              <Move className="w-4 h-4" />
              <span>تحريك</span>
            </button>

            {selectedBuilding.isUpgrading ? (
              <div className="flex-1 py-2 px-3 rounded-xl bg-blue-950/60 border border-blue-500/30 text-center text-xs text-blue-300 font-bold flex items-center justify-center gap-2">
                <Hammer className="w-4 h-4 animate-spin text-blue-400" />
                <span>قيد الترقية الآن...</span>
              </div>
            ) : selectedBuilding.level < selectedBuilding.maxLevel ? (
              <button
                onClick={handleUpgrade}
                disabled={freeBuilders === 0}
                className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  freeBuilders > 0
                    ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 hover:brightness-110 active:scale-98 shadow'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Hammer className="w-4 h-4" />
                <span>ترقية للمستوى {selectedBuilding.level + 1}</span>
              </button>
            ) : (
              <div className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-400 text-center text-xs font-bold">
                أقصى مستوى متاح
              </div>
            )}

            {selectedBuilding.uncollected && selectedBuilding.uncollected > 50 && (
              <button
                onClick={() => {
                  collectResource(selectedBuilding.id);
                  sounds.playCollect();
                }}
                className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 font-bold text-xs text-white hover:brightness-110 active:scale-98 shadow cursor-pointer"
              >
                جمع الموارد
              </button>
            )}
          </div>
        </div>
      )}

      {/* Bottom Main Navigation Dock */}
      <div className="absolute bottom-2 inset-x-2 p-2 pointer-events-none z-10">
        <div className="max-w-md mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 rounded-2xl p-2 shadow-2xl flex items-center justify-around gap-1 pointer-events-auto">
          {/* 25 Places World Map */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('map');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-amber-400 cursor-pointer"
          >
            <Map className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-bold">الخريطة</span>
          </button>

          {/* Campaign Story */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('campaign');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-amber-300 cursor-pointer"
          >
            <Swords className="w-5 h-5 text-amber-300" />
            <span className="text-[10px] font-bold">الحملة</span>
          </button>

          {/* Army Training (25 troops, spells, siege) */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('army');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-red-400 cursor-pointer"
          >
            <Swords className="w-5 h-5 text-red-400" />
            <span className="text-[10px] font-bold">الجيش</span>
          </button>

          {/* 10 Male Immortal Heroes */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('heroes');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-blue-400 cursor-pointer"
          >
            <Crown className="w-5 h-5 text-blue-400" />
            <span className="text-[10px] font-bold">الأبطال</span>
          </button>

          {/* Research Lab */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('research');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-purple-400 cursor-pointer"
          >
            <FlaskConical className="w-5 h-5 text-purple-400" />
            <span className="text-[10px] font-bold">المختبر</span>
          </button>

          {/* Clan Wars & Clan */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('clan');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-emerald-400 cursor-pointer"
          >
            <Users className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-bold">العشيرة</span>
          </button>

          {/* War Advisor AI & Live Voice */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('advisor');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-800/80 active:scale-95 transition text-slate-300 hover:text-amber-300 cursor-pointer"
          >
            <Bot className="w-5 h-5 text-amber-300" />
            <span className="text-[10px] font-bold">المستشار</span>
          </button>

          {/* Build Menu */}
          <button
            onClick={() => {
              sounds.playClick();
              openModal('build');
            }}
            className="flex flex-col items-center gap-1 p-2 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 font-bold active:scale-95 shadow-lg transition cursor-pointer"
          >
            <Hammer className="w-5 h-5" />
            <span className="text-[10px]">بناء</span>
          </button>
        </div>
      </div>
    </div>
  );
};
