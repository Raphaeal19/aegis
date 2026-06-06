"use client";

import { useEffect, useRef, useState } from "react";
import { Verdict, ScenarioMeta, EventPhase } from "@/lib/types";

interface Props {
  verdict: Verdict | null;
  isAnalyzing: boolean;
  eventLabel: string | null;
  eventPhase: EventPhase;
  scenarioMeta: ScenarioMeta | null;
  thinkingText: string;
  onTriggerAnalysis: () => void;
}

const SIGNAL_LABELS: Record<string, string> = {
  urgency: "Urgency",
  money_ask: "Money Ask",
  gift_cards: "Gift Cards",
  secrecy: "Secrecy",
  impersonation: "Impersonation",
  suspicious_link: "Suspicious Link",
  remote_access: "Remote Access",
  first_time_recipient: "First-time Recipient",
  threatening_language: "Threatening Language",
};

function LevelBadge({ level }: { level: Verdict["level"] }) {
  const config = {
    safe: "bg-green-500/20 text-green-400 ring-1 ring-green-500/40",
    warning: "bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/40",
    danger: "bg-red-500/20 text-red-400 ring-1 ring-red-500/40",
  };
  return (
    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config[level]}`}>
      {level}
    </span>
  );
}

function SignalChip({ signal, visible }: { signal: string; visible: boolean }) {
  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-medium transition-all duration-300 ${
        visible
          ? "bg-green-500/20 text-green-400 ring-1 ring-green-500/40 opacity-100 translate-y-0"
          : "opacity-0 translate-y-1"
      }`}
    >
      {SIGNAL_LABELS[signal] ?? signal}
    </span>
  );
}

function StepRow({
  visible,
  label,
  value,
  dotColor,
}: {
  index: number;
  visible: boolean;
  label: string;
  value: string | null | undefined;
  dotColor: string;
}) {
  return (
    <div
      className={`flex items-start gap-3 py-2 transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <div className="flex items-center gap-1.5 min-w-[110px] mt-0.5">
        <span className={`text-xs ${dotColor}`}>◆</span>
        <span className="text-gray-400 text-xs font-medium">{label}</span>
      </div>
      <span className="text-white text-xs leading-relaxed">{value ?? "—"}</span>
    </div>
  );
}

export function AgentConsole({
  verdict,
  isAnalyzing,
  eventLabel,
  eventPhase,
  scenarioMeta,
  thinkingText,
  onTriggerAnalysis,
}: Props) {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const thinkingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thinkingRef.current) {
      thinkingRef.current.scrollTop = thinkingRef.current.scrollHeight;
    }
  }, [thinkingText]);

  useEffect(() => {
    if (eventPhase === "idle") {
      setVisibleSteps([]);
      return;
    }

    if (eventPhase === "event") {
      setVisibleSteps([]);
      return;
    }

    if (eventPhase === "analyzing") {
      setVisibleSteps([]);
      const timers: ReturnType<typeof setTimeout>[] = [];
      [0, 1, 2, 3].forEach((i) => {
        timers.push(setTimeout(() => setVisibleSteps((prev) => [...prev, i]), i * 350));
      });
      return () => timers.forEach(clearTimeout);
    }

    if (eventPhase === "verdict" && verdict) {
      setVisibleSteps([]);
      const allSteps = 8;
      const timers: ReturnType<typeof setTimeout>[] = [];
      for (let i = 0; i < allSteps; i++) {
        timers.push(setTimeout(() => setVisibleSteps((prev) => [...prev, i]), i * 280));
      }
      return () => timers.forEach(clearTimeout);
    }
  }, [eventPhase, verdict]);

  const stepVisible = (i: number) => visibleSteps.includes(i);

  const isIdle = eventPhase === "idle";
  const isEvent = eventPhase === "event";
  const isAnalyzingPhase = eventPhase === "analyzing" || isAnalyzing;

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              isAnalyzingPhase ? "bg-amber-400 animate-pulse" : "bg-green-400 animate-pulse"
            }`}
          />
          <span className="text-sm font-semibold text-white">Aegis Agent Console</span>
        </div>
        <span className="text-xs text-gray-500 font-mono bg-gray-800 px-2 py-1 rounded-lg">
          0 bytes sent
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {isIdle && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">Trigger an event to see the analysis pipeline</p>
          </div>
        )}

        {isEvent && (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Aegis Monitoring...</span>
            </div>
            <p className="text-gray-500 text-xs">Waiting to analyze {eventLabel}</p>
            <button
              onClick={onTriggerAnalysis}
              className="mt-2 px-4 py-2 bg-blue-600/80 hover:bg-blue-600 text-white text-xs font-medium rounded-xl transition-colors border border-blue-500/50"
            >
              Trigger Aegis Analysis →
            </button>
          </div>
        )}

        {(isAnalyzingPhase || eventPhase === "verdict") && (
          <div className="flex flex-col gap-0.5">
            <StepRow
              index={0}
              visible={stepVisible(0)}
              label="Event Received"
              value={
                scenarioMeta
                  ? `${scenarioMeta.service} — ${eventLabel}`
                  : eventLabel
              }
              dotColor="text-blue-400"
            />
            <StepRow
              index={1}
              visible={stepVisible(1)}
              label="Parsing Input"
              value={scenarioMeta?.parsed ?? "Parsing..."}
              dotColor="text-blue-400"
            />

            {scenarioMeta && stepVisible(1) && (
              <div
                className={`transition-all duration-300 ml-[122px] mb-1 ${
                  stepVisible(1) ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="bg-gray-800/60 rounded-lg px-3 py-2 border border-gray-700/50">
                  <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1 font-medium">Raw Input</p>
                  <p className="text-gray-400 text-[10px] font-mono leading-relaxed break-all">{scenarioMeta.rawInput}</p>
                </div>
              </div>
            )}

            <StepRow
              index={2}
              visible={stepVisible(2)}
              label="Scanning Signals"
              value={scenarioMeta?.scanning ?? "Scanning..."}
              dotColor="text-blue-400"
            />
            <StepRow
              index={3}
              visible={stepVisible(3)}
              label="Calling Claude"
              value={
                eventPhase === "verdict"
                  ? "claude-sonnet-4-6 with extended thinking"
                  : "Waiting for model response..."
              }
              dotColor="text-purple-400"
            />

            {verdict && eventPhase === "verdict" && (
              <>
                <div
                  className={`transition-all duration-400 ${
                    stepVisible(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <div className="flex items-start gap-3 py-2">
                    <div className="flex items-center gap-1.5 min-w-[110px]">
                      <span className="text-green-400 text-xs">◆</span>
                      <span className="text-gray-400 text-xs font-medium">Signals</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {verdict.signals.length === 0 ? (
                        <span className="text-xs text-gray-500">None detected</span>
                      ) : (
                        verdict.signals.map((s) => (
                          <SignalChip key={s} signal={s} visible={stepVisible(4)} />
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className={`transition-all duration-400 ${
                    stepVisible(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <div className="flex items-start gap-3 py-2">
                    <div className="flex items-center gap-1.5 min-w-[110px]">
                      <span
                        className={`text-xs ${
                          verdict.level === "danger"
                            ? "text-red-400"
                            : verdict.level === "warning"
                            ? "text-amber-400"
                            : "text-green-400"
                        }`}
                      >
                        ◆
                      </span>
                      <span className="text-gray-400 text-xs font-medium">Verdict</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <LevelBadge level={verdict.level} />
                      <p className="text-white text-xs leading-relaxed">{verdict.verdict}</p>
                    </div>
                  </div>
                </div>

                <div
                  className={`transition-all duration-400 ${
                    stepVisible(6) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <div className="flex items-start gap-3 py-2">
                    <div className="flex items-center gap-1.5 min-w-[110px]">
                      <span className="text-blue-400 text-xs">◆</span>
                      <span className="text-gray-400 text-xs font-medium">Confidence</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden" style={{ width: 100 }}>
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            verdict.level === "danger"
                              ? "bg-red-400"
                              : verdict.level === "warning"
                              ? "bg-amber-400"
                              : "bg-green-400"
                          }`}
                          style={{ width: stepVisible(6) ? `${verdict.confidence}%` : "0%" }}
                        />
                      </div>
                      <span className="text-white text-xs font-mono font-semibold">
                        {verdict.confidence}%
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`transition-all duration-400 ${
                    stepVisible(7) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                >
                  <div className="flex items-start gap-3 py-2">
                    <div className="flex items-center gap-1.5 min-w-[110px]">
                      <span
                        className={`text-xs ${
                          verdict.level === "danger"
                            ? "text-red-400"
                            : verdict.level === "warning"
                            ? "text-amber-400"
                            : "text-green-400"
                        }`}
                      >
                        ◆
                      </span>
                      <span className="text-gray-400 text-xs font-medium">Intervention</span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {verdict.level === "safe" ? "No action needed" : verdict.suggestion}
                    </p>
                  </div>
                </div>

                {stepVisible(7) && (
                  <div className="mt-2 p-3 bg-gray-800/60 rounded-xl border border-gray-700/50">
                    <p className="text-xs text-gray-400 leading-relaxed">{verdict.why}</p>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {(isAnalyzingPhase || (eventPhase === "verdict" && thinkingText)) && (
        <div className="shrink-0 px-5 pb-4">
          <div className="border-t border-gray-800 pt-3">
            <p className="text-gray-500 text-[10px] uppercase tracking-wider font-medium mb-1.5">
              {isAnalyzingPhase && !thinkingText ? "Model Reasoning" : "Model Reasoning"}
            </p>
            <div
              ref={thinkingRef}
              className="bg-gray-800/50 text-gray-300 font-mono text-[10px] leading-relaxed p-3 rounded-xl max-h-40 overflow-y-auto"
            >
              {thinkingText ? (
                <span>{thinkingText}</span>
              ) : (
                <span className="text-gray-500 animate-pulse">Model is reasoning...</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
