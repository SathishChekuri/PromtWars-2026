import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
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

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'CareerOS' });
});

app.get('/api/ai/status', (_req: Request, res: Response) => {
  const ai = getGeminiClient();
  res.json({
    configured: Boolean(ai),
    model: ai ? 'gemini-4-hydrogen' : null,
  });
});

app.post('/api/ai/chat', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      code: 'API_KEY_MISSING',
    });
    return;
  }

  try {
    const { message, history = [], context = {} } = req.body ?? {};
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const systemInstruction = `You are the CareerOS AI Career Agent — a concise, practical engineering career mentor for university students and early-career developers.
You have live context about the student's CareerOS workspace:
${JSON.stringify(context, null, 2)}

Rules:
- Tailor every answer specifically to their target role, current roadmap completion, skills, projects, and active applications.
- Keep prose crisp, structured, and actionable (150-280 words).
- Always propose 2-3 concrete actions they can add directly into CareerOS (each with type: 'roadmap_task' | 'today_task' | 'project', title, description, and optional phaseId/techStack).
- Never invent fake personal credentials.`;

    const recentHistory = Array.isArray(history)
      ? history.slice(-6).map((item: { role?: string; content?: string }) => ({
          role: item.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(item.content ?? '') }],
        }))
      : [];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [
        ...recentHistory,
        { role: 'user', parts: [{ text: message }] },
      ],
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: 'Clear, helpful markdown-formatted coaching response tailored to the student.',
            },
            suggestedActions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "One of 'today_task', 'roadmap_task', or 'project'",
                  },
                  title: {
                    type: Type.STRING,
                    description: 'Short actionable title under 70 characters.',
                  },
                  description: {
                    type: Type.STRING,
                    description: 'Concise details or acceptance criteria.',
                  },
                  category: {
                    type: Type.STRING,
                    description: 'Skill or phase label such as Spring Boot, React, or System Design.',
                  },
                },
                required: ['type', 'title', 'description'],
              },
            },
          },
          required: ['reply', 'suggestedActions'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({
      reply: parsed.reply ?? 'Unable to parse response.',
      suggestedActions: Array.isArray(parsed.suggestedActions) ? parsed.suggestedActions : [],
      provider: 'gemini',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gemini request failed.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/explain', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      code: 'API_KEY_MISSING',
    });
    return;
  }

  try {
    const { topic, code, targetRole } = req.body ?? {};
    if (!topic) {
      res.status(400).json({ error: 'Topic is required.' });
      return;
    }

    const prompt = `Explain the engineering concept "${topic}" for a student targeting "${targetRole || 'Java Full Stack Developer'}".
${code ? `Include commentary on this code snippet:\n\`\`\`\n${code}\n\`\`\`` : ''}
Provide:
1. Core mental model in plain English.
2. Production trade-offs and common interview pitfalls.
3. One small practice exercise.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: 'Be crisp, technical, and accurate. Keep under 260 words.',
      },
    });

    res.json({ explanation: response.text ?? '', provider: 'gemini' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gemini explanation failed.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/quiz', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      code: 'API_KEY_MISSING',
    });
    return;
  }

  try {
    const { category, difficulty = 'Intermediate' } = req.body ?? {};
    if (!category) {
      res.status(400).json({ error: 'Category is required.' });
      return;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate 4 practical ${difficulty} multiple-choice technical interview questions on "${category}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
        },
      },
    });

    const questions = JSON.parse((response.text ?? '[]').trim());
    res.json({ questions, provider: 'gemini' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gemini quiz generation failed.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/resume-review', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
      code: 'API_KEY_MISSING',
    });
    return;
  }

  try {
    const { resumeSummary, targetRole, skills, projects } = req.body ?? {};

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Review this engineering student resume profile for "${targetRole || 'Java Full Stack Developer'}":
Summary: ${resumeSummary || 'N/A'}
Skills: ${JSON.stringify(skills || [])}
Projects: ${JSON.stringify(projects || [])}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryFeedback: { type: Type.STRING },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                  exampleRewrite: { type: Type.STRING },
                },
                required: ['section', 'priority', 'recommendation', 'exampleRewrite'],
              },
            },
          },
          required: ['summaryFeedback', 'suggestions'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({ ...parsed, provider: 'gemini' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gemini resume review failed.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerOS server listening on http://localhost:${PORT}`);
  });
}

startServer();
