import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { buildCollegeKnowledgePrompt } from './src/data/collegeData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SYSTEM_INSTRUCTION = buildCollegeKnowledgePrompt();

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function buildConversationInput(history: IncomingMessage[], latestMessage: string): string {
  const recentHistory = history
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-8);

  if (recentHistory.length === 0) {
    return latestMessage;
  }

  const transcript = recentHistory
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content.trim()}`)
    .join('\n\n');

  return `Previous conversation:\n${transcript}\n\nLatest question from Visitor:\n${latestMessage}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const rawHistory = Array.isArray(req.body?.history) ? (req.body.history as IncomingMessage[]) : [];

    if (!rawMessage) {
      res.status(400).json({ error: 'Please enter a question before sending.' });
      return;
    }

    if (rawMessage.length > 1500) {
      res.status(400).json({ error: 'Message is too long. Please keep your question under 1,500 characters.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'The AI assistant service is not configured yet. Please check the server environment key settings.',
      });
      return;
    }

    try {
      const promptInput = buildConversationInput(rawHistory, rawMessage);

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'No response was generated. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      console.error('Gemini chat error:', errorObj?.message || err);

      if (errorObj?.status === 429) {
        res.status(429).json({
          error: 'The AI assistant is temporarily busy due to rate limits. Please wait a moment and try again.',
        });
        return;
      }

      if (errorObj?.status === 401 || errorObj?.status === 403) {
        res.status(502).json({
          error: 'The AI service rejected the request credentials. Please check the Settings > Secrets panel.',
        });
        return;
      }

      res.status(502).json({
        error: 'Unable to reach the AI assistant right now. Please try again in a moment.',
      });
    }
  });

  app.post('/api/enquiry', (req: Request, res: Response) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!name || !email || !message) {
      res.status(400).json({ error: 'Please fill in your name, email address, and enquiry message.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const referenceId = `APEX-${Math.floor(100000 + Math.random() * 900000)}`;
    res.json({
      ok: true,
      referenceId,
      receivedTopic: topic || 'General Enquiry',
      message: 'Your sample enquiry has been recorded. For a real deployment, this routes directly to the Admissions Office.',
    });
  });

  if (IS_PROD) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Apex Institute server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
