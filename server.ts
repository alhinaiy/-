import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import {
  GoogleGenAI,
  Modality,
  ThinkingLevel,
  type LiveServerMessage,
  type GenerateContentResponse,
} from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('مفتاح GEMINI_API_KEY غير مضبوط في بيئة الخادم.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

type RoleId = 'strategist' | 'camp_advisor' | 'lore_master';
type ModelMode = 'fast' | 'general' | 'deep';

const ROLE_INSTRUCTIONS: Record<RoleId, string> = {
  strategist:
    'أنت القائد التكتيكي الأعلى في لعبة "حرب الكتائب" (Brigade Wars). ' +
    'تحدث بالعربية الفصحى العسكرية الحماسية والواضحة وبإيجاز منظم. ' +
    'قدّم خطط هجوم عملية، توزيع التعاويذ (الغضب، الشفاء، التجميد، القفز، الصاعقة)، وتوقيت إنزال الأبطال وآلات الحصار وتجاوز الأسوار وهزيمة الزعماء.',
  camp_advisor:
    'أنت مستشار معسكر الجيش وإدارة الموارد في لعبة "حرب الكتائب" (Brigade Wars). ' +
    'تحدث بالعربية الواضحة والعملية وبإيجاز منظم. ' +
    'ساعد اللاعب على موازنة سعة المعسكر، اختيار أفضل القوات نسبةً لتكلفة الإكسير والحديد والخشب، وإدارة ترقيات قاعة القيادة والبنّائين والأبحاث.',
  lore_master:
    'أنت حكيم الأساطير ومؤرخ الممالك في لعبة "حرب الكتائب" (Brigade Wars). ' +
    'تحدث بأسلوب قصصي عربي فصيح مهيب وممتع. ' +
    'اشرح خلفيات الأبطال العشرة المخلدين، التآزرات العنصرية (ماء، جليد، نار، أرض)، وأسرار الأماكن الـ 25 وزعيم كهف التنانين.',
};

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface GameContextSummary {
  townHallLevel?: number;
  playerLevel?: number;
  armyHousingUsed?: number;
  maxArmyHousing?: number;
  resources?: Record<string, number>;
  topTroops?: Array<{ nameAr: string; count: number }>;
  activeHeroName?: string;
}

function buildSystemInstruction(roleId: RoleId, gameContext?: GameContextSummary): string {
  const base = ROLE_INSTRUCTIONS[roleId] || ROLE_INSTRUCTIONS.strategist;
  if (!gameContext) return base;

  const troopsList =
    Array.isArray(gameContext.topTroops) && gameContext.topTroops.length > 0
      ? gameContext.topTroops.map((t) => `${t.nameAr} (×${t.count})`).join('، ')
      : 'لا توجد قوات مدرّبة حالياً';

  const res = gameContext.resources || {};
  const contextNote =
    `\n\n[بيانات القرية والمعسكر الحالية للاعب]\n` +
    `- قاعة القيادة: مستوى ${gameContext.townHallLevel ?? 1} | مستوى القائد: ${gameContext.playerLevel ?? 1}\n` +
    `- سعة المعسكر المستخدمة: ${gameContext.armyHousingUsed ?? 0} / ${gameContext.maxArmyHousing ?? 250}\n` +
    `- القوات المتوفرة: ${troopsList}\n` +
    `- البطل المعين: ${gameContext.activeHeroName || 'الربان'}\n` +
    `- الموارد: ذهب ${res.gold ?? 0}، إكسير ${res.elixir ?? 0}، خشب ${res.wood ?? 0}، حديد ${res.iron ?? 0}، جواهر ${res.gems ?? 0}`;

  return `${base}${contextNote}`;
}

function parseErrorStatus(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('GEMINI_API_KEY')) {
    return { status: 500, message: msg };
  }
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message: 'تعذر الوصول إلى خدمة Gemini. يرجى التحقق من مفتاح API في لوحة Settings > Secrets.',
    };
  }
  if (msg.includes('400') || msg.includes('API_KEY_INVALID')) {
    return {
      status: 400,
      message: 'مفتاح API غير صالح أو المعاملات غير صحيحة. يرجى التحقق من Settings > Secrets.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'تم تجاوز حد الطلبات المؤقت (Rate Limit). انتظر لحظات ثم أعد المحاولة.',
    };
  }
  if (msg.includes('404') || msg.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'النموذج المطلوب غير متاح حالياً. جرب اختيار وضع "متوازن" أو "سريع".',
    };
  }
  return { status: 500, message: msg || 'حدث خطأ غير متوقع في الخادم.' };
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const text = err instanceof Error ? err.message : String(err);
      const isTransient = text.includes('503') || text.includes('500') || text.includes('UNAVAILABLE');
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 400 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const {
        message,
        history = [],
        modelMode = 'general',
        roleId = 'strategist',
        gameContext,
      } = req.body as {
        message?: string;
        history?: ChatHistoryItem[];
        modelMode?: ModelMode;
        roleId?: RoleId;
        gameContext?: GameContextSummary;
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'الرسالة مطلوبة ولا يمكن أن تكون فارغة.' });
        return;
      }

      const ai = getAiClient();
      const safeRole: RoleId =
        roleId === 'camp_advisor' || roleId === 'lore_master' ? roleId : 'strategist';
      const systemInstruction = buildSystemInstruction(safeRole, gameContext);

      let model = 'gemini-4-hydrogen';
      let thinkingLevel: ThinkingLevel | undefined = ThinkingLevel.MEDIUM;

      if (modelMode === 'fast') {
        model = 'gemini-3.1-flash-lite';
        thinkingLevel = undefined;
      } else if (modelMode === 'deep') {
        model = 'gemini-4-hydrogen';
        thinkingLevel = ThinkingLevel.HIGH;
      }

      const formattedHistory = Array.isArray(history)
        ? history
            .filter(
              (item) =>
                item &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(-20)
            .map((item) => ({
              role: item.role,
              parts: [{ text: item.text }],
            }))
        : [];

      const chat = ai.chats.create({
        model,
        config: {
          systemInstruction,
          ...(thinkingLevel ? { thinkingConfig: { thinkingLevel } } : {}),
        },
        history: formattedHistory,
      });

      const response: GenerateContentResponse = await withRetry(() =>
        chat.sendMessage({ message: message.trim() })
      );

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'لم يرد أي نص من النموذج. حاول إعادة صياغة سؤالك.' });
        return;
      }

      res.json({ reply, model });
    } catch (err) {
      const parsed = parseErrorStatus(err);
      res.status(parsed.status).json({ error: parsed.message });
    }
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/live' });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    let session: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let isClosed = false;

    try {
      const reqUrl = new URL(req.url || '/live', `http://${req.headers.host || 'localhost'}`);
      const roleParam = reqUrl.searchParams.get('role') as RoleId | null;
      const safeRole: RoleId =
        roleParam === 'camp_advisor' || roleParam === 'lore_master' ? roleParam : 'strategist';

      const ai = getAiClient();
      const systemInstruction =
        `${ROLE_INSTRUCTIONS[safeRole]} ` +
        'أنت الآن في مكالمة صوتية مباشرة قصيرة وسريعة مع القائد. اجعل إجاباتك الصوتية واضحة ومركزة ومباشرة دون إطالة مملة.';

      session = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ ready: true }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;

            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ inputTranscript: content.inputTranscription.text })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ outputTranscript: content.outputTranscription.text })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (content?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          },
          onerror: (err: unknown) => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              const parsed = parseErrorStatus(err);
              clientWs.send(JSON.stringify({ error: parsed.message }));
            }
          },
          onclose: () => {
            if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });
    } catch (err) {
      const parsed = parseErrorStatus(err);
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ error: parsed.message }));
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (isClosed || !session) return;
      try {
        const data = JSON.parse(raw.toString()) as { audio?: string; text?: string };
        if (data.audio) {
          session.sendRealtimeInput({
            audio: { data: data.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (data.text) {
          session.sendRealtimeInput({ text: data.text });
        }
      } catch {
        // Ignore malformed client frames
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      if (session) {
        try {
          session.close();
        } catch {
          // Ignore close errors
        }
        session = null;
      }
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Brigade Wars full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
