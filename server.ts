import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '5mb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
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

function formatGeminiError(err: any, fallbackMessage: string): { status: number; message: string } {
  const rawMessage = typeof err?.message === 'string' ? err.message : fallbackMessage;
  let status = typeof err?.status === 'number' ? err.status : 500;
  let readable = rawMessage;

  if (rawMessage.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMessage);
      const inner = parsed?.error || parsed;
      if (typeof inner?.code === 'number') status = inner.code;
      if (typeof inner?.message === 'string') readable = inner.message;
    } catch {
      // Keep original message if not valid JSON
    }
  }

  if (status === 429) {
    readable = 'Live AI quota is currently exhausted or rate-limited. Please check your Gemini API plan/quota or try again shortly.';
  } else if (status === 403 || status === 401) {
    readable = 'Gemini API authentication failed. Please check the configured API key in Settings > Secrets.';
  }

  return { status, message: readable };
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Summarize meeting transcript & extract action items via Gemini
app.post('/api/gemini/summarize-transcript', async (req, res) => {
  try {
    const {
      transcriptText,
      fileName,
      circleName,
      circleTopic,
      indigenousSystem,
    } = req.body ?? {};

    if (!transcriptText || typeof transcriptText !== 'string' || !transcriptText.trim()) {
      res.status(400).json({ error: 'Transcript text is required.' });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `You are an expert Dialogue Circle scribe and peacebuilding facilitator for The Shared Future Project.
Analyze the following meeting transcript from the "${circleName || 'Dialogue Circle'}" session.
Circle Topic: ${circleTopic || 'Global Cooperation & Community Healing'}
${indigenousSystem ? `Indigenous Governance Context: ${indigenousSystem}` : ''}
${fileName ? `Source File: ${fileName}` : ''}

Produce:
1. A clear, concise sessionTitle summarizing the gathering.
2. A 2-3 sentence executive summaryOverview capturing the emotional arc, dialogue breakthroughs, and shared consensus (honoring Chatham House neutrality—focus on ideas and commitments rather than exposing private identities unnecessarily).
3. Between 3 and 6 crisp highlights (key insights, perspective shifts, or breakthrough moments).
4. Between 2 and 6 concrete, actionable actionItems extracted from the transcript, each with a suggested owner/role, realistic timeframe, and category ('dialogue' | 'action' | 'healing' | 'creative' | 'logistics').
5. Between 2 and 4 thematic tags in consensusThemes.

Transcript:
"""
${transcriptText.slice(0, 45000)}
"""`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Extract accurate, constructive meeting highlights and concrete action items from dialogue transcripts. Preserve cultural nuance and restorative peacebuilding terminology. Return valid JSON matching the schema.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sessionTitle: {
              type: Type.STRING,
              description: 'A concise title for this circle session summary.',
            },
            summaryOverview: {
              type: Type.STRING,
              description: 'A 2-3 sentence overview of the dialogue and key breakthroughs.',
            },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Key meeting highlights and breakthrough insights.',
            },
            actionItems: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  action: {
                    type: Type.STRING,
                    description: 'Clear description of the agreed next step or commitment.',
                  },
                  owner: {
                    type: Type.STRING,
                    description: 'Suggested role or person responsible (e.g., Facilitator, Youth Envoy, All Members).',
                  },
                  timeframe: {
                    type: Type.STRING,
                    description: 'Suggested timeframe (e.g., Within 2 weeks, Before next meeting).',
                  },
                  category: {
                    type: Type.STRING,
                    description: 'One of: dialogue, action, healing, creative, logistics.',
                  },
                },
                required: ['action', 'owner', 'timeframe', 'category'],
              },
              description: 'Concrete action items extracted from the meeting.',
            },
            consensusThemes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Short 1-3 word thematic tags.',
            },
          },
          required: ['sessionTitle', 'summaryOverview', 'highlights', 'actionItems', 'consensusThemes'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({ error: 'Empty response received from Gemini model.' });
      return;
    }

    const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err: any) {
    console.error('Error in /api/gemini/summarize-transcript:', err);
    const { status, message } = formatGeminiError(err, 'Failed to summarize meeting transcript via Gemini API.');
    res.status(status).json({ error: message });
  }
});

// Server-side AI Icebreaker Generator for 1-on-1 Virtual Coffee
app.post('/api/gemini/icebreaker', async (req, res) => {
  try {
    const { memberA, memberB, circleName, circleTopic } = req.body ?? {};
    if (!memberA || !memberB) {
      res.status(400).json({ error: 'Both memberA and memberB are required.' });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `You are the facilitator for The Shared Future Project's Dialogue Circles.
Two members from "${circleName || 'Dialogue Circle'}" are meeting for a 1-on-1 "Virtual Coffee" video chat to build deep interpersonal trust across worldviews:
- Member 1: ${memberA.name} (Role: ${memberA.role}, Interests: ${(memberA.interests || []).join(', ')})
- Member 2: ${memberB.name} (Role: ${memberB.role}, Interests: ${(memberB.interests || []).join(', ')})
- Circle Topic: ${circleTopic || 'Global Cooperation'}

Generate a warm, captivating 1-on-1 icebreaker and 3 deep conversation starter questions that:
1. Shift from zero-sum or abstract debate to positive-sum co-elevation and personal lived experience.
2. Bridge their specific roles (${memberA.role} and ${memberB.role}) and shared or complementary interests.
3. Inspire genuine curiosity, mutual empathy, and warmth.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            icebreaker: {
              type: Type.STRING,
              description: 'A 2-sentence warm, inviting conversation spark.',
            },
            starterQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 deep conversation starter questions.',
            },
            sharedConnectionNote: {
              type: Type.STRING,
              description: 'A 1-sentence observation on why these two members will connect well.',
            },
            suggestedActivity: {
              type: Type.STRING,
              description: 'A fun 2-minute micro-exercise for their call.',
            },
          },
          required: ['icebreaker', 'starterQuestions', 'sharedConnectionNote', 'suggestedActivity'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err: any) {
    console.error('Error in /api/gemini/icebreaker:', err);
    const { status, message } = formatGeminiError(err, 'Failed to generate AI icebreaker.');
    res.status(status).json({ error: message });
  }
});

// Always Up-to-Date 2025–2075 Horizon & Policy Briefing via Google Search Grounding
app.post('/api/gemini/horizon-briefing', async (req, res) => {
  try {
    const { query, focusArea } = req.body ?? {};
    if (!query || typeof query !== 'string' || !query.trim()) {
      res.status(400).json({ error: 'A topic or question is required.' });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `You are the Strategic Intelligence & Foresight Analyst for The Shared Future Project (2025–2075).
Research current, verified real-world developments related to: "${query.trim()}"${focusArea ? ` (Focus Area: ${focusArea})` : ''}.

Synthesize an executive briefing in clean Markdown with these exact sections:
### Latest Real-World Developments
Summarize verified recent events, treaties, statistics, or institutional shifts with dates/numbers.

### 2025–2075 Horizon Trajectory
Explain how this momentum pushes humanity toward Path B (Cooperation & Renaissance 2075) or warns against Path A (Fragmentation 2050).

### Shared Future Solutions & Next Actions
Map these developments directly to relevant structural mechanisms (e.g., Great Power Dialogue Council, International AI Safety Agency, $200B Peace Dividend, Global Carbon Price, Historical Healing / Gadaa Araara Consensus, or Dialogue Circles) and give 2 concrete steps citizens or institutions can take now.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        tools: [{ googleSearch: {} }],
      },
    });

    const text = (response.text ?? '').trim();
    if (!text) {
      res.status(502).json({ error: 'Empty response received from Gemini grounding search.' });
      return;
    }

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const seenUris = new Set<string>();
    const sources: { title: string; uri: string }[] = [];

    for (const chunk of chunks) {
      const uri = chunk?.web?.uri;
      if (uri && !seenUris.has(uri)) {
        seenUris.add(uri);
        sources.push({
          title: chunk?.web?.title || uri,
          uri,
        });
      }
    }

    res.json({
      briefingMarkdown: text,
      sources,
      generatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('Error in /api/gemini/horizon-briefing:', err);
    const { status, message } = formatGeminiError(err, 'Failed to retrieve live grounded horizon briefing.');
    res.status(status).json({ error: message });
  }
});

// Interactive Contextual Coaching for AIDialogueGuide
app.post('/api/gemini/dialogue-guide', async (req, res) => {
  try {
    const {
      targetPerson,
      topic,
      intention,
      primaryFear,
      wisdomLens,
      userMessage,
      history,
    } = req.body ?? {};

    if (!userMessage || typeof userMessage !== 'string' || !userMessage.trim()) {
      res.status(400).json({ error: 'User message is required.' });
      return;
    }

    const ai = getGeminiClient();

    const formattedHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map((m: { sender?: string; text?: string }) => `${m.sender === 'user' ? 'User' : 'Coach'}: ${m.text || ''}`)
          .join('\n')
      : '';

    const prompt = `You are the Shared Future Empathy & Bridge-Building Coach.
Context:
- Speaking with: ${targetPerson || 'Someone with differing political or cultural views'}
- Polarizing Topic: ${topic || 'Climate Policy & Economic Future'}
- User Intention: ${intention || 'understand'}
- User Primary Concern: ${primaryFear || 'angry'}
- Wisdom & Mediation Lens: ${wisdomLens || 'Ubuntu & Nonviolent Communication'}

${formattedHistory ? `Recent coaching exchange:\n${formattedHistory}\n` : ''}
User's latest message / scenario:
"${userMessage.trim()}"

Respond as an emotionally intelligent, deeply practical dialogue strategist. Return valid JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Help people have dignified, de-escalating conversations across ideological, generational, and cultural divides. Integrate psychological realism, curiosity framing, and respectful mediation practices without being preachy. Every JSON field must contain complete, rich, articulate English sentences—never abbreviations or placeholders.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: '2-4 complete sentences of warm, practical coaching tailored directly to the user scenario.',
            },
            coachingTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 complete, actionable de-escalation or active-listening rules.',
            },
            reframedQuestion: {
              type: Type.STRING,
              description: 'One complete verbatim open question the user can ask next to invite trust.',
            },
            wisdomNote: {
              type: Type.STRING,
              description: 'One complete grounding principle from Ubuntu, Gadaa Araara, or diplomatic empathy.',
            },
          },
          propertyOrdering: ['reply', 'coachingTips', 'reframedQuestion', 'wisdomNote'],
          required: ['reply', 'coachingTips', 'reframedQuestion', 'wisdomNote'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err: any) {
    console.error('Error in /api/gemini/dialogue-guide:', err);
    const { status, message } = formatGeminiError(err, 'Failed to generate dialogue coaching response.');
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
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
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
