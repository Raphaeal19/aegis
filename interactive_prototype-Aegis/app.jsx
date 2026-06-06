// app.jsx — shell: state machine, channel data, Tweaks, device frame.

const { IOSDevice } = window;
const { Onboarding, HomeScreen, ActivityScreen, SettingsScreen, AdvisoryOverlay } = window;
const { useTweaks, TweaksPanel, TweakSection, TweakSlider, TweakColor, TweakSelect, TweakText } = window;
const I = window.AegisIcons;

// ---- channel definitions ----
const CHANNELS = [
  { key: "calls",   name: "Phone calls",     short: "calls",           Icon: I.Phone,   desc: "Spot scam calls from unknown numbers" },
  { key: "texts",   name: "Text messages",   short: "texts",           Icon: I.Message, desc: "Check texts from people you don’t know" },
  { key: "email",   name: "Email",           short: "email",           Icon: I.Mail,    desc: "Catch fake emails pretending to be companies" },
  { key: "browser", name: "Web browser",     short: "browsing",        Icon: I.Globe,   desc: "Warn about fake virus pop‑ups" },
  { key: "social",  name: "Social messages", short: "social messages", Icon: I.Chat,    desc: "Flag scam messages from strangers" },
  { key: "apps",    name: "App installs",    short: "app installs",    Icon: I.Grid,    desc: "Notice risky remote‑control apps" },
];

const SAMPLE_LOG = [
  { channel: "texts",   band: "high",   when: "Yesterday, 4:12 PM" },
  { channel: "calls",   band: "high",   when: "Mon, 9:30 AM" },
  { channel: "browser", band: "medium", when: "Last week" },
];

const SAMPLE_FAMILY = [
  { id: 1, name: "Sarah Miller", relation: "Daughter" },
];

const RELATIONS = ["Daughter", "Son", "Spouse", "Sibling", "Grandchild", "Friend", "Neighbour", "Carer"];

const STORE_KEY = "aegis_state_v1";
function loadState() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "appName": "Aegis",
  "accent": ["#2E7D71", "#E6F0ED"],
  "font": "Hanken Grotesk",
  "textScale": 1.0
}/*EDITMODE-END*/;

const ACCENTS = [
  ["#2E7D71", "#E6F0ED"], // calm teal
  ["#3C6E8F", "#E7EEF3"], // soft slate blue
  ["#5C7A4F", "#EBF0E7"], // sage
  ["#6A6190", "#ECEAF3"], // muted heather
];

function Cog(p) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9 5.3 5.3" />
    </svg>
  );
}

// ---- privacy info sheet ----
function PrivacyInfoSheet({ appName, onClose }) {
  const can = [
    "Read what’s on your screen, only in the moment you’re looking at it",
    "Check whether a caller is in your contacts — yes or no",
    "Notice when a known remote‑control app is opened",
  ];
  const cannot = [
    "Send anything off your phone, ever",
    "Store your messages, calls, emails or photos",
    "Read your contacts, location, files or passwords",
    "Watch in the background or listen when you’re not in a call",
  ];
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0,
        background: "rgba(20,16,8,.42)", animation: "scrim .3s ease both" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--surface)",
        borderRadius: "28px 28px 0 0", boxShadow: "var(--shadow-sheet)",
        animation: "sheetUp .42s cubic-bezier(.2,.8,.25,1) both", maxHeight: "92%", overflowY: "auto", paddingBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}>
          <div style={{ width: 40, height: 5, borderRadius: 99, background: "var(--hairline)" }} />
        </div>
        <div style={{ padding: "18px 22px 0" }}>
          <h2 className="title" style={{ margin: 0 }}>What {appName} can see</h2>
          <p className="body" style={{ marginTop: 10 }}>
            In plain terms — here’s exactly what {appName} looks at, and what it can never touch.
          </p>

          <div className="eyebrow" style={{ margin: "22px 0 12px" }}>It can</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {can.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                <div style={{ width: 24, height: 24, borderRadius: 99, flexShrink: 0, marginTop: 1,
                  background: "var(--accent-soft)", color: "var(--accent)", display: "flex",
                  alignItems: "center", justifyContent: "center" }}>
                  <I.Check style={{ width: 14, height: 14 }} />
                </div>
                <span className="body ink" style={{ fontSize: "var(--t-sub)" }}>{t}</span>
              </div>
            ))}
          </div>

          <div className="eyebrow" style={{ margin: "24px 0 12px", color: "var(--ink-3)" }}>It never</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {cannot.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                <div style={{ width: 24, height: 24, borderRadius: 99, flexShrink: 0, marginTop: 1,
                  background: "var(--surface-2)", color: "var(--ink-3)", display: "flex",
                  alignItems: "center", justifyContent: "center" }}>
                  <I.X style={{ width: 13, height: 13 }} />
                </div>
                <span className="body" style={{ fontSize: "var(--t-sub)" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: "22px 22px 0" }}>
          <button className="btn btn-primary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ---- add-family-member sheet ----
function AddFamilySheet({ appName, onAdd, onClose }) {
  const [name, setName] = React.useState("");
  const [relation, setRelation] = React.useState(RELATIONS[0]);
  const valid = name.trim().length > 1;

  const field = {
    width: "100%", padding: "15px 16px", borderRadius: 14, fontFamily: "inherit",
    fontSize: "var(--t-sub)", color: "var(--ink)", background: "var(--surface-2)",
    border: "1.5px solid var(--hairline)", appearance: "none", outline: "none",
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0,
        background: "rgba(20,16,8,.42)", animation: "scrim .3s ease both" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--surface)",
        borderRadius: "28px 28px 0 0", boxShadow: "var(--shadow-sheet)",
        animation: "sheetUp .42s cubic-bezier(.2,.8,.25,1) both", maxHeight: "92%", overflowY: "auto", paddingBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}>
          <div style={{ width: 40, height: 5, borderRadius: 99, background: "var(--hairline)" }} />
        </div>

        <div style={{ padding: "18px 22px 0" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <div className="tile" style={{ width: 56, height: 56, borderRadius: 17 }}>
              <I.People style={{ width: 28, height: 28 }} />
            </div>
          </div>
          <h2 className="title" style={{ margin: 0, textAlign: "center" }}>Add a family member</h2>
          <p className="body" style={{ marginTop: 10, textAlign: "center" }}>
            Loop in someone you trust. They’ll only get a gentle heads‑up when you choose — never your
            messages, calls or photos.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
            <div>
              <label className="small" style={{ display: "block", fontWeight: 700, color: "var(--ink-2)", margin: "0 4px 7px" }}>Their name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sarah Miller"
                style={field} />
            </div>
            <div>
              <label className="small" style={{ display: "block", fontWeight: 700, color: "var(--ink-2)", margin: "0 4px 7px" }}>Relationship</label>
              <select value={relation} onChange={(e) => setRelation(e.target.value)}
                style={{ ...field, cursor: "pointer" }}>
                {RELATIONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div style={{ padding: "22px 22px 0", display: "flex", flexDirection: "column", gap: 10 }}>
          <button className="btn btn-primary" disabled={!valid}
            style={valid ? {} : { opacity: .45, pointerEvents: "none" }}
            onClick={() => onAdd({ name: name.trim(), relation })}>
            Send invitation
          </button>
          <button className="btn btn-ghost" onClick={onClose}>Not now</button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const appName = (t.appName || "Aegis").trim() || "Aegis";

  const saved = React.useMemo(loadState, []);
  const [done, setDone] = React.useState(!!saved.done);
  const [tab, setTab] = React.useState(saved.tab || "home");
  const [enabled, setEnabled] = React.useState(
    saved.enabled || { calls: false, texts: false, email: false, browser: false, social: false, apps: false }
  );
  const [log, setLog] = React.useState(saved.log || SAMPLE_LOG);
  const [family, setFamily] = React.useState(saved.family || SAMPLE_FAMILY);
  const [demo, setDemo] = React.useState(null);
  const [infoOpen, setInfoOpen] = React.useState(false);
  const [familyOpen, setFamilyOpen] = React.useState(false);

  // persist
  React.useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify({ done, tab, enabled, log, family }));
  }, [done, tab, enabled, log, family]);

  const toggle = (key) => setEnabled((e) => ({ ...e, [key]: !e[key] }));
  const addFamily = (m) => setFamily((f) => [...f, { ...m, id: Date.now() }]);

  // ---- token style driven by tweaks ----
  const sc = t.textScale || 1;
  const px = (n) => `${Math.round(n * sc)}px`;
  const rootStyle = {
    "--accent": t.accent[0],
    "--accent-soft": t.accent[1],
    "--t-display": px(33), "--t-title": px(26), "--t-headline": px(21),
    "--t-body": px(18), "--t-sub": px(16), "--t-small": px(14), "--t-button": px(18),
    fontFamily: `"${t.font}", system-ui, sans-serif`,
  };

  let body;
  if (!done) {
    body = (
      <Onboarding appName={appName} channels={CHANNELS} enabled={enabled} toggle={toggle}
        onDone={() => { setDone(true); setTab("home"); }} />
    );
  } else {
    body = (
      <React.Fragment>
        {tab === "home" && (
          <HomeScreen appName={appName} channels={CHANNELS} enabled={enabled} log={log} openDemo={setDemo}
            family={family} onAddFamily={() => setFamilyOpen(true)} />
        )}
        {tab === "activity" && (
          <ActivityScreen appName={appName} channels={CHANNELS} log={log} clearLog={() => setLog([])} />
        )}
        {tab === "settings" && (
          <SettingsScreen appName={appName} channels={CHANNELS} enabled={enabled} toggle={toggle}
            clearLog={() => setLog([])} replayTour={() => { setDone(false); }}
            showInfo={() => setInfoOpen(true)} />
        )}
        <nav className="tabbar">
          {[
            { k: "home", label: "Home", Ico: I.Shield },
            { k: "activity", label: "Activity", Ico: I.Bell },
            { k: "settings", label: "Settings", Ico: Cog },
          ].map(({ k, label, Ico }) => (
            <button key={k} className={"tab" + (tab === k ? " active" : "")} onClick={() => setTab(k)}>
              <Ico /><span>{label}</span>
            </button>
          ))}
        </nav>
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
      <div className="stage">
        <IOSDevice>
          <div className="app-root" style={rootStyle}>
            {body}
            {demo && <AdvisoryOverlay demo={demo} appName={appName} onClose={() => setDemo(null)} />}
            {infoOpen && <PrivacyInfoSheet appName={appName} onClose={() => setInfoOpen(false)} />}
            {familyOpen && <AddFamilySheet appName={appName}
              onAdd={(m) => { addFamily(m); setFamilyOpen(false); }}
              onClose={() => setFamilyOpen(false)} />}
          </div>
        </IOSDevice>
      </div>

      <TweaksPanel>
        <TweakSection label="Brand" />
        <TweakText label="App name" value={t.appName} onChange={(v) => setTweak("appName", v)} />
        <TweakColor label="Accent" value={t.accent} options={ACCENTS} onChange={(v) => setTweak("accent", v)} />
        <TweakSection label="Typography" />
        <TweakSelect label="Typeface" value={t.font}
          options={["Hanken Grotesk", "Mulish", "Source Sans 3"]}
          onChange={(v) => setTweak("font", v)} />
        <TweakSlider label="Text size" value={t.textScale} min={0.9} max={1.3} step={0.05}
          onChange={(v) => setTweak("textScale", v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
