import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { audioManager, sounds } from '../utils/AudioManager';
import { useGameStore } from '../store/useGameStore';
import {
  createTownHall,
  createHeroModel,
  createPetModel,
} from '../utils/Models';
import {
  Play,
  Settings,
  Info,
  Volume2,
  VolumeX,
  Music,
  Shield,
  X,
  Crown,
  User,
  LogIn,
  Check,
  CheckCircle2,
} from 'lucide-react';

interface TitleScreenProps {
  onStartGame: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

interface ChieftainProfile {
  name: string;
  title: string;
  avatar: string;
  clanName: string;
  level: number;
}

const AVATAR_OPTIONS = ['👑', '⚔️', '🦅', '🦁', '🛡️', '🐉', '⚡', '🏹', '🔥', '🧙‍♂️'];
const TITLE_OPTIONS = [
  'سيد الجيوش',
  'فارس الصحراء',
  'قائد الكتائب',
  'صقر قريش',
  'حامي العرين',
  'فاتح القلاع',
  'أمير الحرب',
];

const CHIEFTAIN_STORAGE_KEY = 'harb_al_kataiba_chieftain_profile';

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStartGame,
  isMuted = false,
  onToggleMute,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showCredits, setShowCredits] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [musicActive, setMusicActive] = useState<boolean>(false);

  // Chieftain Profile State
  const [profile, setProfile] = useState<ChieftainProfile>(() => {
    try {
      const saved = localStorage.getItem(CHIEFTAIN_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return {
      name: 'القائد الأعلى',
      title: 'سيد الجيوش',
      avatar: '👑',
      clanName: 'كتائب النصر الأسطورية',
      level: 1,
    };
  });

  const [inputName, setInputName] = useState<string>(profile.name);
  const [inputTitle, setInputTitle] = useState<string>(profile.title);
  const [inputAvatar, setInputAvatar] = useState<string>(profile.avatar);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return !!localStorage.getItem(CHIEFTAIN_STORAGE_KEY);
  });

  const { resetAllProgress, townHallLevel, playerTrophies } = useGameStore();

  // 3D Cinematic Scene with Slowly Rotating Town Hall and Flying Sparks
  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Detect software WebGL
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.032);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 7.0, 16.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Lighting: Warm Key Light and Sapphire Rim Light
    const ambientLight = new THREE.AmbientLight(0x334155, 1.3);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffedd5, 0x0f172a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfef08a, 2.2);
    keyLight.position.set(14, 22, 12);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rimLight.position.set(-16, 12, -14);
    scene.add(rimLight);

    const fireGlow = new THREE.PointLight(0xf59e0b, 2.8, 20, 1.2);
    fireGlow.position.set(0, 3.5, 0);
    scene.add(fireGlow);

    // Central Citadel Dais Group
    const citadelGroup = new THREE.Group();
    scene.add(citadelGroup);

    // Raised Circular Obsidian Platform
    const daisGeo = new THREE.CylinderGeometry(7.2, 7.8, 1.0, 36);
    const daisMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.35,
      metalness: 0.6,
    });
    const daisMesh = new THREE.Mesh(daisGeo, daisMat);
    daisMesh.position.y = -0.5;
    daisMesh.receiveShadow = !isSoftwareGl;
    citadelGroup.add(daisMesh);

    // Gold Inlaid Outer Runic Ring
    const ringGeo = new THREE.TorusGeometry(7.2, 0.16, 12, 48);
    ringGeo.rotateX(Math.PI / 2);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.2,
      metalness: 0.95,
    });
    const ringMesh = new THREE.Mesh(ringGeo, goldMat);
    ringMesh.position.y = 0.02;
    citadelGroup.add(ringMesh);

    // Majestic Town Hall (Level 15) at Center
    const townHall = createTownHall(15);
    townHall.position.set(0, 0.4, 0);
    townHall.scale.set(1.15, 1.15, 1.15);
    citadelGroup.add(townHall);

    // 3 Legendary Heroes Standing Guard Around Dais
    const heroNav = createHeroModel('navigator');
    heroNav.position.set(3.5, 0.2, 2.2);
    heroNav.rotation.y = -Math.PI / 4;
    heroNav.scale.set(1.1, 1.1, 1.1);
    citadelGroup.add(heroNav);

    const heroDesert = createHeroModel('desert_master');
    heroDesert.position.set(-3.5, 0.2, 2.2);
    heroDesert.rotation.y = Math.PI / 4;
    heroDesert.scale.set(1.1, 1.1, 1.1);
    citadelGroup.add(heroDesert);

    const heroFrost = createHeroModel('frost_monarch');
    heroFrost.position.set(0, 0.2, 4.4);
    heroFrost.rotation.y = 0;
    heroFrost.scale.set(1.1, 1.1, 1.1);
    citadelGroup.add(heroFrost);

    // Dragonling Companion at Foot of Town Hall
    const petDragon = createPetModel('dragonling');
    petDragon.position.set(2.0, 0.4, -2.5);
    petDragon.rotation.y = Math.PI * 0.8;
    petDragon.scale.set(0.9, 0.9, 0.9);
    citadelGroup.add(petDragon);

    // ==========================================
    // 🔥 FLYING EMBERS & SWIRLING SPARKS SYSTEM
    // ==========================================
    const emberCount = isSoftwareGl ? 120 : 420;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    const emberColors = new Float32Array(emberCount * 3);
    const emberMeta = new Float32Array(emberCount * 4); // [velY, swaySpeed, phase, maxHeight]

    const emberColorPalette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xfde047),
      new THREE.Color(0xf59e0b),
      new THREE.Color(0xea580c),
      new THREE.Color(0xd97706),
      new THREE.Color(0xef4444),
    ];

    for (let i = 0; i < emberCount; i++) {
      const radius = 1.2 + Math.random() * 8.5;
      const angle = Math.random() * Math.PI * 2;

      emberPos[i * 3] = Math.cos(angle) * radius;
      emberPos[i * 3 + 1] = Math.random() * 11 - 1.0;
      emberPos[i * 3 + 2] = Math.sin(angle) * radius;

      const col = emberColorPalette[Math.floor(Math.random() * emberColorPalette.length)];
      emberColors[i * 3] = col.r;
      emberColors[i * 3 + 1] = col.g;
      emberColors[i * 3 + 2] = col.b;

      emberMeta[i * 4 + 0] = 0.45 + Math.random() * 1.1; // upward speed
      emberMeta[i * 4 + 1] = 1.0 + Math.random() * 2.5; // sway frequency
      emberMeta[i * 4 + 2] = Math.random() * Math.PI * 2; // phase
      emberMeta[i * 4 + 3] = 9.0 + Math.random() * 5.0; // ceiling
    }

    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));

    // Procedural Glowing Ember Canvas Texture
    const emberCanvas = document.createElement('canvas');
    emberCanvas.width = 64;
    emberCanvas.height = 64;
    const emberCtx = emberCanvas.getContext('2d');
    if (emberCtx) {
      const grad = emberCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(254, 240, 138, 0.95)');
      grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.6)');
      grad.addColorStop(0.8, 'rgba(234, 88, 12, 0.25)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      emberCtx.fillStyle = grad;
      emberCtx.fillRect(0, 0, 64, 64);
    }
    const emberTexture = new THREE.CanvasTexture(emberCanvas);

    const emberMat = new THREE.PointsMaterial({
      size: 0.48,
      vertexColors: true,
      map: emberTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    // Subtle pointer parallax
    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    // Handle Window Resize
    const onResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Slow majestic pan around the citadel
      const camRadius = 16.5;
      const camSpeed = 0.07;
      const targetCamX = Math.sin(elapsed * camSpeed) * camRadius + mouseX * 1.5;
      const targetCamZ = Math.cos(elapsed * camSpeed) * camRadius;
      const targetCamY = 7.0 + Math.sin(elapsed * 0.12) * 0.8 + mouseY * 1.2;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;
      camera.lookAt(0, 2.8, 0);

      // Slow rotation of dais and town hall in the dark
      citadelGroup.rotation.y = elapsed * 0.04;

      // Pulse fire glow
      fireGlow.intensity = 2.6 + Math.sin(elapsed * 4.5) * 0.45 + Math.cos(elapsed * 8.0) * 0.25;

      // Update Flying Embers with turbulence & vortex
      const posArr = emberGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        const velY = emberMeta[i * 4 + 0];
        const swaySpeed = emberMeta[i * 4 + 1];
        const phase = emberMeta[i * 4 + 2];
        const maxHeight = emberMeta[i * 4 + 3];

        posArr[i * 3 + 1] += velY * delta;

        const vortexSpeed = 0.15;
        const currentX = posArr[i * 3];
        const currentZ = posArr[i * 3 + 2];
        const cosV = Math.cos(vortexSpeed * delta);
        const sinV = Math.sin(vortexSpeed * delta);

        posArr[i * 3] = currentX * cosV - currentZ * sinV + Math.sin(elapsed * swaySpeed + phase) * 0.018;
        posArr[i * 3 + 2] = currentX * sinV + currentZ * cosV + Math.cos(elapsed * swaySpeed + phase) * 0.018;

        if (posArr[i * 3 + 1] > maxHeight) {
          posArr[i * 3 + 1] = -0.5 + Math.random() * 0.6;
          const spawnR = 1.2 + Math.random() * 7.5;
          const spawnA = Math.random() * Math.PI * 2;
          posArr[i * 3] = Math.cos(spawnA) * spawnR;
          posArr[i * 3 + 2] = Math.sin(spawnA) * spawnR;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);

      daisGeo.dispose();
      daisMat.dispose();
      ringGeo.dispose();
      goldMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      emberTexture.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleStartGameClick = () => {
    sounds.playFanfare();
    setIsTransitioning(true);
    setTimeout(() => {
      onStartGame();
    }, 700);
  };

  const handleToggleMusic = () => {
    if (musicActive) {
      audioManager.stopMusic();
      setMusicActive(false);
    } else {
      audioManager.startMusic();
      setMusicActive(true);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ChieftainProfile = {
      name: inputName.trim() || 'القائد الأعلى',
      title: inputTitle || 'سيد الجيوش',
      avatar: inputAvatar || '👑',
      clanName: profile.clanName || 'كتائب النصر الأسطورية',
      level: townHallLevel || 1,
    };
    setProfile(updated);
    setIsLoggedIn(true);
    try {
      localStorage.setItem(CHIEFTAIN_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
    setShowLoginModal(false);
    sounds.playUpgrade();
  };

  const handleQuickGuestLogin = () => {
    const guest: ChieftainProfile = {
      name: 'محارب الصحراء',
      title: 'فارس الكتائب',
      avatar: '⚔️',
      clanName: 'كتائب النصر الأسطورية',
      level: townHallLevel || 1,
    };
    setProfile(guest);
    setIsLoggedIn(true);
    try {
      localStorage.setItem(CHIEFTAIN_STORAGE_KEY, JSON.stringify(guest));
    } catch {
      // Ignore
    }
    setShowLoginModal(false);
    sounds.playCollect();
  };

  const handleResetConfirm = () => {
    resetAllProgress();
    setConfirmReset(false);
    setShowSettings(false);
    sounds.playVictory();
  };

  return (
    <div className="absolute inset-0 z-50 overflow-hidden select-none font-sans text-right dir-rtl" dir="rtl">
      {/* 3D Cinematic Background Viewport */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Atmospheric Vignette & Radial Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_25%,rgba(11,14,20,0.8)_75%,#0B0E14_100%)]" />

      {/* Interactive UI Overlay Container */}
      <div className="relative w-full h-full flex flex-col justify-between p-6 sm:p-8 z-10">
        {/* Top Bar: Brand Crest, Login CTA, Music & Audio Toggles */}
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between pointer-events-auto gap-3">
          {/* Studio Brand Crest */}
          <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl border border-amber-500/30 shadow-lg">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 shadow">
              <Crown className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <div className="text-xs font-black text-amber-300 tracking-wide">حَرْبُ الكَتَائِب</div>
              <div className="text-[10px] text-slate-400">الإصدار الأسطوري 2.5 • AAA Edition</div>
            </div>
          </div>

          {/* Right Action Cluster: Login / Profile Badge, Ambient Music, Sound Toggle */}
          <div className="flex items-center gap-2.5">
            {/* Ambient Music Toggle */}
            <button
              onClick={() => {
                sounds.playClick();
                handleToggleMusic();
              }}
              className={`w-11 h-11 rounded-2xl glass-panel border flex items-center justify-center transition cursor-pointer shadow-lg active:scale-95 ${
                musicActive ? 'border-amber-400 text-amber-300 bg-amber-500/20' : 'border-slate-700 text-slate-400'
              }`}
              title={musicActive ? 'إيقاف الموسيقى الملحمية' : 'تشغيل الموسيقى الملحمية'}
            >
              <Music className="w-5 h-5" />
            </button>

            {/* Chieftain Profile / Login Button */}
            {isLoggedIn ? (
              <button
                onClick={() => {
                  sounds.playClick();
                  setInputName(profile.name);
                  setInputTitle(profile.title);
                  setInputAvatar(profile.avatar);
                  setShowLoginModal(true);
                }}
                className="flex items-center gap-2.5 glass-panel px-3.5 py-1.5 rounded-2xl border border-amber-500/40 hover:border-amber-400 transition cursor-pointer shadow-lg active:scale-95 text-right"
                title="الملف الشخصي للقائد"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-lg shadow">
                  {profile.avatar}
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1">
                    <span>{profile.name}</span>
                    <span className="text-[9px] px-1 py-0.2 bg-amber-500/20 text-amber-300 rounded font-bold border border-amber-500/30">
                      قاعة {townHallLevel}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium">
                    {profile.title} • {playerTrophies} 🏆
                  </div>
                </div>
              </button>
            ) : (
              <button
                onClick={() => {
                  sounds.playClick();
                  setShowLoginModal(true);
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-2xl btn-glass border border-amber-500/40 text-amber-300 hover:text-white transition cursor-pointer shadow-lg active:scale-95 text-xs font-bold"
              >
                <LogIn className="w-4 h-4 text-amber-400" />
                <span>تسجيل الدخول</span>
              </button>
            )}

            {/* Sound Toggle */}
            {onToggleMute && (
              <button
                onClick={() => {
                  sounds.playClick();
                  onToggleMute();
                }}
                className="w-11 h-11 rounded-2xl glass-panel border border-slate-700 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition cursor-pointer shadow-lg active:scale-95"
                title={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              >
                {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
              </button>
            )}
          </div>
        </div>

        {/* Center Showcase: Metallic Gold Grand Title Logo Lockup */}
        <div className="flex flex-col items-center text-center my-auto max-w-3xl mx-auto pointer-events-auto">
          {/* Royal Shield Sigil */}
          <div className="relative mb-3 flex items-center justify-center">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 p-0.5 shadow-2xl shadow-amber-500/30 flex items-center justify-center">
              <div className="w-full h-full bg-[#0B0E14] rounded-3xl flex items-center justify-center border border-amber-500/20">
                <Shield className="w-11 h-11 text-amber-400 stroke-[1.8] drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]" />
              </div>
            </div>
          </div>

          {/* Grand Metallic Gold Logo as strictly requested: Tajawal 900, Linear Gradient to bottom #FFD700 -> #B8860B */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-2 metallic-gold-logo drop-shadow-[0_8px_20px_rgba(218,165,32,0.45)]">
            حَرْبُ الكَتَائِب
          </h1>

          <div className="text-xs sm:text-sm tracking-[0.45em] uppercase text-amber-300/90 font-bold mb-4 font-heading">
            BRIGADE WARS
          </div>

          <p className="text-slate-300 text-xs sm:text-sm max-w-lg leading-relaxed mb-8 text-center drop-shadow">
            ابنِ قريتك الإمبراطورية، درّب 25 صنفاً من الجيوش والفرسان وآلات الحصار، وقد أبطالك الخالدين السبعة لدك حصون الأعداء في حروب ملحمية ثلاثية الأبعاد.
          </p>

          {/* Primary CTA Button: Start Game */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md justify-center">
            <button
              onClick={handleStartGameClick}
              className="w-full sm:w-auto flex-1 px-8 py-4 rounded-2xl btn-royal-gold text-slate-950 font-black text-base sm:text-lg flex items-center justify-center gap-3 shadow-2xl cursor-pointer"
            >
              <Play className="w-6 h-6 fill-slate-950" />
              <span>ابدأ اللعب الآن</span>
            </button>
          </div>

          {/* Secondary Buttons: Settings & Credits */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={() => {
                sounds.playClick();
                setShowSettings(true);
              }}
              className="px-5 py-2.5 rounded-xl btn-glass text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span>الإعدادات</span>
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setShowCredits(true);
              }}
              className="px-5 py-2.5 rounded-xl btn-glass text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <Info className="w-4 h-4 text-sky-400" />
              <span>عن اللعبة</span>
            </button>
          </div>
        </div>

        {/* Bottom Banner: Feature Pills */}
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-2 pointer-events-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] font-bold text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>قاعة القيادة من 1 إلى 15</span>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              <span>10 بنّائين مجاناً</span>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              <span>حروب تحالفات 48 ساعة</span>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>مجانية 100% بدون P2W</span>
            </span>
          </div>

          <div className="text-[10px] text-slate-500 tracking-wider">
            محرك WebGL 3D ثلاثي الأبعاد • نظام جمر متطاير حي • موسيقى ملحمية ومؤثرات حية
          </div>
        </div>
      </div>

      {/* Login & Chieftain Profile Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
          <form
            onSubmit={handleSaveProfile}
            className="w-full max-w-md glass-panel-gold rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100"
          >
            <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 shadow">
                  <User className="w-5 h-5 fill-slate-950" />
                </div>
                <div>
                  <h3 className="text-base font-black text-amber-300">تسجيل الدخول • هوية القائد</h3>
                  <p className="text-[10px] text-slate-400">تخصيص اسم القائد وشعار الكتيبة الخاص بك</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Avatar Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">اختر شعار القائد:</label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    type="button"
                    key={av}
                    onClick={() => {
                      sounds.playClick();
                      setInputAvatar(av);
                    }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 border transition ${
                      inputAvatar === av
                        ? 'border-amber-400 bg-amber-500/25 scale-110 shadow-lg shadow-amber-500/20'
                        : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">اسم القائد المحارب:</label>
              <input
                type="text"
                required
                maxLength={24}
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="مثال: صقر قريش، القائد طارق..."
                className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Title Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">لقب القيادة العسكرية:</label>
              <div className="grid grid-cols-2 gap-1.5">
                {TITLE_OPTIONS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => {
                      sounds.playClick();
                      setInputTitle(t);
                    }}
                    className={`p-2 rounded-xl text-[11px] font-bold border transition text-center truncate ${
                      inputTitle === t
                        ? 'border-amber-400 bg-amber-500/20 text-amber-300 shadow'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Clan Affiliation Note */}
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>التحالف المنتمي إليه:</span>
              <span className="font-bold text-amber-300">{profile.clanName}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleQuickGuestLogin}
                className="py-2.5 px-4 rounded-xl btn-glass text-xs font-bold text-slate-300 hover:text-white transition"
              >
                دخول كضيف
              </button>

              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl btn-royal-gold text-slate-950 font-black text-xs hover:brightness-110 active:scale-98 shadow transition flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>تأكيد وتسجيل الدخول</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md glass-panel-gold rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
              <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
                <Settings className="w-5 h-5 text-amber-400" />
                <span>إعدادات اللعبة</span>
              </h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Ambient Music Setting */}
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-200">الموسيقى الخلفية الإجرائية</div>
                <div className="text-[11px] text-slate-400">ألحان ملحمية هادئة تعزف بنظام Web Audio API</div>
              </div>
              <button
                onClick={handleToggleMusic}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  musicActive
                    ? 'bg-amber-950 text-amber-300 border border-amber-600'
                    : 'bg-slate-850 text-slate-400 border border-slate-700'
                }`}
              >
                <Music className="w-4 h-4" />
                <span>{musicActive ? 'تعمل' : 'موقفة'}</span>
              </button>
            </div>

            {/* Audio Setting */}
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-200">المؤثرات الصوتية والمدافع</div>
                <div className="text-[11px] text-slate-400">أصوات المعارك، تدمير المباني، وهتاف الجيوش</div>
              </div>
              {onToggleMute && (
                <button
                  onClick={() => {
                    sounds.playClick();
                    onToggleMute();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isMuted
                      ? 'bg-red-950 text-red-300 border border-red-800'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isMuted ? 'مكتوم' : 'مفعل'}</span>
                </button>
              )}
            </div>

            {/* Graphics Preset */}
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-200">جودة الجرافيك والظلال</div>
                <div className="text-[11px] text-slate-400">محرك PBR عالي الدقة مع جزيئات الجمر المتطاير</div>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
                فائق AAA
              </span>
            </div>

            {/* Reset Progress Section */}
            <div className="p-3.5 rounded-2xl bg-red-950/30 border border-red-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-red-300">إعادة ضبط اللعبة</div>
                  <div className="text-[10px] text-slate-400">مسح البيانات والبدء بقرية جديدة من المستوى 1</div>
                </div>
                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="px-3 py-1.5 rounded-xl bg-red-900/60 hover:bg-red-900 text-red-200 border border-red-600/50 text-xs font-bold transition"
                  >
                    إعادة ضبط
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleResetConfirm}
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black transition"
                    >
                      تأكيد المسح
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs"
                    >
                      إلغاء
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credits Modal */}
      {showCredits && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-lg glass-panel-gold rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
              <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <span>عن لعبة حرب الكتائب (Brigade Wars)</span>
              </h3>
              <button
                onClick={() => setShowCredits(false)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed max-h-80 overflow-y-auto pr-1">
              <p>
                <strong className="text-amber-300">حرب الكتائب</strong> هي لعبة استراتيجية كبرى ثلاثية الأبعاد تنبض بالروح العربية الأصيلة، بُنيت لتقدم تجربة تضاهي وتتجاوز ألعاب الاستراتيجية العالمية في عمق التكتيك وجمال الرسوم.
              </p>

              <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5 text-[11px]">
                <div className="font-bold text-amber-400">ركائز المحرك التقني:</div>
                <div>• رسوم ثلاثية الأبعاد إجرائية حية مبنية بمكتبة Three.js مع إضاءة PBR ونظام جمر متطاير سينمائي.</div>
                <div>• مؤثرات صوتية وموسيقى إجرائية حية 100% بدون ملفات خارجية عبر Web Audio API.</div>
                <div>• إدارة مركزية فائقة الدقة لحالة اللعبة عبر Zustand لضمان الاستقرار ومنع الثغرات.</div>
                <div>• هوية بصرية ملكية داكنة (Royal Dark) بخط تجوال وألوان الذهب والكهرمان.</div>
              </div>
            </div>

            <button
              onClick={() => setShowCredits(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-slate-950 font-black text-xs hover:brightness-110 active:scale-98 shadow transition"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Cinematic Fade-to-Black Transition Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#0B0E14] pointer-events-none transition-opacity duration-700 ease-in-out flex flex-col items-center justify-center gap-3 ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 animate-spin">
          <Shield className="w-6 h-6" />
        </div>
        <div className="text-xs font-bold text-amber-300 font-mono tracking-wider">
          جاري استحضار القرية الإمبراطورية...
        </div>
      </div>
    </div>
  );
};
