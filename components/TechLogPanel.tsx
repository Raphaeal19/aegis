"use client";

import { useState } from "react";
import { OsEvent } from "@/lib/types";

function ScanEventEntry({ e }: { e: OsEvent }) {
  const [open, setOpen] = useState(false);
  // e.detail format is "[TYPE] actual content here…"
  // strip the [TYPE] prefix to show the raw content in the expanded view
  const rawContent = e.detail.replace(/^\[[A-Z]+\]\s*/, "");
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-baseline gap-2">
        <span className="text-gray-500 shrink-0">{e.ts}</span>
        <span className="text-green-400 shrink-0">{e.service}</span>
        <button
          onClick={() => setOpen((v) => !v)}
          className="text-amber-400 font-semibold hover:text-amber-300 transition-colors text-left"
        >
          ▶ Scan Event {open ? "▲" : "▼"}
        </button>
      </div>
      {open && (
        <div className="mt-1 ml-4 bg-gray-900 border border-gray-700 rounded-lg p-3 text-gray-200 break-all whitespace-pre-wrap leading-relaxed">
          {rawContent}
        </div>
      )}
    </div>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
  osEvents: OsEvent[];
  analysisStartTime: number | null;
  verdictTime: number | null;
  isAnalyzing: boolean;
}

export function TechLogPanel({
  open,
  onClose,
  osEvents,
  analysisStartTime,
  verdictTime,
  isAnalyzing,
}: Props) {
  const latencyMs =
    analysisStartTime && verdictTime
      ? verdictTime - analysisStartTime
      : analysisStartTime && isAnalyzing
      ? Date.now() - analysisStartTime
      : null;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-96 z-50 bg-gray-950 border-l border-gray-800 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <span className="text-green-400 font-mono text-xs">&gt;_</span>
            <span className="text-white text-sm font-semibold">OS Event Log</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-300 text-lg leading-none"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-xs">
          {osEvents.length === 0 ? (
            <p className="text-gray-600">No events yet. Trigger a scenario.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {osEvents.map((e, i) =>
                e.event === "CLAUDE_QUERY_SENT" ? (
                  <ScanEventEntry key={i} e={e} />
                ) : (
                  <div key={i} className="flex flex-col gap-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-gray-500 shrink-0">{e.ts}</span>
                      <span className="text-green-400 shrink-0">{e.service}</span>
                      <span className="text-white">{e.event}</span>
                    </div>
                    <div className="pl-4 text-gray-400 break-all">{e.detail}</div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="border-t border-gray-800 px-4 py-3 flex flex-col gap-1.5 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500">Model</span>
            <span className="text-green-400">claude-sonnet-4-6</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Latency</span>
            <span className="text-white">
              {latencyMs !== null
                ? `${latencyMs.toLocaleString()}ms`
                : "—"}
            </span>
          </div>
          {verdictTime && (
            <>
              <div className="flex justify-between">
                <span className="text-gray-500">Est. input tokens</span>
                <span className="text-white">~300</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Est. output tokens</span>
                <span className="text-white">~200</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Est. thinking tokens</span>
                <span className="text-white">~8,000</span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
