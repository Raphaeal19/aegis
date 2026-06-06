// screens.jsx — Home (status), Activity (privacy-safe log), Settings.

const S = window.AegisIcons;

function listNames(channels, enabled) {
  const on = channels.filter((c) => enabled[c.key]).map((c) => c.short);
  if (on.length === 0) return "calls and texts";
  if (on.length === 1) return on[0];
  if (on.length === 2) return `${on[0]} and ${on[1]}`;
  return on.slice(0, -1).join(", ") + " and " + on[on.length - 1];
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function ChannelRow({ c, on, toggle, last }) {
  return (
    <button className="row" onClick={() => toggle(c.key)} style={last ? {} : undefined}>
      <div className="tile" style={on ? {} : { background: "var(--surface-2)", color: "var(--ink-3)" }}>
        <c.Icon />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}>{c.name}</div>
        <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{c.desc}</div>
      </div>
      <div className={"switch" + (on ? " on" : "")}><div className="knob" /></div>
    </button>);

}

// ---------- HOME ----------
function HomeScreen({ appName, channels, enabled, log, openDemo, family, onAddFamily }) {
  const onChannels = channels.filter((c) => enabled[c.key]);
  const onCount = onChannels.length;

  return (
    <div className="screen pad-top" style={{ padding: "70px 18px 24px" }}>
      {/* greeting */}
      <div className="small" style={{ fontWeight: 650, color: "var(--ink-3)", padding: "4px 4px 0" }}>
        Good afternoon
      </div>

      {/* status hero */}
      <div className="card fade-up" style={{ marginTop: 10, padding: "26px 22px",
        background: "linear-gradient(160deg, color-mix(in oklab, var(--accent) 12%, var(--surface)) 0%, var(--surface) 70%)" }}>
        <div className="emblem" style={{ width: 64, height: 64, marginBottom: 18 }}>
          <div className="halo r2" style={{ inset: -10 }} />
          <div className="mark" style={{ width: 64, height: 64, borderRadius: 20 }}>
            <S.Shield style={{ width: 32, height: 32 }} />
          </div>
        </div>
        <h1 className="title" style={{ margin: 0 }}>
          {onCount > 0 ? "All quiet right now" : "Ready when you are"}
        </h1>
        <p className="body" style={{ margin: "10px 0 0" }}>
          {onCount > 0 ?
          `${appName} is keeping a quiet eye on your ${listNames(channels, enabled)}. There’s nothing you need to do.` :
          `Choose what you’d like ${appName} to help watch over. Nothing is on until you turn it on.`}
        </p>
      </div>

      {/* preview / demo */}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "28px 4px 12px" }}>
        <h2 className="headline">See how it helps</h2>
        <span className="small" style={{ fontWeight: 600 }}>Examples</span>
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        {window.ADVISORY_DEMOS.map((d) =>
        <button key={d.key} className="row" onClick={() => openDemo(d)}>
            <div className="tile"><d.Icon /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}>{d.channel}</div>
              <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{d.title}</div>
            </div>
            <S.ChevR style={{ width: 18, height: 18, color: "var(--ink-3)", flexShrink: 0 }} />
          </button>
        )}
      </div>
      <p className="small" style={{ textAlign: "center", margin: "12px 16px 0" }}>
        Tap any example to see exactly what {appName} would show you.
      </p>

      {/* family circle */}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "28px 4px 12px" }}>
        <h2 className="headline">Family</h2>
        <button onClick={onAddFamily} style={{ background: "none", border: "none", cursor: "pointer",
          color: "var(--accent)", fontWeight: 700, fontSize: "var(--t-small)", fontFamily: "inherit", padding: "4px 2px" }}>
          Add
        </button>
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        {family.map((m) =>
        <div key={m.id} className="row" style={{ cursor: "default" }}>
            <div className="tile" style={{ fontWeight: 700, fontSize: "var(--t-sub)" }}>{initials(m.name)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}>{m.name}</div>
              <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{m.relation} · Can be looped in</div>
            </div>
            <span style={{ width: 9, height: 9, borderRadius: 99, flexShrink: 0, background: "var(--accent)" }} />
          </div>
        )}
        <button className="row" onClick={onAddFamily}>
          <div className="tile" style={{ background: "var(--surface-2)", color: "var(--accent)" }}>
            <S.Plus />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700, color: "var(--accent)" }}>Add a family member</div>
            <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>Someone you trust to loop in</div>
          </div>
          <S.ChevR style={{ width: 18, height: 18, color: "var(--ink-3)", flexShrink: 0 }} />
        </button>
      </div>
      <p className="small" style={{ textAlign: "center", margin: "12px 16px 0" }}>
        Family members only get a gentle heads‑up when you choose. They never see your messages or calls.
      </p>

      {/* recent activity peek */}
      {log.length > 0 &&
      <React.Fragment>
          <div style={{ margin: "28px 4px 12px" }}>
            <h2 className="headline">Recent</h2>
          </div>
          <div className="card" style={{ overflow: "hidden" }}>
            {log.slice(0, 2).map((e, i) => <LogRow key={i} e={e} channels={channels} />)}
          </div>
        </React.Fragment>
      }
    </div>);

}

// ---------- ACTIVITY ----------
function LogRow({ e, channels }) {
  const c = channels.find((x) => x.key === e.channel) || channels[0];
  const high = e.band === "high";
  return (
    <div className="row" style={{ cursor: "default" }}>
      <div className="tile" style={{ background: "var(--surface-2)", color: "var(--ink-2)" }}><c.Icon /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}>
          {high ? "Looked like a scam" : "Worth a second look"}
        </div>
        <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{c.name} · {e.when}</div>
      </div>
      <span style={{ width: 9, height: 9, borderRadius: 99, flexShrink: 0,
        background: high ? "var(--attention)" : "var(--ink-3)" }} />
    </div>);

}

function ActivityScreen({ appName, channels, log, clearLog }) {
  return (
    <div className="screen pad-top" style={{ padding: "70px 18px 24px" }}>
      <h1 className="display" style={{ padding: "4px 4px 0", fontSize: "var(--t-title)" }}>Activity</h1>

      <div className="card" style={{ margin: "16px 0", padding: "16px", display: "flex", gap: 12,
        alignItems: "flex-start", background: "var(--surface-2)", boxShadow: "none" }}>
        <S.Lock style={{ width: 20, height: 20, color: "var(--accent)", flexShrink: 0, marginTop: 1 }} />
        <p className="small" style={{ color: "var(--ink-2)", lineHeight: 1.45 }}>
          {appName} only keeps the time and type of each alert — never the message, call or
          page itself. You can clear this list anytime.
        </p>
      </div>

      {log.length > 0 ?
      <React.Fragment>
          <div className="card" style={{ overflow: "hidden" }}>
            {log.map((e, i) => <LogRow key={i} e={e} channels={channels} />)}
          </div>
          <button className="btn btn-secondary" style={{ marginTop: 22 }} onClick={clearLog}>
            <S.Trash style={{ width: 19, height: 19 }} /> Clear activity
          </button>
        </React.Fragment> :

      <div style={{ textAlign: "center", padding: "48px 20px" }}>
          <div className="tile" style={{ width: 60, height: 60, borderRadius: 18, margin: "0 auto 18px" }}>
            <S.Check style={{ width: 30, height: 30 }} />
          </div>
          <h2 className="headline">Nothing to show</h2>
          <p className="body" style={{ marginTop: 8 }}>
            When {appName} notices something, it’ll quietly note the time and type here.
          </p>
        </div>
      }
    </div>);

}

// ---------- SETTINGS ----------
function SettingRow({ Icon, title, detail, onClick, danger, last }) {
  return (
    <button className="row" onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      {Icon &&
      <div className="tile" style={{ width: 38, height: 38, borderRadius: 11,
        background: danger ? "#F6E7E0" : "var(--accent-soft)", color: danger ? "#A8552E" : "var(--accent)" }}>
          <Icon style={{ width: 20, height: 20 }} />
        </div>
      }
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 650,
          color: danger ? "#A8552E" : "var(--ink)" }}>{title}</div>
        {detail && <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{detail}</div>}
      </div>
      {onClick && <S.ChevR style={{ width: 18, height: 18, color: "var(--ink-3)", flexShrink: 0 }} />}
    </button>);

}

function SettingsScreen({ appName, channels, enabled, toggle, clearLog, replayTour, showInfo }) {
  return (
    <div className="screen pad-top" style={{ padding: "70px 18px 24px" }}>
      <h1 className="display" style={{ padding: "4px 4px 0", fontSize: "var(--t-title)" }}>Settings</h1>

      <div className="eyebrow" style={{ margin: "22px 4px 10px" }}>What I help with</div>
      <div className="card" style={{ overflow: "hidden" }}>
        {channels.map((c) => <ChannelRow key={c.key} c={c} on={enabled[c.key]} toggle={toggle} />)}
      </div>

      <div className="eyebrow" style={{ margin: "26px 4px 10px" }}>Your privacy</div>
      <div className="card" style={{ overflow: "hidden" }}>
        <SettingRow Icon={S.Eye} title={`What ${appName} can see`} detail="And what it never touches" onClick={showInfo} />
        <SettingRow Icon={S.Globe} title="Trusted websites" detail="Pages I’ll always leave alone" onClick={() => {}} />
        <SettingRow Icon={S.Trash} title="Clear activity" detail="Remove all stored alert times" onClick={clearLog} danger />
      </div>

      <div className="eyebrow" style={{ margin: "26px 4px 10px" }}>About</div>
      <div className="card" style={{ overflow: "hidden" }}>
        <SettingRow Icon={S.Shield} title="Replay the welcome tour" onClick={replayTour} />
        <SettingRow Icon={S.Info} title={`About ${appName}`} detail="Version 1.0 · Works fully on this device" onClick={() => {}} />
      </div>

      <p className="small" style={{ textAlign: "center", margin: "26px 24px 0", lineHeight: 1.5 }}>
        {appName} runs entirely on your phone. It gives advice only — it never acts for you.
      </p>
    </div>);

}

Object.assign(window, { HomeScreen, ActivityScreen, SettingsScreen });