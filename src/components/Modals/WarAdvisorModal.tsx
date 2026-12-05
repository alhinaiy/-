import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ALL_TROOPS } from '../../data/initialData';
import { sounds } from '../../audio/soundEffects';
import {
  X,
  Send,
  Mic,
  MicOff,
  Bot,
  Sparkles,
  Trash2,
  Shield,
  Swords,
  BookOpen,
  Volume2,
  AlertCircle,
  Loader2,
  Radio,
} from 'lucide-react';

type RoleId = 'strategist' | 'camp_advisor' | 'lore_master';
type ModelMode = 'fast' | 'general' | 'deep';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  modelLabel?: string;
}

interface VoiceTranscriptItem {
  id: string;
  speaker: 'user' | 'model';
  text: string;
}

const ROLES: Array<{
  id: RoleId;
  title: string;
  subtitle: string;
  welcome: string;
  icon: React.ReactNode;
  suggestions: string[];
}> = [
  {
    id: 'strategist',
    title: 'القائد التكتيكي',
    subtitle: 'خطط الهجوم، التعاويذ، والأبطال',
    welcome:
      'مرحباً أيها القائد! أنا القائد التكتيكي الأعلى. أخبرني أي حصن أو زعيم تستعد لاقتحامه وسأرسم لك خطة الهجوم المثلى بناءً على قواتك الحالية.',
    icon: <Swords className="w-4 h-4 text-red-400" />,
    suggestions: [
      'اقترح خطة هجوم مناسبة لقواتي الحالية في المعسكر',
      'متى أستخدم تعويذة التجميد والغضب معاً؟',
      'كيف أهزم زعيم كهف التنانين بأقل خسائر؟',
    ],
  },
  {
    id: 'camp_advisor',
    title: 'مستشار المعسكر والقرية',
    subtitle: 'تشكيلة الجيش، الموارد، والترقيات',
    welcome:
      'أهلاً بك في غرفة الإمداد! سأساعدك في موازنة مساحة المعسكر، تقليل استهلاك الإكسير والحديد، وترتيب أولويات ترقية قاعة القيادة والبنّائين.',
    icon: <Shield className="w-4 h-4 text-amber-400" />,
    suggestions: [
      'قيّم تشكيلة معسكري الحالية واقترح تعديلاً متوازناً',
      'ما أول مبنى يجب أن أرقّيه بمواردي الحالية؟',
      'أريد تشكيلة اقتصادية لنهب الذهب والإكسير بسرعة',
    ],
  },
  {
    id: 'lore_master',
    title: 'حكيم الأساطير',
    subtitle: 'تاريخ الأبطال والتآزر العنصري',
    welcome:
      'حياك الله في خزانة الحكمة! اسألني عن تاريخ الأبطال المخلدين العشرة، أسرار التآزر بين العناصر (الماء والجليد والنار والأرض)، وحكايات الممالك الـ 25.',
    icon: <BookOpen className="w-4 h-4 text-purple-400" />,
    suggestions: [
      'ما أقوى تآزر عنصري بين بطلين في اللعبة؟',
      'احكِ لي عن قدرات الربان وملك الصقيع',
      'ما أسرار الأماكن الخاصة وزعمائها؟',
    ],
  },
];

const MODEL_MODES: Array<{ id: ModelMode; label: string; badge: string }> = [
  { id: 'fast', label: 'سريع', badge: 'gemini-3.1-flash-lite' },
  { id: 'general', label: 'متوازن', badge: 'gemini-4-hydrogen' },
  { id: 'deep', label: 'تفكير عميق', badge: 'gemini-4-hydrogen (تحليل)' },
];

function float32ToPcm16Base64(float32: Float32Array): string {
  const pcm16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function pcm24kBase64ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

export const WarAdvisorModal: React.FC = () => {
  const {
    townHallLevel,
    playerLevel,
    armyCamp,
    trainedTroops,
    armyHousingUsed,
    maxArmyHousing,
    resources,
    heroes,
    activeHeroId,
    closeModal,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'chat' | 'voice'>('chat');
  const [roleId, setRoleId] = useState<RoleId>('strategist');
  const [modelMode, setModelMode] = useState<ModelMode>('general');
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [histories, setHistories] = useState<Record<RoleId, ChatMessage[]>>(() => ({
    strategist: [{ id: 'w_strat', role: 'model', text: ROLES[0].welcome }],
    camp_advisor: [{ id: 'w_camp', role: 'model', text: ROLES[1].welcome }],
    lore_master: [{ id: 'w_lore', role: 'model', text: ROLES[2].welcome }],
  }));

  // Live Voice Conversation state & refs
  const [voiceStatus, setVoiceStatus] = useState<
    'idle' | 'connecting' | 'live' | 'error'
  >('idle');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [isMutedMic, setIsMutedMic] = useState<boolean>(false);
  const [isModelSpeaking, setIsModelSpeaking] = useState<boolean>(false);
  const [voiceNudge, setVoiceNudge] = useState<string>('');
  const [transcripts, setTranscripts] = useState<VoiceTranscriptItem[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const isLiveRef = useRef<boolean>(false);
  const isMutedMicRef = useRef<boolean>(false);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const currentRole = ROLES.find((r) => r.id === roleId) || ROLES[0];
  const messages = histories[roleId];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcripts]);

  useEffect(() => {
    isMutedMicRef.current = isMutedMic;
  }, [isMutedMic]);

  const stopQueuedOutputAudio = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Ignore already-stopped source
      }
    });
    activeSourcesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsModelSpeaking(false);
  }, []);

  const stopVoiceSession = useCallback(() => {
    isLiveRef.current = false;
    stopQueuedOutputAudio();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore WS close errors
      }
      wsRef.current = null;
    }

    setVoiceStatus('idle');
    setIsModelSpeaking(false);
  }, [stopQueuedOutputAudio]);

  // Ensure mic & WebSocket always tear down on modal unmount
  useEffect(() => {
    return () => {
      stopVoiceSession();
    };
  }, [stopVoiceSession]);

  const buildGameContext = () => {
    const merged = { ...armyCamp, ...trainedTroops };
    const topTroops = ALL_TROOPS.filter((t) => (merged[t.id] || 0) > 0)
      .slice(0, 12)
      .map((t) => ({ nameAr: t.nameAr, count: merged[t.id] }));
    const activeHero = heroes.find((h) => h.id === activeHeroId);

    return {
      townHallLevel,
      playerLevel,
      armyHousingUsed,
      maxArmyHousing,
      resources,
      topTroops,
      activeHeroName: activeHero?.nameAr || 'الربان',
    };
  };

  const sendChatMessage = async (textOverride?: string) => {
    const text = (textOverride ?? inputText).trim();
    if (!text || isSending) return;

    sounds.playClick();
    setChatError(null);
    if (!textOverride) setInputText('');

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text,
    };

    const priorHistory = messages
      .filter((m) => !m.id.startsWith('w_'))
      .map((m) => ({ role: m.role, text: m.text }));

    setHistories((prev) => ({
      ...prev,
      [roleId]: [...prev[roleId], userMsg],
    }));

    setIsSending(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: priorHistory,
          modelMode,
          roleId,
          gameContext: buildGameContext(),
        }),
      });

      const data = (await res.json()) as { reply?: string; model?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || `فشل الطلب (${res.status})`);
      }

      const modelMsg: ChatMessage = {
        id: `m_${Date.now()}`,
        role: 'model',
        text: data.reply,
        modelLabel: data.model,
      };

      setHistories((prev) => ({
        ...prev,
        [roleId]: [...prev[roleId], modelMsg],
      }));
      sounds.playCollect();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'تعذر الاتصال بخدمة المستشار.';
      setChatError(msg);
      sounds.playError();
    } finally {
      setIsSending(false);
    }
  };

  const clearCurrentThread = () => {
    sounds.playClick();
    setChatError(null);
    setHistories((prev) => ({
      ...prev,
      [roleId]: [{ id: `w_${roleId}_${Date.now()}`, role: 'model', text: currentRole.welcome }],
    }));
  };

  const appendTranscript = useCallback((speaker: 'user' | 'model', chunk: string) => {
    const trimmed = chunk;
    if (!trimmed) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker) {
        const updated = [...prev];
        updated[updated.length - 1] = { ...last, text: last.text + trimmed };
        return updated;
      }
      return [...prev.slice(-30), { id: `tr_${Date.now()}_${Math.random()}`, speaker, text: trimmed }];
    });
  }, []);

  const play24kPcmChunk = useCallback((base64Audio: string) => {
    const ctx = outputAudioCtxRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const floatData = pcm24kBase64ToFloat32(base64Audio);
    if (floatData.length === 0) return;

    const buffer = ctx.createBuffer(1, floatData.length, 24000);
    buffer.getChannelData(0).set(floatData);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startTime = Math.max(now + 0.02, nextStartTimeRef.current);
    nextStartTimeRef.current = startTime + buffer.duration;

    activeSourcesRef.current.add(source);
    setIsModelSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsModelSpeaking(false);
      }
    };

    source.start(startTime);
  }, []);

  const startVoiceSession = async () => {
    if (voiceStatus === 'connecting' || voiceStatus === 'live') return;
    setVoiceError(null);
    setVoiceStatus('connecting');
    setTranscripts([]);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      mediaStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}/live?role=${roleId}`);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (e) => {
          if (!isLiveRef.current || isMutedMicRef.current) return;
          if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
          const base64 = float32ToPcm16Base64(e.inputBuffer.getChannelData(0));
          wsRef.current.send(JSON.stringify({ audio: base64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            ready?: boolean;
            audio?: string;
            interrupted?: boolean;
            inputTranscript?: string;
            outputTranscript?: string;
            error?: string;
          };

          if (msg.ready) {
            isLiveRef.current = true;
            setVoiceStatus('live');
            sounds.playHorn();
          }
          if (msg.error) {
            setVoiceError(msg.error);
            setVoiceStatus('error');
            stopVoiceSession();
            return;
          }
          if (msg.interrupted) {
            stopQueuedOutputAudio();
          }
          if (msg.inputTranscript) {
            appendTranscript('user', msg.inputTranscript);
          }
          if (msg.outputTranscript) {
            appendTranscript('model', msg.outputTranscript);
          }
          if (msg.audio) {
            play24kPcmChunk(msg.audio);
          }
        } catch {
          // Ignore invalid JSON frames
        }
      };

      ws.onerror = () => {
        setVoiceError('تعذر إنشاء اتصال WebSocket للمحادثة الصوتية المباشرة.');
        stopVoiceSession();
        setVoiceStatus('error');
      };

      ws.onclose = () => {
        if (isLiveRef.current) {
          stopVoiceSession();
        }
      };
    } catch (err) {
      const message =
        err instanceof Error && err.name === 'NotAllowedError'
          ? 'يرجى السماح بصلاحية الميكروفون من المتصفح لبدء المحادثة الصوتية.'
          : err instanceof Error
          ? err.message
          : 'فشل تشغيل الميكروفون أو الاتصال الصوتي.';
      setVoiceError(message);
      stopVoiceSession();
      setVoiceStatus('error');
    }
  };

  const sendVoiceTextNudge = () => {
    const txt = voiceNudge.trim();
    if (!txt || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ text: txt }));
    appendTranscript('user', `${txt}\n`);
    setVoiceNudge('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md font-sans dir-rtl"
      dir="rtl"
    >
      <div className="w-full max-w-3xl bg-[#0D111A] border border-amber-500/40 rounded-2xl p-4 shadow-2xl flex flex-col h-[88vh] max-h-[820px] overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 shrink-0 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 shadow">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-amber-300">
                مجلس الحرب والمستشار الذكي (Gemini)
              </h2>
              <p className="text-[11px] text-slate-400">
                محادثات استراتيجية متعددة الأدوار وغرفة عمليات صوتية مباشرة
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopVoiceSession();
              closeModal();
            }}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs: Chat vs Live Voice */}
        <div className="flex gap-2 my-2.5 shrink-0">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>دردشة المستشار متعدد الأدوار</span>
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              activeTab === 'voice'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>محادثة صوتية فورية (Live API)</span>
            {voiceStatus === 'live' && (
              <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
            )}
          </button>
        </div>

        {/* Role Selector (Shared System Instruction Personas) */}
        <div className="grid grid-cols-3 gap-1.5 mb-2.5 shrink-0">
          {ROLES.map((role) => {
            const selected = role.id === roleId;
            return (
              <button
                key={role.id}
                onClick={() => {
                  sounds.playClick();
                  if (voiceStatus === 'live') {
                    stopVoiceSession();
                  }
                  setRoleId(role.id);
                }}
                className={`p-2 rounded-xl border text-right transition cursor-pointer ${
                  selected
                    ? 'bg-slate-800/90 border-amber-500/60 shadow'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs text-amber-200">
                  {role.icon}
                  <span className="truncate">{role.title}</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  {role.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MULTI-TURN CHAT */}
        {activeTab === 'chat' && (
          <div className="flex-1 min-h-0 flex flex-col gap-2">
            {/* Model selector & clear */}
            <div className="flex items-center justify-between gap-2 bg-slate-900/70 border border-slate-800 rounded-xl px-2.5 py-1.5 shrink-0 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-slate-400">وضع الذكاء:</span>
                {MODEL_MODES.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setModelMode(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      modelMode === m.id
                        ? 'bg-amber-500/20 border border-amber-400/60 text-amber-300'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                    title={m.badge}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <button
                onClick={clearCurrentThread}
                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                title="بدء محادثة جديدة"
              >
                <Trash2 className="w-3 h-3" />
                <span>مسح المحادثة</span>
              </button>
            </div>

            {/* Scrollable Messages Thread */}
            <div className="flex-1 min-h-0 overflow-y-auto space-y-2.5 p-2 rounded-xl bg-slate-950/60 border border-slate-800/80">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap shadow ${
                      msg.role === 'user'
                        ? 'bg-amber-600/25 border border-amber-500/40 text-amber-50 rounded-tr-sm'
                        : 'bg-slate-900 border border-slate-700/80 text-slate-100 rounded-tl-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span
                        className={`text-[10px] font-extrabold ${
                          msg.role === 'user' ? 'text-amber-300' : 'text-emerald-400'
                        }`}
                      >
                        {msg.role === 'user' ? 'أنت (القائد)' : currentRole.title}
                      </span>
                      {msg.modelLabel && (
                        <span className="text-[9px] text-slate-500 font-mono">
                          {msg.modelLabel}
                        </span>
                      )}
                    </div>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-end">
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-300 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                    <span>{currentRole.title} يحلل الموقف التكتيكي...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Error Banner */}
            {chatError && (
              <div className="px-3 py-2 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs flex items-center gap-2 shrink-0">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{chatError}</span>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none shrink-0">
              {currentRole.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => sendChatMessage(s)}
                  disabled={isSending}
                  className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-[11px] text-amber-200 transition cursor-pointer disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage();
              }}
              className="flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`اسأل ${currentRole.title} عن خطة المعركة أو معسكر الجيش...`}
                className="flex-1 bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition"
                disabled={isSending}
              />
              <button
                type="submit"
                disabled={isSending || !inputText.trim()}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>إرسال</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: REAL-TIME VOICE CONVERSATION (GEMINI LIVE API) */}
        {activeTab === 'voice' && (
          <div className="flex-1 min-h-0 flex flex-col gap-3">
            {/* Voice Status & Controls */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${
                    voiceStatus === 'live'
                      ? isModelSpeaking
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 scale-105 shadow-lg shadow-amber-500/20'
                        : 'bg-emerald-500/20 border-emerald-400 text-emerald-300 animate-pulse'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  {isModelSpeaking ? (
                    <Volume2 className="w-6 h-6" />
                  ) : (
                    <Radio className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>{currentRole.title} — بث صوتي مباشر</span>
                    <span className="text-[10px] font-mono text-slate-400">gemini-3.8-live</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {voiceStatus === 'idle' && 'اضغط "بدء المحادثة الصوتية" للتحدث مباشرة عبر الميكروفون.'}
                    {voiceStatus === 'connecting' && 'جاري الاتصال بغرفة العمليات الصوتية...'}
                    {voiceStatus === 'live' &&
                      (isModelSpeaking
                        ? 'القائد يتحدث الآن...'
                        : isMutedMic
                        ? 'الميكروفون مكتوم — استمع أو ألغِ الكتم للتحدث.'
                        : 'الميكروفون مفتوح — تحدث الآن بحرية.')}
                    {voiceStatus === 'error' && 'انقطع الاتصال الصوتي.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {voiceStatus === 'live' && (
                  <button
                    onClick={() => setIsMutedMic((m) => !m)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                      isMutedMic
                        ? 'bg-red-950/60 border-red-500/50 text-red-300'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    {isMutedMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    <span>{isMutedMic ? 'إلغاء الكتم' : 'كتم الميكروفون'}</span>
                  </button>
                )}

                {voiceStatus === 'live' || voiceStatus === 'connecting' ? (
                  <button
                    onClick={stopVoiceSession}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition cursor-pointer"
                  >
                    <MicOff className="w-4 h-4" />
                    <span>إنهاء المكالمة</span>
                  </button>
                ) : (
                  <button
                    onClick={startVoiceSession}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>بدء المحادثة الصوتية</span>
                  </button>
                )}
              </div>
            </div>

            {voiceError && (
              <div className="px-3 py-2 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-xs flex items-center gap-2 shrink-0">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{voiceError}</span>
              </div>
            )}

            {/* Live Transcript Thread */}
            <div className="flex-1 min-h-0 overflow-y-auto p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              {transcripts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 text-xs px-4">
                  <Mic className="w-8 h-8 mb-2 opacity-40" />
                  <p>سيظهر هنا النص المباشر لما تقوله وما يرد به المستشار صوتياً لحظة بلحظة.</p>
                </div>
              ) : (
                transcripts.map((item) => (
                  <div
                    key={item.id}
                    className={`flex ${item.speaker === 'user' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                        item.speaker === 'user'
                          ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-100'
                          : 'bg-slate-900 border border-amber-500/30 text-amber-50'
                      }`}
                    >
                      <div className="text-[10px] font-bold mb-0.5 opacity-80">
                        {item.speaker === 'user' ? 'أنت' : currentRole.title}
                      </div>
                      {item.text}
                    </div>
                  </div>
                ))
              )}
              <div ref={transcriptEndRef} />
            </div>

            {/* Optional quick text message during live voice session */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendVoiceTextNudge();
              }}
              className="flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={voiceNudge}
                onChange={(e) => setVoiceNudge(e.target.value)}
                placeholder="أو اكتب سؤالاً نصياً سريعاً أثناء المكالمة الصوتية..."
                disabled={voiceStatus !== 'live'}
                className="flex-1 bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={voiceStatus !== 'live' || !voiceNudge.trim()}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs transition cursor-pointer"
              >
                إرسال
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
