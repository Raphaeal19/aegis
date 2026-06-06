// onboarding.jsx — the trust-building welcome sequence.
// One clear idea per screen, calm copy, big tap targets.

const OB = window.AegisIcons;

function Emblem({ Icon, children }) {
  return (
    <div className="emblem" style={{ margin: "0 auto" }}>
      <div className="halo r3" />
      <div className="halo r2" />
      <div className="mark">{Icon ? <Icon /> : children}</div>
    </div>
  );
}

// a small reassurance line item (used on the promise screen)
function Assurance({ Icon, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
      <div style={{ width: 38, height: 38, borderRadius: 11, flexShrink: 0,
        background: "var(--accent-soft)", color: "var(--accent)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon style={{ width: 21, height: 21 }} />
      </div>
      <div className="body ink" style={{ fontSize: "var(--t-sub)", fontWeight: 550 }}>{children}</div>
    </div>
  );
}

function Onboarding({ appName, channels, enabled, toggle, onDone }) {
  const [step, setStep] = React.useState(0);
  const TOTAL = 6;
  const scrollRef = React.useRef(null);

  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [step]);

  const next = () => (step < TOTAL - 1 ? setStep(step + 1) : onDone());
  const back = () => setStep(Math.max(0, step - 1));

  const onCount = channels.filter((c) => enabled[c.key]).length;

  // ---- per-step content ----
  let content, primaryLabel = "Continue", secondary = null;

  if (step === 0) {
    content = (
      <div className="fade-up" style={{ textAlign: "center", paddingTop: 40 }}>
        <Emblem Icon={OB.Shield} />
        <h1 className="display" style={{ margin: "34px 0 0" }}>
          A second opinion,<br />right when you need one.
        </h1>
        <p className="body" style={{ margin: "18px auto 0", maxWidth: 320 }}>
          {appName} quietly helps you spot scam calls, texts and messages — and explains
          what it sees in plain words. You always decide what to do.
        </p>
      </div>
    );
    primaryLabel = "Get started";
  }

  else if (step === 1) {
    content = (
      <div className="fade-up">
        <Emblem Icon={OB.Hand} />
        <h1 className="title" style={{ margin: "30px 0 0", textAlign: "center" }}>
          We give advice.<br />You stay in charge.
        </h1>
        <p className="body" style={{ margin: "16px auto 26px", maxWidth: 330, textAlign: "center" }}>
          {appName} never hangs up calls, blocks messages or deletes anything. It simply
          lets you know when something looks off.
        </p>
        <div className="card" style={{ padding: "20px 18px", display: "flex", flexDirection: "column", gap: 18 }}>
          <Assurance Icon={OB.Bell}>Only ever a gentle heads‑up</Assurance>
          <Assurance Icon={OB.Hand}>You make every decision</Assurance>
          <Assurance Icon={OB.Lock}>It never acts on your behalf</Assurance>
        </div>
      </div>
    );
  }

  else if (step === 2) {
    content = (
      <div className="fade-up">
        <Emblem Icon={OB.Lock} />
        <h1 className="title" style={{ margin: "30px 0 0", textAlign: "center" }}>
          Everything stays<br />on your phone.
        </h1>
        <p className="body" style={{ margin: "16px auto 26px", maxWidth: 330, textAlign: "center" }}>
          Your calls, texts and emails are checked right here on your device — in the moment,
          then forgotten.
        </p>
        <div className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: 16 }}>
          <Assurance Icon={OB.Lock}>Nothing is ever sent to us</Assurance>
          <Assurance Icon={OB.Eye}>Nothing is stored or recorded</Assurance>
          <Assurance Icon={OB.Shield}>We can’t see it — and neither can anyone else</Assurance>
        </div>
      </div>
    );
  }

  else if (step === 3) {
    content = (
      <div className="fade-up" style={{ textAlign: "center" }}>
        <Emblem Icon={OB.Wave} />
        <h1 className="title" style={{ margin: "30px 0 0" }}>
          Quiet until the<br />moment matters.
        </h1>
        <p className="body" style={{ margin: "16px auto 0", maxWidth: 330 }}>
          {appName} stays asleep. It wakes for a single moment — like when an unknown number
          calls — then goes right back to sleep.
        </p>
        <p className="body" style={{ margin: "16px auto 0", maxWidth: 330 }}>
          No constant listening. No watching over your shoulder. Just there when you need it.
        </p>
      </div>
    );
  }

  else if (step === 4) {
    content = (
      <div className="fade-up">
        <h1 className="title" style={{ margin: "8px 0 0" }}>Choose what you’d like help with.</h1>
        <p className="body" style={{ margin: "12px 0 22px" }}>
          Turn on only what you want. Nothing is on until you choose it — and you can change
          this anytime.
        </p>
        <div className="card" style={{ overflow: "hidden" }}>
          {channels.map((c) => (
            <button key={c.key} className="row" onClick={() => toggle(c.key)}>
              <div className="tile"><c.Icon /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="headline" style={{ fontSize: "var(--t-sub)", fontWeight: 700 }}>{c.name}</div>
                <div className="small" style={{ marginTop: 2, color: "var(--ink-2)" }}>{c.desc}</div>
              </div>
              <div className={"switch" + (enabled[c.key] ? " on" : "")}><div className="knob" /></div>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 9, alignItems: "center", justifyContent: "center",
          margin: "18px 6px 0", color: "var(--ink-3)" }}>
          <OB.Lock style={{ width: 16, height: 16, flexShrink: 0 }} />
          <span className="small">Each one only ever reads what’s on your screen, in the moment.</span>
        </div>
      </div>
    );
    primaryLabel = onCount > 0 ? `Turn on ${onCount} ${onCount === 1 ? "protection" : "protections"}` : "Continue";
  }

  else {
    content = (
      <div className="fade-up" style={{ textAlign: "center", paddingTop: 30 }}>
        <Emblem Icon={OB.Shield} />
        <h1 className="display" style={{ margin: "32px 0 0" }}>
          {appName} is<br />looking out for you.
        </h1>
        <p className="body" style={{ margin: "18px auto 0", maxWidth: 330 }}>
          {onCount > 0
            ? `It’s keeping a quiet eye on your ${listNames(channels, enabled)}. Whenever something looks like a scam, you’ll see a calm note and what you can do.`
            : `You can switch on protection for calls, texts and more anytime from the home screen.`}
        </p>
        <p className="body ink" style={{ margin: "16px auto 0", maxWidth: 320, fontWeight: 600 }}>
          The choice is always yours.
        </p>
      </div>
    );
    primaryLabel = `Go to ${appName}`;
  }

  return (
    <React.Fragment>
      {/* top bar with back */}
      <div style={{ position: "absolute", top: 60, left: 14, zIndex: 5, height: 44, display: "flex", alignItems: "center" }}>
        {step > 0 && step < TOTAL - 1 && (
          <button onClick={back} aria-label="Back" style={{ width: 44, height: 44, borderRadius: 99,
            border: "none", background: "transparent", color: "var(--ink-2)", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <OB.ChevL style={{ width: 22, height: 22 }} />
          </button>
        )}
      </div>

      <div className="screen pad-top" ref={scrollRef} style={{ padding: "78px 22px 8px" }}>
        {content}
      </div>

      <div className="actions">
        {step > 0 && (
          <div className="dots" style={{ marginBottom: 6 }}>
            {Array.from({ length: TOTAL - 1 }).map((_, i) => (
              <div key={i} className={"dot" + (i === step - 1 ? " active" : "")} />
            ))}
          </div>
        )}
        <button className="btn btn-primary" onClick={next}>{primaryLabel}</button>
        {step === 0 && (
          <button className="btn btn-ghost" onClick={() => setStep(4)}>I just want to choose what to protect</button>
        )}
        {secondary}
      </div>
    </React.Fragment>
  );
}

function listNames(channels, enabled) {
  const on = channels.filter((c) => enabled[c.key]).map((c) => c.short);
  if (on.length === 1) return on[0];
  if (on.length === 2) return `${on[0]} and ${on[1]}`;
  return on.slice(0, -1).join(", ") + " and " + on[on.length - 1];
}

Object.assign(window, { Onboarding });
