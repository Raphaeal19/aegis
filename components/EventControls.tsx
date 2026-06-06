"use client";

import { useState } from "react";

interface Props {
  onScenario: (scenarioId: string) => void;
  onWildcard: (content: string) => void;
  isAnalyzing: boolean;
}

export function EventControls({ onWildcard, isAnalyzing }: Props) {
  const [wildcardText, setWildcardText] = useState("");

  const handleWildcard = () => {
    if (!wildcardText.trim() || isAnalyzing) return;
    onWildcard(wildcardText.trim());
  };

  return (
    <div className="flex flex-col gap-3 px-4 py-4 bg-gray-900 border-t border-gray-800 shrink-0">
      <div className="flex gap-2">
        <textarea
          value={wildcardText}
          onChange={(e) => setWildcardText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleWildcard();
          }}
          placeholder="Type any message or call scenario to analyze with live AI..."
          disabled={isAnalyzing}
          rows={2}
          className="flex-1 bg-gray-800 text-white text-sm rounded-xl px-4 py-3 ring-1 ring-gray-700 placeholder-gray-500 resize-none focus:outline-none focus:ring-blue-500 disabled:opacity-50"
        />
        <button
          onClick={handleWildcard}
          disabled={isAnalyzing || !wildcardText.trim()}
          className="px-5 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors"
        >
          {isAnalyzing ? "…" : "Analyze"}
        </button>
      </div>
    </div>
  );
}
