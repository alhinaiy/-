import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { BattleScene as BattleEngine } from '../game3d/BattleScene';
import { ALL_TROOPS, ALL_SPELLS, ALL_SIEGE_MACHINES } from '../data/initialData';
import { BattleHUD } from './BattleHUD';
import { sounds } from '../audio/soundEffects';
import { Star, Shield, Coins, FlaskConical } from 'lucide-react';

export const BattleScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<BattleEngine | null>(null);

  const {
    targetPlace,
    trainedTroops,
    trainedSpells,
    trainedSiege,
    heroes,
    activeHeroId,
    heroSkillCooldownUntil,
    currentWeather,
    pets,
    activePetId,
    activeClanWarTargetBaseId,
    setActiveClanWarTargetBaseId,
    setScreen,
    applyBattleResult,
    endBattle,
    executeClanWarAttack,
    deployTroop,
    deploySiege,
    castSpell,
    triggerHeroSkill,
  } = useGameStore();

  const [hasReturned, setHasReturned] = useState<boolean>(false);
  const [stars, setStars] = useState<number>(0);
  const [destruction, setDestruction] = useState<number>(0);
  const [lootStolen, setLootStolen] = useState<{ gold: number; elixir: number }>({ gold: 0, elixir: 0 });
  const [timeRemaining, setTimeRemaining] = useState<number>(180);
  const [battleSpeed, setBattleSpeed] = useState<number>(1);
  const [selectedDeployId, setSelectedDeployId] = useState<string>(() => {
    const firstAvailable = ALL_TROOPS.find((t) => (trainedTroops[t.id] || 0) > 0);
    return firstAvailable ? firstAvailable.id : 'swordsman';
  });
  const [deployType, setDeployType] = useState<'troop' | 'spell' | 'siege' | 'hero'>('troop');
  const [isBattleOver, setIsBattleOver] = useState<boolean>(false);
  const [battleVictory, setBattleVictory] = useState<boolean>(false);

  // Boss state
  const [bossHp, setBossHp] = useState<{ current: number; max: number; name: string } | null>(null);

  // Active Hero and Companion Pet
  const activeHero = heroes.find((h) => h.id === activeHeroId) || heroes[0];
  const activePet = pets.find((p) => p.id === activePetId) || null;
  const [heroDeployed, setHeroDeployed] = useState<boolean>(false);
  const heroDeployedRef = useRef<boolean>(false);
  const [cooldownSec, setCooldownSec] = useState<number>(0);

  // Update hero skill cooldown
  useEffect(() => {
    const updateCd = () => {
      const remainingMs = Math.max(0, heroSkillCooldownUntil - Date.now());
      setCooldownSec(Math.ceil(remainingMs / 1000));
    };
    updateCd();
    const interval = setInterval(updateCd, 250);
    return () => clearInterval(interval);
  }, [heroSkillCooldownUntil]);

  // Initialize 3D Battle Engine
  useEffect(() => {
    if (!containerRef.current) return;

    const engine = new BattleEngine(containerRef.current, targetPlace, {
      onUpdateStats: (
        newStars: number,
        newDestruction: number,
        newLoot: { gold: number; elixir: number },
        remainingSec?: number
      ) => {
        setStars(newStars);
        setDestruction(newDestruction);
        setLootStolen(newLoot);
        if (typeof remainingSec === 'number') {
          setTimeRemaining(remainingSec);
        }
      },
      onBattleEnd: (victory: boolean, _finalStars: number, _finalDestruction: number) => {
        setIsBattleOver(true);
        setBattleVictory(victory);
        if (victory) {
          sounds.playVictory();
        } else {
          sounds.playDefeat();
        }
      },
      onBossHpUpdate: (curr: number, max: number, name: string) => {
        setBossHp({ current: curr, max, name });
      },
      onBossDefeated: (_name: string) => {
        sounds.playFanfare();
      },
      onDeployEntity: (id: string, isHero: boolean) => {
        if (isHero) {
          if (heroDeployedRef.current) return false;
          heroDeployedRef.current = true;
          setHeroDeployed(true);
          return true;
        }
        return deployTroop(id);
      },
      onDeploySiege: (siegeId: string) => {
        return deploySiege(siegeId);
      },
      onCastSpell: (spellId: string) => {
        return castSpell(spellId);
      },
    });

    engine.setSelectedDeployment(selectedDeployId, false, null);
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Battle countdown timer that respects battleSpeed and stops when battle is over
  useEffect(() => {
    if (isBattleOver) return;
    const intervalMs = Math.max(200, Math.round(1000 / battleSpeed));
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          engineRef.current?.endBattle();
          return 0;
        }
        return prev - 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [battleSpeed, isBattleOver]);

  const handleSelectDeployment = (id: string, type: 'troop' | 'spell' | 'siege' | 'hero') => {
    sounds.playClick();
    setSelectedDeployId(id);
    setDeployType(type);
    if (engineRef.current) {
      if (type === 'hero') {
        engineRef.current.setSelectedDeployment(id, true, activeHero);
      } else if (type === 'spell') {
        engineRef.current.setSelectedSpell(id);
      } else if (type === 'siege') {
        engineRef.current.setSelectedSiege(id);
      } else {
        engineRef.current.setSelectedDeployment(id, false, null);
      }
    }
  };

  const handleSelectTroop = (troopId: string | null, isHero?: boolean) => {
    if (isHero) {
      handleSelectDeployment(activeHero.id, 'hero');
    } else if (troopId) {
      handleSelectDeployment(troopId, 'troop');
    }
  };

  const handleSelectSpell = (spellId: string) => {
    handleSelectDeployment(spellId, 'spell');
  };

  const handleSelectSiege = (siegeId: string) => {
    handleSelectDeployment(siegeId, 'siege');
  };

  const handleTriggerHeroSkill = () => {
    if (cooldownSec > 0 || !engineRef.current) return;
    const ok = triggerHeroSkill(activeHero.id);
    if (ok) {
      engineRef.current.triggerHeroSkill(activeHero.id);
      sounds.playHorn();
    }
  };

  const handleSurrender = () => {
    if (engineRef.current) {
      engineRef.current.endBattle();
    }
  };

  const handleRetreat = () => {
    if (hasReturned) return;
    setHasReturned(true);
    if (engineRef.current) {
      engineRef.current.destroy();
      engineRef.current = null;
    }
    endBattle(true);
  };

  const handleCycleSpeed = () => {
    const nextSpeed = battleSpeed === 1 ? 2 : battleSpeed === 2 ? 4 : 1;
    setBattleSpeed(nextSpeed);
    if (engineRef.current) engineRef.current.setSpeed(nextSpeed);
  };

  const handleRotateCamera = (degrees: number) => {
    if (engineRef.current) engineRef.current.rotateCamera(degrees);
  };

  const handleReturnToVillage = () => {
    if (hasReturned) return;
    setHasReturned(true);

    applyBattleResult(
      stars,
      destruction,
      {
        gold: lootStolen.gold,
        elixir: lootStolen.elixir,
        wood: Math.floor(lootStolen.gold * 0.7),
        iron: Math.floor(lootStolen.elixir * 0.5),
        gems: stars === 3 ? 15 : stars === 2 ? 10 : stars === 1 ? 5 : 0,
      },
      [],
      180 - timeRemaining
    );

    if (activeClanWarTargetBaseId) {
      executeClanWarAttack(activeClanWarTargetBaseId, stars, destruction);
      setActiveClanWarTargetBaseId(null);
    }

    setScreen('village');
  };

  // Prepare data arrays for BattleHUD
  const deploymentTroops = useMemo(() => {
    return ALL_TROOPS.map((t) => ({
      troopId: t.id,
      count: trainedTroops[t.id] || 0,
      deployed: 0,
    }));
  }, [trainedTroops]);

  const spellsList = useMemo(() => {
    return ALL_SPELLS.map((s) => ({
      id: s.id,
      nameAr: s.nameAr,
      count: trainedSpells[s.id] || 0,
      icon: s.icon,
    }));
  }, [trainedSpells]);

  const siegeList = useMemo(() => {
    return ALL_SIEGE_MACHINES.map((sm) => ({
      id: sm.id,
      nameAr: sm.nameAr,
      count: trainedSiege[sm.id] || 0,
      icon: sm.icon,
    }));
  }, [trainedSiege]);

  const bossInfo = bossHp
    ? {
        nameAr: bossHp.name,
        currentHp: Math.max(0, bossHp.current),
        maxHp: bossHp.max,
        defeated: bossHp.current <= 0,
      }
    : null;

  return (
    <div className="relative w-full h-full select-none overflow-hidden bg-[#0B0E14] text-white font-sans dir-rtl" dir="rtl">
      {/* 3D Battle Arena Viewport */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      {/* Upgraded AAA Battle HUD */}
      <BattleHUD
        timeRemainingSeconds={timeRemaining}
        stars={stars}
        destruction={destruction}
        lootStolen={lootStolen}
        deploymentTroops={deploymentTroops}
        selectedTroopId={deployType === 'troop' ? selectedDeployId : null}
        onSelectTroop={handleSelectTroop}
        activeHero={activeHero}
        heroDeployed={heroDeployed}
        heroSkillReady={cooldownSec <= 0}
        heroSkillCooldownUntil={heroSkillCooldownUntil}
        onTriggerHeroSkill={handleTriggerHeroSkill}
        onSurrender={handleSurrender}
        onRetreat={handleRetreat}
        bossInfo={bossInfo}
        onRotateCamera={handleRotateCamera}
        battleSpeed={battleSpeed}
        onCycleSpeed={handleCycleSpeed}
        weather={currentWeather}
        activePet={activePet}
        spells={spellsList}
        selectedSpellId={deployType === 'spell' ? selectedDeployId : null}
        onSelectSpell={handleSelectSpell}
        siegeMachines={siegeList}
        selectedSiegeId={deployType === 'siege' ? selectedDeployId : null}
        onSelectSiege={handleSelectSiege}
      />

      {/* Battle Finished Result Modal */}
      {isBattleOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700/80 rounded-2xl p-6 shadow-2xl text-center">
            <div className="mb-4">
              <h2 className="text-2xl font-black text-amber-400 mb-1">
                {battleVictory ? 'نصر مؤزر أسطوري!' : 'انتهاء المعركة'}
              </h2>
              <p className="text-xs text-slate-400">على أرض: {targetPlace.nameAr}</p>
            </div>

            {/* Stars */}
            <div className="flex items-center justify-center gap-3 mb-4">
              {[1, 2, 3].map((starIdx) => (
                <Star
                  key={starIdx}
                  className={`w-10 h-10 transition-all ${
                    stars >= starIdx
                      ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-bounce'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>

            {/* Destruction Stat */}
            <div className="bg-slate-800/60 rounded-xl p-3 mb-4 border border-slate-700/50">
              <div className="text-xs text-slate-400 mb-1">نسبة التدمير الإجمالية</div>
              <div className="text-2xl font-extrabold text-amber-300">{destruction}%</div>
            </div>

            {/* Loot Gained */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-slate-800/60 rounded-xl p-2.5 border border-amber-500/20 flex items-center justify-center gap-2">
                <Coins className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-sm text-amber-300">+{lootStolen.gold}</span>
              </div>
              <div className="bg-slate-800/60 rounded-xl p-2.5 border border-purple-500/20 flex items-center justify-center gap-2">
                <FlaskConical className="w-4 h-4 text-purple-400" />
                <span className="font-bold text-sm text-purple-300">+{lootStolen.elixir}</span>
              </div>
            </div>

            {/* 12-Hour Shield Notice if >= 60% */}
            {destruction >= 60 && (
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-2.5 mb-5 flex items-center justify-center gap-2 text-xs font-bold text-emerald-400">
                <Shield className="w-4 h-4" />
                <span>تم تفعيل درع حماية القرية التلقائي لمدة 12 ساعة!</span>
              </div>
            )}

            {/* Return Button */}
            <button
              onClick={handleReturnToVillage}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 font-black text-sm hover:brightness-110 active:scale-98 shadow-lg transition"
            >
              العودة إلى القرية وجمع الغنائم
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
