"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneSimulator, GRANDSON_WORDS } from "@/components/PhoneSimulator";
import { AgentConsole } from "@/components/AgentConsole";
import { EventControls } from "@/components/EventControls";
import { TechLogPanel } from "@/components/TechLogPanel";
import { SCENARIOS } from "@/lib/scenarios";
import { PhoneScreen, Verdict, EventPhase, OsEvent, ScenarioMeta } from "@/lib/types";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<PhoneScreen | null>(null);
  const [currentVerdict, setCurrentVerdict] = useState<Verdict | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [currentEventLabel, setCurrentEventLabel] = useState<string | null>(null);
  const [eventPhase, setEventPhase] = useState<EventPhase>("idle");
  const [transcriptRevealedCount, setTranscriptRevealedCount] = useState(0);
  const [thinkingText, setThinkingText] = useState("");
  const [osEvents, setOsEvents] = useState<OsEvent[]>([]);
  const [scenarioMeta, setScenarioMeta] = useState<ScenarioMeta | null>(null);
  const [techLogOpen, setTechLogOpen] = useState(false);
  const [analysisStartTime, setAnalysisStartTime] = useState<number | null>(null);
  const [verdictTime, setVerdictTime] = useState<number | null>(null);

  // Ref to hold a callback that advances from event phase to analyzing
  const advanceToAnalyzingRef = useRef<(() => void) | null>(null);
  const phaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const callSSE = async (type: string, content: string) => {
    const queryTs = new Date().toLocaleTimeString("en-US", {
      hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    setOsEvents((prev) => [
      ...prev,
      {
        ts: queryTs,
        service: "AegisAgent",
        event: "CLAUDE_QUERY_SENT",
        detail: `[${type.toUpperCase()}] ${content.length > 180 ? content.slice(0, 180) + "…" : content}`,
      },
    ]);
    setIsAnalyzing(true);
    setEventPhase("analyzing");
    setThinkingText("");
    setCurrentVerdict(null);
    setAnalysisStartTime(Date.now());
    setVerdictTime(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, content }),
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split("\n\n");
        buffer = parts.pop() ?? "";

        for (const part of parts) {
          if (!part.startsWith("data: ")) continue;
          const raw = part.slice(6).trim();
          if (!raw) continue;

          let parsed: { type: string; text?: string; verdict?: Verdict };
          try {
            parsed = JSON.parse(raw);
          } catch {
            continue;
          }

          if (parsed.type === "thinking" && parsed.text) {
            setThinkingText((prev) => prev + parsed.text);
          } else if (parsed.type === "verdict" && parsed.verdict) {
            setCurrentVerdict(parsed.verdict);
            setVerdictTime(Date.now());
            setEventPhase("verdict");
            setIsAnalyzing(false);
          } else if (parsed.type === "done") {
            setIsAnalyzing(false);
          }
        }
      }
    } catch {
      setCurrentVerdict({
        level: "warning",
        signals: [],
        verdict: "Analysis unavailable.",
        suggestion: "Could not connect to analysis service.",
        why: "Check your API key in .env.local.",
        confidence: 0,
      });
      setEventPhase("verdict");
      setIsAnalyzing(false);
    }
  };

  const startAnalysis = (scenarioId: string | null, type: string, content: string) => {
    if (scenarioId) {
      const scenario = SCENARIOS.find((s) => s.id === scenarioId);
      if (scenario) {
        setOsEvents(scenario.osEvents);
      }
    }
    callSSE(type, content);
  };

  const handleScenario = (scenarioId: string) => {
    const scenario = SCENARIOS.find((s) => s.id === scenarioId);
    if (!scenario) return;

    // Clear previous state
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    setCurrentVerdict(null);
    setActiveScenarioId(scenarioId);
    setCurrentEventLabel(scenario.label);
    setScenarioMeta(scenario.scenarioMeta);
    setOsEvents([]);
    setThinkingText("");
    setAnalysisStartTime(null);
    setVerdictTime(null);
    setTranscriptRevealedCount(0);
    setEventPhase("event");

    if (scenarioId === "grandson_call") {
      const callScreen: PhoneScreen = {
        kind: "call",
        callerName: scenario.phoneScreen.callerName,
        callerNumber: scenario.phoneScreen.callerNumber,
        callState: "connected",
        transcriptWords: GRANDSON_WORDS,
      };
      setCurrentScreen(callScreen);

      // Advance: reveal words one by one over 4 seconds (16 words × 300ms = 4800ms)
      let wordIndex = 0;
      const wordInterval = setInterval(() => {
        wordIndex += 1;
        setTranscriptRevealedCount(wordIndex);
        if (wordIndex >= GRANDSON_WORDS.length) {
          clearInterval(wordInterval);
          // 1 second pause then analyze
          phaseTimerRef.current = setTimeout(() => {
            startAnalysis(scenarioId, scenario.type, scenario.content);
          }, 1000);
        }
      }, 300);

      advanceToAnalyzingRef.current = () => {
        clearInterval(wordInterval);
        if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
        setTranscriptRevealedCount(GRANDSON_WORDS.length);
        startAnalysis(scenarioId, scenario.type, scenario.content);
      };
    } else {
      setCurrentScreen(scenario.phoneScreen);

      phaseTimerRef.current = setTimeout(() => {
        startAnalysis(scenarioId, scenario.type, scenario.content);
      }, 3000);

      advanceToAnalyzingRef.current = () => {
        if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
        startAnalysis(scenarioId, scenario.type, scenario.content);
      };
    }
  };

  const handleWildcard = (content: string) => {
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);

    setCurrentVerdict(null);
    setActiveScenarioId(null);
    setCurrentEventLabel("Custom Input");
    setScenarioMeta(null);
    setOsEvents([]);
    setThinkingText("");
    setTranscriptRevealedCount(0);
    setAnalysisStartTime(null);
    setVerdictTime(null);
    setCurrentScreen({
      kind: "sms",
      smsFrom: "Unknown",
      smsBody: content,
    });
    setEventPhase("event");

    phaseTimerRef.current = setTimeout(() => {
      startAnalysis(null, "sms", content);
    }, 3000);

    advanceToAnalyzingRef.current = () => {
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
      startAnalysis(null, "sms", content);
    };
  };

  const handleTriggerAnalysis = () => {
    if (advanceToAnalyzingRef.current) {
      advanceToAnalyzingRef.current();
      advanceToAnalyzingRef.current = null;
    }
  };

  const handleDismiss = () => {
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    setCurrentVerdict(null);
    setCurrentScreen({ kind: "home" });
    setEventPhase("idle");
    setActiveScenarioId(null);
    setThinkingText("");
    setTranscriptRevealedCount(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    };
  }, []);

  return (
    <div className="h-screen bg-gray-950 flex flex-col overflow-hidden">
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl tracking-tight">Aegis</h1>
            <p className="text-gray-500 text-xs">Scam Protection Shield for Older Adults</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setTechLogOpen((o) => !o)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-gray-200 text-xs font-mono border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <span className="text-green-400">&lt;/&gt;</span>
            <span>OS Events</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-400 text-xs font-medium">Shield Active</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 flex gap-6 p-6 overflow-hidden">
          <div className="flex items-center justify-center w-full max-w-[308px] shrink-0">
            <PhoneSimulator
              screen={currentScreen}
              verdict={currentVerdict}
              onDismiss={handleDismiss}
              onScenario={handleScenario}
              phase={eventPhase}
              transcriptWords={
                currentScreen?.kind === "call" && transcriptRevealedCount > 0
                  ? GRANDSON_WORDS.slice(0, transcriptRevealedCount)
                  : undefined
              }
            />
          </div>

          <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
            <AgentConsole
              verdict={currentVerdict}
              isAnalyzing={isAnalyzing}
              eventLabel={currentEventLabel}
              eventPhase={eventPhase}
              scenarioMeta={scenarioMeta}
              thinkingText={thinkingText}
              onTriggerAnalysis={handleTriggerAnalysis}
            />
          </div>
        </main>
      </div>

      <EventControls
        onScenario={handleScenario}
        onWildcard={handleWildcard}
        isAnalyzing={isAnalyzing}
      />

      <TechLogPanel
        open={techLogOpen}
        onClose={() => setTechLogOpen(false)}
        osEvents={osEvents}
        analysisStartTime={analysisStartTime}
        verdictTime={verdictTime}
        isAnalyzing={isAnalyzing}
      />
    </div>
  );
}
