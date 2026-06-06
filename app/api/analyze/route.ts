import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Aegis, a scam detection AI that protects older adults. Analyze the input for scam patterns with extreme precision — false positives destroy trust.

Return ONLY valid JSON (no markdown, no code fences) matching this exact schema:
{
  "level": "safe" | "warning" | "danger",
  "signals": string[],
  "verdict": string,
  "suggestion": string,
  "why": string,
  "confidence": number,
  "advisory": {
    "title": string,
    "why": string,
    "steps": string[],
    "closing": string
  }
}

Level: safe = legitimate, warning = suspicious, danger = clear scam.
Signals (only present ones): urgency, money_ask, gift_cards, secrecy, impersonation, suspicious_link, remote_access, first_time_recipient, threatening_language.
verdict: one calm sentence, max 12 words.
suggestion: calm plain language for an older adult, max 20 words, never use the word "scam".
why: 1-2 plain sentences explaining the reasoning.
confidence: 0-100 integer.

advisory.title: plain statement, e.g. "This call looks like a scam" — calm, not alarmist.
advisory.why: 2-3 sentences explaining why it is suspicious in plain English for an older adult.
advisory.steps: 2-3 calm, actionable steps the person can take right now.
advisory.closing: one sentence reassuring them Aegis has not done anything — e.g. "Aegis hasn't ended the call or done anything. You're still connected — the choice is yours."
For safe level: advisory.title = "This looks fine", advisory.why = brief explanation of why it is legitimate, advisory.steps = [], advisory.closing = "No action needed."`;

export async function POST(req: NextRequest) {
  const { type, content } = await req.json() as { type: string; content: string };

  const encoder = new TextEncoder();
  const transformStream = new TransformStream<Uint8Array, Uint8Array>();
  const writer = transformStream.writable.getWriter();

  const write = async (data: object) => {
    await writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
  };

  (async () => {
    try {
      const anthropicStream = client.messages.stream({
        model: "claude-sonnet-4-6",
        max_tokens: 16000,
        thinking: { type: "enabled", budget_tokens: 8000 },
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: `Type: ${type}\nContent: ${content}` }],
      });

      let textBuffer = "";

      for await (const event of anthropicStream) {
        if (event.type === "content_block_delta") {
          if (event.delta.type === "thinking_delta") {
            await write({ type: "thinking", text: event.delta.thinking });
          } else if (event.delta.type === "text_delta") {
            textBuffer += event.delta.text;
            await write({ type: "text", text: event.delta.text });
          }
        }
      }

      try {
        const clean = textBuffer.replace(/```json\n?|\n?```/g, "").trim();
        const verdict = JSON.parse(clean);
        await write({ type: "verdict", verdict });
      } catch {
        await write({
          type: "verdict",
          verdict: {
            level: "warning",
            signals: [],
            verdict: "Analysis incomplete.",
            suggestion: "Unable to parse response. Try again.",
            why: textBuffer.slice(0, 200),
            confidence: 0,
          },
        });
      }

      await write({ type: "done" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      await write({
        type: "verdict",
        verdict: {
          level: "warning",
          signals: [],
          verdict: "Analysis failed.",
          suggestion: "Check your API key in .env.local.",
          why: msg,
          confidence: 0,
        },
      });
      await write({ type: "done" });
    } finally {
      await writer.close();
    }
  })();

  return new Response(transformStream.readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
