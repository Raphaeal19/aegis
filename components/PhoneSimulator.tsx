"use client";

import React, { useEffect, useState } from "react";
import { PhoneScreen, Verdict, EventPhase } from "@/lib/types";
import {
  Shield,
  Phone,
  Message,
  Grid,
  Bell,
  Check,
  ChevR,
} from "@/lib/aegisIcons";

export const GRANDSON_WORDS = [
  "Hi...", "grandma...", "it's", "Tommy...", "I'm", "in",
  "jail...", "I", "need", "$2,000...", "in", "gift",
  "cards...", "don't", "tell", "mom",
];

interface Props {
  screen: PhoneScreen | null;
  verdict: Verdict | null;
  phase: EventPhase;
  onDismiss: () => void;
  onScenario?: (id: string) => void;
  transcriptWords?: string[];
}

// ─── iOS status bar ────────────────────────────────────────────
function IOSStatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? "#fff" : "#000";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 24px 0",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 20,
        width: "100%",
      }}
    >
      {/* time */}
      <span
        style={{
          fontFamily: '-apple-system, "SF Pro", system-ui',
          fontWeight: 590,
          fontSize: 15,
          lineHeight: "20px",
          color: c,
        }}
      >
        9:41
      </span>
      {/* right cluster — signal, wifi, battery */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* signal bars */}
        <svg width="17" height="11" viewBox="0 0 19 12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill={c} />
          <rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill={c} />
          <rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill={c} />
          <rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill={c} />
        </svg>
        {/* wifi */}
        <svg width="15" height="11" viewBox="0 0 17 12">
          <path
            d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z"
            fill={c}
          />
          <path
            d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z"
            fill={c}
          />
          <circle cx="8.5" cy="10.5" r="1.5" fill={c} />
        </svg>
        {/* battery */}
        <svg width="25" height="12" viewBox="0 0 27 13">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="12"
            rx="3.5"
            stroke={c}
            strokeOpacity="0.35"
            fill="none"
          />
          <rect x="2" y="2" width="20" height="9" rx="2" fill={c} />
          <path
            d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z"
            fill={c}
            fillOpacity="0.4"
          />
        </svg>
      </div>
    </div>
  );
}

// ─── Call timer ───────────────────────────────────────────────
function CallTimer() {
  const [seconds, setSeconds] = useState(23);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return <span>{m}:{String(s).padStart(2, "0")}</span>;
}

// ─── SMS body renderer (highlights URLs) ─────────────────────
function SmsBodyRenderer({ text }: { text: string }) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return (
    <>
      {parts.map((part, i) =>
        urlRegex.test(part) ? (
          <span key={i} style={{ color: "#C28A2C", wordBreak: "break-all" }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

// ─── Screen backdrops ─────────────────────────────────────────

function CallBackdrop({
  screen,
  transcriptWords,
}: {
  screen: PhoneScreen;
  transcriptWords?: string[];
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(130% 90% at 50% 0%, #3A4A55 0%, #232C33 55%, #161C21 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div
          style={{ fontSize: 14, opacity: 0.65, marginBottom: 10, letterSpacing: 0.2 }}
        >
          Unknown number
        </div>
        <div style={{ fontSize: 28, fontWeight: 600 }}>{screen.callerNumber}</div>
        <div style={{ fontSize: 14, opacity: 0.55, marginTop: 12 }}>calling…</div>
      </div>

      {/* live transcript bubble */}
      {transcriptWords && transcriptWords.length > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 190,
            left: 20,
            right: 20,
            background: "rgba(0,0,0,0.5)",
            borderRadius: 14,
            padding: "12px 16px",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.5)",
              marginBottom: 4,
            }}
          >
            Live transcript
          </div>
          <div
            style={{ fontSize: 14, color: "#fff", lineHeight: 1.4 }}
          >
            {transcriptWords.join(" ")}
            <span style={{ opacity: 0.4 }}>▌</span>
          </div>
        </div>
      )}

      {/* call action buttons */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "#E5534B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path
                d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
                fill="white"
                stroke="none"
              />
            </svg>
          </div>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Decline</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "#2DC653",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path
                d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
                fill="white"
                stroke="none"
              />
            </svg>
          </div>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Accept</span>
        </div>
      </div>
    </div>
  );
}

function SmsBackdrop({ screen }: { screen: PhoneScreen }) {
  const senderInitial = (screen.smsFrom?.[0] ?? "?").toUpperCase();
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FBF9F5" }}>
      {/* header */}
      <div
        style={{
          paddingTop: 60,
          padding: "60px 16px 12px",
          textAlign: "center",
          borderBottom: "1px solid rgba(0,0,0,.06)",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 99,
            background: "#E3DDD0",
            margin: "0 auto 6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9A9183",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          {senderInitial}
        </div>
        <div style={{ fontWeight: 700, fontSize: 15, color: "#2B2720" }}>
          {screen.smsFrom}
        </div>
        <div style={{ fontSize: 12, color: "#9A9183" }}>Unknown sender</div>
      </div>
      {/* message bubble */}
      <div style={{ padding: "18px 16px" }}>
        <div
          style={{
            maxWidth: "82%",
            background: "#fff",
            borderRadius: "4px 18px 18px 18px",
            padding: "12px 15px",
            fontSize: 15,
            lineHeight: 1.45,
            color: "#2B2720",
            boxShadow: "0 1px 3px rgba(0,0,0,.06)",
          }}
        >
          <SmsBodyRenderer text={screen.smsBody ?? ""} />
        </div>
      </div>
    </div>
  );
}

function EmailBackdrop() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FBF9F5" }}>
      <div
        style={{
          paddingTop: 60,
          padding: "60px 18px 14px",
          borderBottom: "1px solid rgba(0,0,0,.06)",
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: "#9A9183",
            fontWeight: 700,
            marginBottom: 9,
            letterSpacing: ".02em",
          }}
        >
          INBOX
        </div>
        <div
          style={{
            fontSize: 19,
            fontWeight: 700,
            color: "#2B2720",
            lineHeight: 1.3,
          }}
        >
          Urgent: your account will be closed
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            marginTop: 13,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 99,
              background: "#E3DDD0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9A9183",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            SB
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#2B2720" }}>
              Secure Banking Team
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#9A9183",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              service@secure-bank-alerts.com
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          padding: "16px 18px",
          fontSize: 15,
          lineHeight: 1.5,
          color: "#2B2720",
        }}
      >
        Dear Customer, we noticed unusual activity on your account. It will be
        suspended within 24 hours unless you verify your identity now.
        <div
          style={{
            marginTop: 16,
            background: "#C0392B",
            color: "#fff",
            borderRadius: 9,
            padding: "12px 16px",
            display: "inline-block",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          Verify my account
        </div>
      </div>
    </div>
  );
}

function InstallBackdrop({ screen }: { screen: PhoneScreen }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 16px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 22,
          padding: "24px 20px",
          boxShadow: "0 30px 60px rgba(0,0,0,.5)",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "#003880",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: 18,
              marginBottom: 10,
            }}
          >
            TV
          </div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 15,
              color: "#1a1a1a",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Allow {screen.installApp} to access your device?
          </div>
        </div>
        {[
          { label: "Camera" },
          { label: "Microphone" },
          { label: "Files and media" },
          { label: "Screen capture and control" },
        ].map((perm, i, arr) => (
          <div
            key={perm.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < arr.length - 1 ? "1px solid rgba(0,0,0,.06)" : "none",
              fontSize: 14,
              color: "#333",
            }}
          >
            <span>{perm.label}</span>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            gap: 10,
            marginTop: 16,
          }}
        >
          <button
            style={{
              flex: 1,
              background: "#f2f2f2",
              color: "#333",
              border: "none",
              borderRadius: 12,
              padding: "12px 0",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Don&apos;t Allow
          </button>
          <button
            style={{
              flex: 1,
              background: "#1a73e8",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "12px 0",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            Allow
          </button>
        </div>
      </div>
    </div>
  );
}

function TransferBackdrop({ screen }: { screen: PhoneScreen }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
      {/* Chase blue header */}
      <div
        style={{
          background: "#003087",
          padding: "60px 20px 16px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            flex: 1,
            color: "#fff",
            fontWeight: 600,
            fontSize: 16,
            textAlign: "center",
          }}
        >
          Send Money
        </div>
      </div>
      {/* recipient */}
      <div style={{ padding: "20px 16px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "#f7f7f7",
            borderRadius: 14,
            padding: "14px",
            border: "1px solid #eee",
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "#003087",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            CH
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15, color: "#1a1a1a" }}>
              {screen.transferRecipient}
            </div>
            <div style={{ fontSize: 12, color: "#888" }}>External account</div>
          </div>
          <span
            style={{
              background: "#FFF3CD",
              color: "#856404",
              fontSize: 11,
              fontWeight: 700,
              padding: "4px 8px",
              borderRadius: 99,
            }}
          >
            New
          </span>
        </div>
        {/* amount */}
        <div style={{ textAlign: "center", padding: "24px 0 16px" }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>
            Transfer amount
          </div>
          <div style={{ fontSize: 38, fontWeight: 700, color: "#1a1a1a" }}>
            {screen.transferAmount}
          </div>
        </div>
        {/* details row */}
        <div
          style={{
            background: "#f7f7f7",
            borderRadius: 12,
            padding: "12px 14px",
            border: "1px solid #eee",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: 12, color: "#888" }}>From</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a" }}>
              Checking ••••4521
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "#888" }}>Memo</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#1a1a1a",
                maxWidth: "60%",
                textAlign: "right",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {screen.transferRecipient}
            </span>
          </div>
        </div>
        <button
          style={{
            width: "100%",
            background: "#003087",
            color: "#fff",
            border: "none",
            borderRadius: 16,
            padding: "16px",
            fontWeight: 600,
            fontSize: 16,
            marginTop: 20,
            cursor: "pointer",
          }}
        >
          Send Money
        </button>
      </div>
    </div>
  );
}

// ─── Backdrop selector ────────────────────────────────────────
function BackdropForScreen({
  screen,
  transcriptWords,
}: {
  screen: PhoneScreen | null;
  transcriptWords?: string[];
}) {
  if (!screen) return null;
  if (screen.kind === "call") {
    return <CallBackdrop screen={screen} transcriptWords={transcriptWords} />;
  }
  if (screen.kind === "sms") {
    return <SmsBackdrop screen={screen} />;
  }
  if (screen.kind === "install") {
    return <InstallBackdrop screen={screen} />;
  }
  if (screen.kind === "transfer") {
    return <TransferBackdrop screen={screen} />;
  }
  return null;
}

// ─── Home screen ─────────────────────────────────────────────
function HomeScreen({ onScenario }: { onScenario?: (id: string) => void }) {
  return (
    <div
      style={{
        background: "var(--bg)",
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        padding: "80px 18px 24px",
      }}
    >
      {/* greeting */}
      <div
        className="small"
        style={{ fontWeight: 650, color: "var(--ink-3)", padding: "4px 4px 0" }}
      >
        Good afternoon
      </div>

      {/* status hero card */}
      <div
        className="card fade-up"
        style={{
          marginTop: 10,
          padding: "26px 22px",
          background:
            "linear-gradient(160deg, color-mix(in oklab, var(--accent) 12%, var(--surface)) 0%, var(--surface) 70%)",
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 17,
            background: "var(--accent)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <Shield style={{ width: 30, height: 30 }} />
        </div>
        <h1 className="title" style={{ margin: 0 }}>
          All quiet right now
        </h1>
        <p className="body" style={{ margin: "10px 0 0" }}>
          Aegis is keeping a quiet eye on your calls and texts. There&apos;s
          nothing you need to do.
        </p>
      </div>

      {/* see how it helps */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: "28px 4px 12px",
        }}
      >
        <h2 className="headline">See how it helps</h2>
        <span className="small" style={{ fontWeight: 600 }}>
          Examples
        </span>
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        {[
          { Icon: Phone, id: "grandson_call", label: "Phone call", desc: "Grandparent scam" },
          { Icon: Message, id: "fake_bank_sms", label: "Text message", desc: "Fake bank alert" },
          { Icon: Message, id: "smish", label: "Delivery text", desc: "Smishing link" },
          { Icon: Grid, id: "remote_access", label: "App install", desc: "Remote access" },
{ Icon: Check, id: "benign_pharmacy", label: "Pharmacy text", desc: "Safe — no action" },
        ].map((item, i) => (
          <button
            key={i}
            className="row"
            onClick={() => onScenario?.(item.id)}
          >
            <div className="tile">
              <item.Icon />
            </div>
            <div style={{ flex: 1 }}>
              <div
                className="headline"
                style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}
              >
                {item.label}
              </div>
              <div className="small" style={{ marginTop: 2 }}>
                {item.desc}
              </div>
            </div>
            <ChevR
              style={{ width: 18, height: 18, color: "var(--ink-3)", flexShrink: 0 }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Advisory overlay (verdict sheet) ────────────────────────
function AdvisoryOverlay({
  verdict,
  screen,
  transcriptWords,
  onDismiss,
}: {
  verdict: Verdict;
  screen: PhoneScreen | null;
  transcriptWords?: string[];
  onDismiss: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!verdict.advisory) return null;
  const { advisory } = verdict;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200 }}>
      {/* backdrop still visible behind */}
      <BackdropForScreen screen={screen} transcriptWords={transcriptWords} />

      {/* scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(20,16,8,.42)",
          animation: "aegisScrim .3s ease both",
        }}
      />

      {/* branded pill at top */}
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "7px 15px 7px 9px",
            borderRadius: 999,
            background: "rgba(20,16,8,.64)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            color: "#fff",
            boxShadow: "0 6px 18px rgba(0,0,0,.30)",
          }}
        >
          <span
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Shield style={{ width: 15, height: 15 }} />
          </span>
          <span
            style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em" }}
          >
            Aegis
          </span>
        </div>
      </div>

      {/* advisory sheet */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          background: "var(--surface)",
          borderRadius: "28px 28px 0 0",
          boxShadow: "var(--shadow-sheet)",
          animation: "aegisSheetUp .42s cubic-bezier(.2,.8,.25,1) both",
          maxHeight: "80%",
          overflowY: "auto",
          paddingBottom: 28,
        }}
      >
        {/* grabber */}
        <div
          style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}
        >
          <div
            style={{
              width: 40,
              height: 5,
              borderRadius: 99,
              background: "var(--hairline)",
            }}
          />
        </div>

        {/* from Aegis header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "14px 22px 0",
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              background: "var(--accent)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Shield style={{ width: 16, height: 16 }} />
          </div>
          <div
            className="small"
            style={{ color: "var(--ink-2)", fontWeight: 650 }}
          >
            from Aegis
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 7,
              color: "var(--attention)",
              fontWeight: 700,
              fontSize: "var(--t-small)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 99,
                background: "var(--attention)",
              }}
            />
            Heads up
          </div>
        </div>

        {/* title */}
        <div style={{ padding: "16px 22px 0" }}>
          <h2 className="title" style={{ margin: 0, color: "#111" }}>
            {advisory.title}
          </h2>
        </div>

        {/* what you can do — always visible */}
        {advisory.steps.length > 0 && (
          <div style={{ padding: "4px 22px 0" }}>
            <div className="eyebrow" style={{ margin: "18px 0 12px" }}>
              What you can do
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              {advisory.steps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 99,
                      flexShrink: 0,
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 1,
                    }}
                  >
                    <Check style={{ width: 15, height: 15 }} />
                  </div>
                  <div
                    className="body ink"
                    style={{
                      fontSize: "var(--t-sub)",
                      lineHeight: 1.45,
                    }}
                  >
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* action buttons */}
        <div style={{ padding: "22px 22px 0" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={onDismiss}
            >
              Got it
            </button>
            <button
              className="btn btn-ghost"
              style={{ flex: 1 }}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? "Show less" : "Learn more"}
            </button>
          </div>
          {expanded && (
            <p
              className="body"
              style={{ marginTop: 14, marginBottom: 0 }}
            >
              {advisory.why}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Safe banner ──────────────────────────────────────────────
function SafeBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 16,
        right: 16,
        zIndex: 200,
        background: "var(--accent)",
        color: "#fff",
        borderRadius: 14,
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 6px 18px rgba(46,125,113,.3)",
        cursor: "pointer",
      }}
      onClick={onDismiss}
    >
      <Check style={{ width: 20, height: 20, flexShrink: 0 }} />
      <span style={{ fontSize: 15, fontWeight: 650 }}>No threat detected</span>
    </div>
  );
}

// ─── Analysing indicator ──────────────────────────────────────
function AnalysingIndicator() {
  return (
    <div
      style={{
        position: "absolute",
        top: 58,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 100,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "7px 15px 7px 9px",
          borderRadius: 999,
          background: "rgba(20,16,8,.64)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          color: "#fff",
          boxShadow: "0 6px 18px rgba(0,0,0,.3)",
        }}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 7,
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Shield style={{ width: 15, height: 15 }} />
        </span>
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          Aegis is analysing…
        </span>
        <span
          className="analyzing-dot"
          style={{
            width: 8,
            height: 8,
            borderRadius: 99,
            background: "var(--attention)",
          }}
        />
      </div>
    </div>
  );
}

// ─── Tab bar ──────────────────────────────────────────────────
function TabBar() {
  return (
    <nav className="tabbar">
      {[
        { label: "Home", Icon: Shield, active: true },
        { label: "Activity", Icon: Bell, active: false },
        { label: "Settings", Icon: Grid, active: false },
      ].map(({ label, Icon, active }) => (
        <button key={label} className={`tab${active ? " active" : ""}`}>
          <Icon />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── Main export ──────────────────────────────────────────────
export function PhoneSimulator({
  screen,
  verdict,
  phase,
  onDismiss,
  onScenario,
  transcriptWords,
}: Props) {
  const isDark =
    screen?.kind === "call" ||
    (screen?.kind === "install" && true); // install has dark bg too

  const showHome = phase === "idle" || screen?.kind === "home" || !screen;
  const showBackdrop = !showHome;
  const showAdvisory =
    phase === "verdict" &&
    verdict &&
    (verdict.level === "warning" || verdict.level === "danger") &&
    verdict.advisory !== undefined;
  const showSafe =
    phase === "verdict" && verdict?.level === "safe";
  const showAnalysing = phase === "analyzing";

  return (
    <div className="aegis-phone-ui" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* iOS device frame */}
      <div
        style={{
          width: 288,
          height: 624,
          borderRadius: 43,
          overflow: "hidden",
          position: "relative",
          background: isDark ? "#000" : "#F2F2F7",
          boxShadow:
            "0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)",
          fontFamily: "-apple-system, system-ui, sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: "absolute",
            top: 11,
            left: "50%",
            transform: "translateX(-50%)",
            width: 91,
            height: 27,
            borderRadius: 22,
            background: "#000",
            zIndex: 50,
          }}
        />

        {/* Status bar */}
        <div
          style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}
        >
          <IOSStatusBar dark={isDark} />
        </div>

        {/* Content */}
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            paddingTop: 0,
          }}
        >
          <div
            style={{
              flex: 1,
              overflow: "hidden",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Home screen */}
            {showHome && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <HomeScreen onScenario={onScenario} />
                <TabBar />
              </div>
            )}

            {/* Backdrop for event / analyzing / verdict */}
            {showBackdrop && !showAdvisory && (
              <BackdropForScreen
                screen={screen}
                transcriptWords={transcriptWords}
              />
            )}

            {/* Analysing pill */}
            {showAnalysing && <AnalysingIndicator />}

            {/* Advisory overlay (warning + danger) */}
            {showAdvisory && verdict && (
              <AdvisoryOverlay
                verdict={verdict}
                screen={screen}
                transcriptWords={transcriptWords}
                onDismiss={onDismiss}
              />
            )}

            {/* Safe banner */}
            {showSafe && (
              <>
                <BackdropForScreen screen={screen} />
                <SafeBanner onDismiss={onDismiss} />
              </>
            )}
          </div>
        </div>

        {/* Home indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 60,
            height: 34,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            paddingBottom: 8,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 125,
              height: 5,
              borderRadius: 100,
              background: isDark
                ? "rgba(255,255,255,0.7)"
                : "rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
