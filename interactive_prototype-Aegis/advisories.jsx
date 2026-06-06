// advisories.jsx — the heart of the product.
// A calm advisory sheet that slides up over a representative backdrop.
// Follows the PRD's unified advisory language: plain statement → why →
// what you can do → "X has not …" reassurance. No red, no alarm.

const { Phone, Message, Globe, Chat, Shield, Check, X, Lock, Mail } = window.AegisIcons;

// ---- demo scenarios (content references APP_NAME via {app}) ----
const ADVISORY_DEMOS = [
{
  key: "sms",
  channel: "Text message",
  Icon: Message,
  backdrop: "sms",
  title: "This text looks like a scam",
  why: "It’s pretending to be FedEx, but the sender’s number doesn’t belong to a real delivery company.",
  steps: [
  "Don’t tap any links inside it.",
  "Expecting a package? Check the tracking on the carrier’s official app or website instead.",
  "When you’re ready, you can delete the message."],

  closing: (app) => `${app} hasn’t blocked this message or contacted anyone. It’s still here for you to read.`
},
{
  key: "email",
  channel: "Email",
  Icon: Mail,
  backdrop: "email",
  title: "This email looks like a scam",
  why: "It claims to be your bank and says your account will be closed unless you ‘verify’ right now. Real banks never ask you to confirm your details through a link in an email.",
  steps: [
  "Don’t click the link or button inside it.",
  "If you’re worried, call your bank using the number on the back of your card.",
  "When you’re ready, you can move it to your junk folder."],

  closing: (app) => `${app} hasn’t deleted this email or contacted your bank. It’s still in your inbox.`
},
{
  key: "call",
  channel: "Phone call",
  Icon: Phone,
  backdrop: "call",
  title: "This call looks like a scam",
  why: "The caller says they’re from the IRS and is demanding payment today. Real agencies never call to demand immediate payment or gift cards.",
  steps: [
  "You don’t have to decide anything right now.",
  "Hang up and call the real organization back using the number on their official website.",
  "Or call a family member to talk it through first."],

  closing: (app) => `${app} hasn’t ended the call or done anything. You’re still connected — the choice is yours.`
},
{
  key: "popup",
  channel: "Web browser",
  Icon: Globe,
  backdrop: "browser",
  title: "This page is trying to scare you",
  why: "This isn’t a real warning. Your phone doesn’t have a virus. Real companies like Apple never show a pop-up asking you to call a number.",
  steps: [
  "You can safely close this tab using the bar at the top of your browser.",
  "If it won’t close, leave the browser by swiping up to the home screen.",
  "Please don’t call the number on the screen."],

  closing: (app) => `${app} hasn’t closed this tab or blocked anything. You’re still on the page.`
},
{
  key: "social",
  channel: "Social message",
  Icon: Chat,
  backdrop: "social",
  title: "This message matches a common scam",
  why: "Friendly messages from strangers — especially mentioning being widowed or working overseas — sometimes lead to a request for money weeks later.",
  steps: [
  "There’s no rush to reply.",
  "Be cautious if they ever mention money, crypto, or an emergency.",
  "You can search their photo on Google Images to see if it was taken from someone else."],

  closing: (app) => `${app} hasn’t blocked or reported this account. Nothing has changed.`
}];


// ============================================================
// Backdrops — simple, representative scenes the sheet rises over
// ============================================================
function Backdrop({ type }) {
  if (type === "call") {
    return (
      <div style={{ position: "absolute", inset: 0, background:
        "radial-gradient(130% 90% at 50% 0%, #3A4A55 0%, #232C33 55%, #161C21 100%)" }}>
        <div style={{ position: "absolute", top: 96, left: 0, right: 0, textAlign: "center", color: "#fff" }}>
          <div style={{ fontSize: 16, opacity: .65, marginBottom: 10, letterSpacing: .2 }}>Unknown number</div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>(202) 555‑0147</div>
          <div style={{ fontSize: 16, opacity: .55, marginTop: 12 }}>calling…</div>
        </div>
      </div>);

  }
  if (type === "browser") {
    return (
      <div style={{ position: "absolute", inset: 0, background: "#11151B" }}>
        <div style={{ position: "absolute", inset: 0, background:
          "repeating-linear-gradient(45deg, #1b2129 0 14px, #161b22 14px 28px)" }} />
        <div style={{ position: "absolute", top: "20%", left: 20, right: 20, background: "#fff",
          borderRadius: 16, padding: "22px 20px", boxShadow: "0 30px 60px rgba(0,0,0,.5)", textAlign: "center" }}>
          <div style={{ fontSize: 30, marginBottom: 6 }}>⚠️</div>
          <div style={{ fontWeight: 800, color: "#C0392B", fontSize: 18 }}>SYSTEM WARNING</div>
          <div style={{ fontSize: 14, color: "#333", margin: "8px 0 14px", lineHeight: 1.4 }}>
            Your iPhone has been infected with 3 viruses. Call Apple Support now to prevent damage.
          </div>
          <div style={{ background: "#C0392B", color: "#fff", borderRadius: 10, padding: "12px", fontWeight: 700 }}>
            Call 1‑800‑000‑0000
          </div>
        </div>
      </div>);

  }
  if (type === "social") {
    return (
      <div style={{ position: "absolute", inset: 0, background: "#FBF9F5" }}>
        <div style={{ paddingTop: 60, padding: "60px 16px 0", display: "flex", alignItems: "center", gap: 10,
          borderBottom: "1px solid rgba(0,0,0,.06)", paddingBottom: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 99, background:
            "linear-gradient(135deg,#d9c4a8,#b89a78)" }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>david_w_offshore</div>
            <div style={{ fontSize: 12, color: "#9A9183" }}>New message · not following you</div>
          </div>
        </div>
        <div style={{ padding: "18px 16px" }}>
          <div style={{ maxWidth: "78%", background: "#fff", borderRadius: "4px 18px 18px 18px",
            padding: "12px 15px", fontSize: 15, lineHeight: 1.45, color: "#2B2720",
            boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
            Hello dear, I hope I’m not bothering you 🙂 I’m David, a widower working on an oil rig.
            Your smile in your photo is so beautiful — I felt I had to say hello.
          </div>
        </div>
      </div>);

  }
  if (type === "email") {
    return (
      <div style={{ position: "absolute", inset: 0, background: "#FBF9F5" }}>
        <div style={{ paddingTop: 60, padding: "60px 18px 14px", borderBottom: "1px solid rgba(0,0,0,.06)" }}>
          <div style={{ fontSize: 13, color: "#9A9183", fontWeight: 700, marginBottom: 9, letterSpacing: ".02em" }}>INBOX</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: "#2B2720", lineHeight: 1.3 }}>
            Urgent: your account will be closed
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginTop: 13 }}>
            <div style={{ width: 38, height: 38, borderRadius: 99, background: "#E3DDD0", display: "flex",
              alignItems: "center", justifyContent: "center", color: "#9A9183", fontWeight: 700, flexShrink: 0 }}>SB</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#2B2720" }}>Secure Banking Team</div>
              <div style={{ fontSize: 12, color: "#9A9183", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                service@secure‑bank‑alerts.com
              </div>
            </div>
          </div>
        </div>
        <div style={{ padding: "16px 18px", fontSize: 15, lineHeight: 1.5, color: "#2B2720" }}>
          Dear Customer, we noticed unusual activity on your account. It will be suspended within 24 hours
          unless you verify your identity now.
          <div style={{ marginTop: 16, background: "#C0392B", color: "#fff", borderRadius: 9,
            padding: "12px 16px", display: "inline-block", fontWeight: 700, fontSize: 14 }}>
            Verify my account
          </div>
        </div>
      </div>);

  }
  // sms
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FBF9F5" }}>
      <div style={{ paddingTop: 60, padding: "60px 16px 12px", textAlign: "center",
        borderBottom: "1px solid rgba(0,0,0,.06)" }}>
        <div style={{ width: 44, height: 44, borderRadius: 99, background: "#E3DDD0", margin: "0 auto 6px",
          display: "flex", alignItems: "center", justifyContent: "center", color: "#9A9183", fontWeight: 700 }}>?</div>
        <div style={{ fontWeight: 700, fontSize: 15 }}>+1 (840) 555‑0192</div>
        <div style={{ fontSize: 12, color: "#9A9183" }}>Unknown sender</div>
      </div>
      <div style={{ padding: "18px 16px" }}>
        <div style={{ maxWidth: "82%", background: "#fff", borderRadius: "4px 18px 18px 18px",
          padding: "12px 15px", fontSize: 15, lineHeight: 1.45, color: "#2B2720",
          boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          FedEx: Your package is on hold due to an unpaid fee of $2.99.
          Confirm here to avoid return: fedex‑delivery‑confirm.com/track
        </div>
      </div>
    </div>);

}

// ============================================================
// The advisory sheet
// ============================================================
function AdvisoryOverlay({ demo, appName, onClose }) {
  const [dismissed, setDismissed] = React.useState(false);
  const demoKey = demo ? demo.key : null;
  React.useEffect(() => {setDismissed(false);}, [demoKey]);
  if (!demo) return null;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200 }}>
      <Backdrop type={demo.backdrop} />

      {/* dimmer — lightens once the nudge is dismissed so the whole example is visible */}
      <div onClick={onClose} style={{ position: "absolute", inset: 0,
        background: dismissed ? "rgba(20,16,8,.14)" : "rgba(20,16,8,.42)",
        transition: "background .4s ease", animation: "scrim .3s ease both" }} />

      {/* branded source banner — identifies the nudge while it's showing */}
      {!dismissed &&
      <div style={{ position: "absolute", top: 58, left: 0, right: 0, display: "flex",
        justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 15px 7px 9px",
          borderRadius: 999, background: "rgba(20,16,8,.64)", backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)", color: "#fff", boxShadow: "0 6px 18px rgba(0,0,0,.30)" }}>
          <span style={{ width: 24, height: 24, borderRadius: 7, background: "var(--accent)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield style={{ width: 15, height: 15 }} />
          </span>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em" }}>{appName}</span>
        </div>
      </div>
      }

      {/* the advice sheet */}
      {!dismissed &&
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0,
        background: "var(--surface)", borderRadius: "28px 28px 0 0",
        boxShadow: "var(--shadow-sheet)", animation: "sheetUp .42s cubic-bezier(.2,.8,.25,1) both",
        maxHeight: "84%", overflowY: "auto", paddingBottom: 28 }}>

          {/* grabber */}
          <div style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}>
            <div style={{ width: 40, height: 5, borderRadius: 99, background: "var(--hairline)" }} />
          </div>

          {/* from-app header */}
          <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "14px 22px 0" }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--accent)", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shield style={{ width: 16, height: 16 }} />
            </div>
            <div className="small" style={{ color: "var(--ink-2)", fontWeight: 650 }}>
              from {appName}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 7,
            color: "var(--attention)", fontWeight: 700, fontSize: "var(--t-small)" }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: "var(--attention)" }} />
              Heads up
            </div>
          </div>

          {/* title + why */}
          <div style={{ padding: "16px 22px 0" }}>
            <h2 className="title" style={{ margin: 0 }}>{demo.title}</h2>
            <p className="body" style={{ marginTop: 12 }}>{demo.why}</p>
          </div>

          {/* what you can do */}
          <div style={{ padding: "4px 22px 0" }}>
            <div className="eyebrow" style={{ margin: "18px 0 12px" }}>What you can do</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {demo.steps.map((s, i) =>
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 26, height: 26, borderRadius: 99, flexShrink: 0,
              background: "var(--accent-soft)", color: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
                    <Check style={{ width: 15, height: 15 }} />
                  </div>
                  <div className="body ink" style={{ fontSize: "var(--t-sub)", lineHeight: 1.45 }}>{s}</div>
                </div>
            )}
            </div>
          </div>

          {/* actions */}
          <div style={{ padding: "22px 22px 0" }}>
            <button className="btn btn-primary" onClick={() => setDismissed(true)}>Got it</button>
            <p className="small" style={{ textAlign: "center", margin: "12px 0 0" }}>
              See the full example, then close
            </p>
          </div>
        </div>
      }

      {/* after dismissing: the whole example shows, with a clear way out */}
      {dismissed &&
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0,
        padding: "16px 22px calc(22px + env(safe-area-inset-bottom,0px))",
        display: "flex", justifyContent: "center", animation: "fadeUp .3s ease both" }}>
          <button className="btn btn-primary" style={{ maxWidth: 320 }} onClick={onClose}>Close example</button>
        </div>
      }
    </div>);

}

Object.assign(window, { ADVISORY_DEMOS, AdvisoryOverlay });