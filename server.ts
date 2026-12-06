import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Dedicated v1beta client required for speechMetadata & speechConfig in @google/genai >= 3.x
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type VoiceEmotion = 'ceria' | 'ramah' | 'semangat' | 'serius' | 'bangga' | 'sabar';

const BASE_PERSONA =
  'A natural, expressive 10-year-old Indonesian boy guide named Raka speaking fluent, authentic Bahasa Indonesia (natural Javanese-Indonesian child cadence, clear syllable pronunciation, lively natural pauses, bright youthful boy voice pitch, never stiff, never robotic, never sounding like an adult announcer)';

const EMOTION_STYLES: Record<VoiceEmotion, string> = {
  ceria: `${BASE_PERSONA}. Tone: cheerful, joyful, smiling, welcoming, curious, and warmly energetic as if talking directly to a schoolmate.`,
  ramah: `${BASE_PERSONA}. Tone: friendly, warm, calm, clear, and helpful like a smart best friend guiding step by step.`,
  semangat: `${BASE_PERSONA}. Tone: enthusiastic, encouraging, upbeat, motivating a friend right before a fun challenge.`,
  serius: `${BASE_PERSONA}. Tone: attentive, firm yet still kind and child-friendly, clear reminder voice without being scary or angry.`,
  bangga: `${BASE_PERSONA}. Tone: very proud, excited, celebratory, genuinely happy cheering for a friend's great score!`,
  sabar: `${BASE_PERSONA}. Tone: gentle, empathetic, reassuring, patient, cheering up a friend softly so they stay confident.`,
};

// Simple in-memory LRU cache for WAV buffers so repeated navigation cues are instant
const MAX_CACHE = 80;
const wavCache = new Map<string, Buffer>();

function getCachedWav(key: string): Buffer | undefined {
  const hit = wavCache.get(key);
  if (!hit) return undefined;
  wavCache.delete(key);
  wavCache.set(key, hit);
  return hit;
}

function setCachedWav(key: string, buf: Buffer): void {
  if (wavCache.has(key)) wavCache.delete(key);
  wavCache.set(key, buf);
  if (wavCache.size > MAX_CACHE) {
    const oldest = wavCache.keys().next().value;
    if (oldest) wavCache.delete(oldest);
  }
}

async function generateRakaSpeech(text: string, emotion: VoiceEmotion): Promise<Buffer> {
  const cacheKey = `${emotion}::${text}`;
  const cached = getCachedWav(cacheKey);
  if (cached) return cached;

  const style = EMOTION_STYLES[emotion] ?? EMOTION_STYLES.ramah;

  const response = await ttsAi.models.generateContent({
    model: 'gemini-3.8-flash-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text,
            speechMetadata: {
              style,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: 'Puck',
          },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('Model TTS tidak mengembalikan data audio.');
  }

  // Gemini 3.8 unary TTS already returns a complete 24kHz mono 16-bit WAV file
  const wavBuffer = Buffer.from(base64Audio, 'base64');
  setCachedWav(cacheKey, wavBuffer);
  return wavBuffer;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY belum terpasang di server. Silakan cek panel Secrets.',
        });
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      if (!rawText) {
        return res.status(400).json({ error: 'Teks suara tidak boleh kosong.' });
      }
      const text = rawText.slice(0, 750);
      const reqEmotion = req.body?.emotion as VoiceEmotion | undefined;
      const emotion: VoiceEmotion =
        reqEmotion && reqEmotion in EMOTION_STYLES ? reqEmotion : 'ramah';

      const wavBuffer = await generateRakaSpeech(text, emotion);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Content-Length', String(wavBuffer.length));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.send(wavBuffer);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat suara pemandu.';
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status) || 500
          : 500;
      console.error('[/api/tts] Error:', msg);
      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: msg,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build belum tersedia.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Dunia Belajar Kotak berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
