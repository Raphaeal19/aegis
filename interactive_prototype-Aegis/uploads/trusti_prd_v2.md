# Trusti — Product Requirements Document
### Event-Driven On-Device Scam Advice Agent
**Version 2.0 · Build for Humans Hackathon · June 2026**

---

## What Trusti Is — and What It Isn't

Trusti is an **advice agent**, not an execution agent.

It does not hang up calls. It does not close tabs. It does not block messages. It does not delete emails. It does not take any action on the user's behalf.

What it does: it watches specific surfaces when the user is actively using them, identifies scam patterns, and surfaces a calm, plain-language explanation of what it found — plus what the user can do about it. The user decides what to do next.

This design is intentional. The goal is not to take control away from a person who may already feel disempowered by technology. It is to give them a trusted second opinion at the exact moment they need it — like a knowledgeable friend standing next to them saying "wait, that doesn't look right."

---

## Problem Statement

Adults 60+ lost $7.7 billion to fraud in 2025. The scams span every digital surface: phone calls impersonating grandchildren with AI-cloned voices, SMS links pretending to be FedEx, emails faking the IRS, browser popups freezing the screen and demanding you call a number, remote access software installed by "tech support," and DMs from strangers building fake relationships before asking for money.

The person being targeted doesn't need an app that acts for them. They need one that explains what's happening — in words they understand — before they do something that can't be undone.

---

## Core Design Principles

1. **Advice only.** Trusti surfaces information. The user takes action. Trusti never initiates network calls, closes windows, sends messages, or touches any file or account on the user's behalf.

2. **Event-driven waking.** The agent is dormant by default. It activates only when a specific trigger fires: a call connects from an unknown number, an SMS is opened, an email renders, a browser page loads, a DM thread opens, a remote access app launches. Between events, Trusti is completely idle.

3. **On-device inference only.** All analysis runs locally using a quantized model on the device's Neural Processing Unit. No message content, no call audio, no email text, and no DM content ever leaves the device.

4. **Minimum data per event.** Each agent reads only what is directly visible or active at the trigger moment. No thread history, no inbox scanning, no background monitoring.

5. **One plain sentence, one piece of advice.** Every alert is structured as: what this looks like, why that's suspicious, and one specific thing the person can do right now. No technical vocabulary. No alarmist phrasing.

6. **Opt-in by channel.** Each feature is independently enabled. A user who wants only call advice enables just that. Nothing is on by default.

---

## Architecture: The Trigger-Advice Loop

```
TRIGGER EVENT (user-initiated action or surface activation)
       ↓
CONTEXT CAPTURE
(minimum required data for this event only, on-device, ephemeral)
       ↓
ON-DEVICE INFERENCE
(quantized DistilBERT, NPU/Neural Engine, <200ms)
       ↓
CONFIDENCE SCORE
  low  → no action, agent sleeps
  med  → small persistent advisory note
  high → full advisory panel with plain explanation + suggested action
       ↓
USER READS ADVICE → DECIDES WHAT TO DO
       ↓
AGENT SLEEPS UNTIL NEXT TRIGGER
```

No content persists after the event. The local log stores only: timestamp, which channel fired, confidence level. No message content, no call transcription, no email body.

---

## Feature Specifications

---

### Feature 1 — Call Advisor

**The problem it solves:** Scammers use AI voice cloning to impersonate grandchildren, bank reps, and government officials. The call sounds completely real. By the time the person realizes it's fake, they've already sent money or shared account details.

**Trigger condition:** An incoming call connects from a number that is NOT saved in the user's contacts.

**What does NOT trigger it:** Outgoing calls. Calls from saved contacts. Calls from numbers the user has called before. Voicemails.

**What is analyzed:**
- Caller ID and STIR/SHAKEN attestation status (metadata only — no audio required for this check)
- After the call connects: on-device live speech-to-text of the caller's words, processed in a rolling 10-second buffer. The buffer is overwritten continuously and never stored.
- The transcribed text is scored against scam signal taxonomy:
  - Urgency clusters: "immediately," "right now," "today only," "this is your last chance"
  - Impersonation claims: "IRS," "Social Security Administration," "Medicare," "your bank," "grandson," "Microsoft"
  - Payment pressure: "gift cards," "wire transfer," "cryptocurrency," "cash," "Zelle"
  - Secrecy signals: "don't tell anyone," "don't hang up," "keep this between us"
  - Threat language: "arrest warrant," "your account is suspended," "illegal activity linked to your number"

**What the user sees:**

*Medium confidence:* A small persistent ribbon at the top of the call screen (does not interrupt the call):
> *"Heads up — some things said on this call match common scam patterns."*

*High confidence:* A full advisory panel slides up from the bottom of the screen (the call remains active, the user can still talk):

---
**This call looks like a scam**

The caller claimed to be from [the IRS / your bank / a family member in trouble].

Real government agencies and banks never call to demand immediate payment, ask for gift cards, or tell you to keep the call secret.

**What you can do:**
- Hang up and call the real organization back using the number on their official website
- Call a family member to check if this is real before doing anything

*This is advice only — Trusti has not ended the call or taken any action.*

---

**Privacy implementation:**
- Audio processed via on-device Whisper Tiny (INT8 quantized, ~39MB). Runs on NPU only during the active call.
- No audio is stored. The rolling transcription buffer overwrites every 10 seconds and is cleared completely when the call ends.
- The app never stores who called, what was said, or how long the call lasted.
- Android: `TelecomManager` + `PhoneStateListener` for call state; `RECORD_AUDIO` scoped to call duration only.
- iOS: `CallKit` Call Directory Extension for caller identification; `Speech` framework for on-device transcription.
- The microphone is never active outside of a connected call from an unknown number.

**What is never collected:** Call content from contact calls. Caller identity. Call duration. Any audio outside an active suspicious call.

---

### Feature 2 — SMS Advisor

**The problem it solves:** Scam texts look exactly like legitimate delivery notifications, bank alerts, and government notices. They create urgency and contain links to convincing fake websites designed to steal credentials or install malware. Separately, receiving an OTP you didn't request is a specific and serious warning sign that someone is attempting to access an account.

**Two sub-triggers:**

**2a — Message open:** When the user opens an SMS from a number NOT in their contacts, Trusti reads the body of that single message only (not the thread history, not any other messages).

**2b — Link tap:** When the user taps a URL inside any SMS, Trusti evaluates the destination before the browser navigates. The page does not open during this check (max 1.5 seconds). This is advisory — if the user taps "Open Anyway," the link opens.

**What is analyzed:**

*For message body (2a):*
- Urgency + action request patterns
- Brand impersonation (FedEx, USPS, IRS, Social Security, Amazon, bank names)
- Payment or credential request
- Link presence combined with urgency ("click now or your package will be returned")

*For link evaluation (2b):*
- Domain registration age (from locally cached blocklist — no live DNS lookup)
- Domain similarity to known brands (edit-distance scoring against a local brand dictionary)
- Known-bad domain blocklist lookup
- Suspicious URL path patterns: /verify, /confirm, /suspended, /update-account

**Special case — uninitiated OTP detection:**
If the user receives an SMS containing a 6–8 digit numeric code in an OTP format (pattern matching, no inference required) AND the sending number has no prior message history with the user, a targeted advisory appears:

---
**You received a login code you didn't ask for**

Someone may be trying to sign into one of your accounts using your phone number.

**What you can do:**
- Do NOT share this code with anyone — even if someone calls asking for it
- Go to that service's website and change your password
- Check if there's a "recent login attempts" section in your account settings

*Trusti has not blocked anything or contacted anyone.*

---

**What the user sees (scam SMS, high confidence):**

---
**This text looks like a scam**

It's pretending to be [FedEx / your bank / the IRS] but the sender's number doesn't match a real business.

**What you can do:**
- Don't click any links in it
- If you're worried about a real package or account, go directly to the company's official website — don't use the link in this text
- Delete the message

*Trusti has not blocked this message or contacted anyone.*

---

**What the user sees (suspicious link tap, high confidence):**

---
**That link looks fake**

It's designed to look like [FedEx / your bank] but the website address is different from the real one. These sites often steal passwords or install software on your phone.

**What you can do:**
- Don't open it
- If you're expecting a real delivery, check the tracking directly on the carrier's official app or website

*Trusti has not opened or blocked this link. Tap "Open Anyway" if you're sure it's safe.*

---

**Privacy implementation:**
- Message body read only for the single message currently open — never the thread, never the inbox
- URL evaluated against a local cache only. No live network requests during evaluation.
- No message content, sender ID, or URL stored after the advisory is dismissed
- Android: Notification Listener Service scoped to reading content of the currently-viewed message; custom deep-link intent filter for link tap interception
- iOS: Messages Filter Extension (handles unknown sender messages); Safari Content Blocker (handles URL-level checks). Full in-message link interception is more limited on iOS due to sandbox restrictions.

---

### Feature 3 — Email Advisor

**The problem it solves:** Phishing emails are the single most reported fraud complaint type, accounting for 24% of all elder fraud complaints in 2025. They impersonate banks, the IRS, Medicare, Amazon, and tech companies with high visual fidelity. The "tell" is almost always in the sender address or the links — things most people don't know to check.

**Trigger condition:** User opens and renders an email in their mail client. Trusti reads the body of that single email only — not on arrival, not in the background. Only when the user actively opens it.

**What is analyzed:**
- Sender display name vs. actual sending domain mismatch ("Chase Bank" sending from "chase-alert19@gmail.com")
- Urgency + action request combination in the body
- Presence of links where the displayed text doesn't match the actual href destination
- Brand impersonation signals: known company names/logos referenced in content + mismatched domain
- Specific scam patterns: "verify your account," "your account will be closed," "you owe," "click to claim," "action required within 24 hours"

**What the user sees (high confidence):**

---
**This email looks like a scam**

It says it's from [Chase / the IRS / Amazon] but it was actually sent from a completely different email address. Real companies use their own official email addresses.

It's also asking you to click a link urgently. Scammers create urgency so you act before you think.

**What you can do:**
- Don't click any links in this email
- If you're worried about your real account, go directly to [company]'s website by typing the address yourself — never from a link in an email
- Mark the email as spam and delete it

*Trusti has not deleted this email or clicked anything. You're still looking at the email.*

---

**Privacy implementation:**
- Email body accessed only for the email currently rendered — no background inbox scanning, no email on arrival
- Android: Accessibility Service reads the active screen's text content (foreground only; not background mail access)
- iOS: Mail Plugin (available on iPadOS/macOS); on iPhone the implementation is constrained by Apple's mail app sandbox. Workaround: Share Extension triggered manually by the user ("Check this email with Trusti") — not fully automatic but fully privacy-respecting.
- No email content, sender address, subject, or links stored or transmitted
- Sender mismatch detection is purely local string comparison — no external lookup

---

### Feature 4 — Browser & Popup Advisor

**The problem it solves:** Two specific browser-based attacks cause massive losses among elderly users:

1. **Fake virus alert popups** — pages that freeze the browser window with a full-screen alert saying "YOUR COMPUTER IS INFECTED — CALL MICROSOFT NOW AT 1-800-XXX-XXXX." They look terrifying. They are entirely fake. The phone number leads to a scammer who will ask to install remote access software.

2. **Remote access software installation pages** — pages that walk users through downloading AnyDesk, TeamViewer, or similar tools, after which the scammer has full control of the device and can access banking apps, transfer funds, and change passwords.

**Trigger condition:** A page finishes loading in the browser. Trusti's browser extension reads the visible text of the active tab's DOM only.

**What is analyzed:**

*For fake virus alert detection:*
- Full-screen overlay presence (CSS/DOM signals indicating the page is designed to prevent normal interaction)
- Alarming + tech-threat language: "virus," "infected," "hacked," "your files are at risk," "do not shut down your computer"
- Phone number displayed alongside urgent instructions
- Blinking/flashing visual elements combined with warning language
- Microsoft / Apple / Google brand names + urgent threat language (brand impersonation signal)

*For remote access software detection:*
- Page content referencing AnyDesk, TeamViewer, AnyViewer, UltraViewer, Supremo, or other remote access tool names
- Instruction-style language: "download," "install," "allow access," "give the technician your ID"
- Presence of a download link or button for an executable file
- Combined with: caller instruction context (if Call Advisor is also active and fired recently)

**What the user sees (fake virus popup, high confidence):**

---
**This page is trying to scare you**

This is not a real warning. Your computer or phone does not have a virus.

Real tech companies like Microsoft and Apple never pop up with a warning asking you to call a phone number. This is a scam designed to look alarming so you call without thinking.

**What you can do:**
- Close this browser tab — you can use the tab bar at the top of your browser
- If you can't close it, hold the home button to leave the browser
- Do not call the number shown on the screen

*Trusti has not closed this tab or blocked anything. You are still on this page.*

---

**What the user sees (remote access software page, high confidence):**

---
**This page is asking you to install remote control software**

Programs like AnyDesk and TeamViewer let another person take over your screen completely. Scammers use this to access your bank accounts, photos, and passwords while pretending to be tech support.

**What you can do:**
- Do not download or install anything from this page
- Close this browser tab
- If a person on the phone told you to do this, hang up — this is a known scam

*Trusti has not downloaded or blocked anything.*

---

**Privacy implementation:**
- Browser extension reads only the active tab's DOM text on page load
- No browsing history, stored passwords, bookmarks, or other tabs accessed
- No URLs or page content transmitted anywhere
- The extension runs entirely in the browser's extension sandbox
- Detection is purely local: pattern matching against known scam page templates + on-device text classifier
- Extension does NOT activate on pages from a user-defined trusted domains list (e.g., the user's actual bank, their email provider)

---

### Feature 5 — Social Media DM Advisor

**The problem it solves:** Two distinct scam types target elderly users through social media DMs:

1. **Romance/friendship scams** — a stranger sends warm, attentive messages over days or weeks, builds a sense of relationship, and eventually introduces a financial emergency or investment opportunity. These are long-con scams that cause the highest average losses of any fraud type.

2. **Impersonation DMs** — fake "platform support" accounts message users claiming their account will be deleted, or that they've won a prize, and ask them to click a link or provide credentials.

**Trigger condition:** User opens a DM thread from an account they have NO prior message history with (first-contact threads only). On Instagram and Facebook Messenger.

**What is NOT triggered:** Existing conversations with people the user has messaged before. Group chats. Notifications. The DM inbox list. Only the active, open, first-contact thread.

**What is analyzed (visible thread content only):**
- Message content pattern: excessive compliments + vague personal identity ("I'm a widower, I work on an oil rig")
- Rapid intimacy acceleration in early messages
- Investment pitch language: "crypto," "I can show you how I made money," "trading platform"
- Impersonation signals: sender name contains "support," "official," "admin," "team" + urgent action request
- External link presence in a first-contact message
- Gift/money request language in early messages

**Privacy definition — what "on-device" means for social media:**

Social media DMs present a unique privacy challenge because the content lives in the app, not on the device's file system. Trusti accesses DM content via the device's **Accessibility API** — the same API used by screen readers for the visually impaired. This means:

- Trusti reads only the **text currently rendered on screen** in the active DM thread — exactly what the user can see at that moment
- It reads **character by character from the accessibility tree**, the same way a screen reader would describe the screen to a blind user
- It does **not** access the app's internal data, database, or API
- It does **not** read messages that have scrolled off-screen or haven't loaded yet
- The moment the user closes the DM thread, access ends completely
- **No message content is stored.** The text is passed through the on-device classifier, a confidence score is returned, and the text is discarded.

This is meaningfully different from the app having access to the user's DMs. Trusti sees only what is visible on the screen, only while the user is actively looking at it — like a person sitting next to them reading over their shoulder, except the information immediately leaves their memory.

**What the user sees (romance scam opener, high confidence):**

---
**This message has patterns of a common scam**

People who build online friendships quickly with strangers — especially mentioning oil rigs, military service, or recent widowhood — sometimes turn out to be scammers. They often ask for money weeks or months later after trust has built up.

**What you can do:**
- Take it slowly — there's no rush to respond
- Be very cautious if this person ever mentions money, investments, or a financial emergency
- You can search their profile picture on Google Images to see if it was stolen from somewhere else

*Trusti has not blocked or reported this account.*

---

**What the user sees (fake platform support DM, high confidence):**

---
**This message looks like an impersonation scam**

Real Instagram / Facebook support never sends DMs asking you to click a link, verify your account, or give your password. They communicate through the app's official notification system.

**What you can do:**
- Don't click any links in this message
- Don't give out your password or phone number
- Report the account using the "..." menu in the DM thread

*Trusti has not blocked this account or contacted anyone.*

---

**Privacy implementation:**
- Accessibility Service reads only the rendered text of the currently-active DM thread
- Activates only on first-contact threads (no prior message history)
- No message content stored after advisory is dismissed
- The Accessibility Service is scoped to specific app packages (Instagram, Facebook Messenger) — it does not read any other app's content
- On iOS: Instagram's iOS sandbox is more restrictive. Trusti works via the app's Share Sheet ("Check this message with Trusti") triggered manually — less seamless but fully privacy-safe and App Store compliant.
- **What is never accessed:** DM inbox list, message history, account followers/following, profile data, images or videos in DMs

---

### Feature 6 — Remote Access App Detector

**The problem it solves:** This is the physical manifestation of the tech support scam. After a fake popup or a convincing phone call, scammers instruct the victim to download a remote access application — AnyDesk, TeamViewer, UltraViewer, AnyViewer, Supremo, or similar. Once installed and the session code is shared, the scammer has complete, real-time control of the device. They navigate directly to banking apps, transfer funds, and change passwords — all while the victim watches, often told "we're just running some security scans."

This feature is distinct from the Browser Advisor because it catches the install after it's happened — not during the web page phase.

**Trigger condition:** Any of the following app-launch events:
- A known remote access application is opened for the first time (never previously launched on this device)
- A known remote access application is opened and a session connection is being established (network activity to known remote access infrastructure)

**Monitored applications (maintained as an updateable local list):**
AnyDesk, TeamViewer, AnyViewer, UltraViewer, Supremo, RustDesk, RemotePC, Splashtop, ConnectWise Control, LogMeIn, GoToMyPC, Chrome Remote Desktop (when launched from an unknown external trigger rather than the user's own account)

**What is analyzed:**
- Is this the first time this app has been launched on this device?
- Is a session connection being initiated (network connection to remote access server infrastructure)?
- Was the Call Advisor or Browser Advisor triggered in the past 60 minutes on this device?

**What the user sees (first launch, no prior scam signal):**

---
**You're opening a remote control app**

This type of app lets another person take over your screen and control your device completely.

**Only open this if:**
- You set this up yourself for your own use
- Someone you personally know and trust asked you to install it — not someone who called you or sent a message

If a stranger online or on the phone told you to install this: this is a very common scam. Please close this app and call a family member or friend.

*Trusti has not blocked or closed this app.*

---

**What the user sees (launch + prior scam signal in last 60 minutes):**

---
**Warning — this looks like part of a scam**

A suspicious call or message was detected on this device in the last hour. Now a remote control app is being opened.

This is a common sequence: scammers call to create fear, then instruct victims to install software that gives the scammer full control of the device and access to all accounts.

**What you can do right now:**
- Close this app
- Do not give anyone a session code or ID number
- Call a family member and tell them what happened
- If you already let someone connect, disconnect the internet immediately (turn on Airplane Mode) and call your bank

*Trusti has not closed this app or disconnected anything.*

---

**Privacy implementation:**
- Android: `PackageManager` broadcast receiver for `ACTION_PACKAGE_ADDED` and app launch events. Checks installed app package names against a local blocklist. No app content or data is read.
- iOS: iOS does not expose installed app lists to third-party apps. On iOS, this feature works via the Browser Advisor catching the download page for these apps — the install-phase detection is Android-only for v1.
- No network traffic monitoring. Session detection is based on whether the remote access app transitions to a "connected" UI state (readable via Accessibility API on the app's own screen), not by inspecting packets.
- The local list of monitored app package names is updated via app updates only — no silent remote updates.

---

## Unified Advisory Design Language

Every single advisory Trusti surfaces follows the same structure, in the same tone:

```
[Plain statement of what was detected]
  — No technical terms. No "phishing detected." Just: "This looks like a scam."

[One-sentence explanation of why]
  — What makes this suspicious, in plain terms.

[What you can do]
  — 2–3 specific, actionable steps. Written for someone who may be anxious.
  — Always includes a "do nothing right now" option implicitly — never creates urgency.

[Closing clarification]
  — Always ends with: "Trusti has not [closed/blocked/contacted] anything."
  — This reminds the user they are in control.
```

**Tone:** Calm. Informative. Never panicked. Never condescending. Like a knowledgeable friend, not a warning system.

**Language rules:**
- No technical vocabulary: no "phishing," "malware," "domain," "ASR," "classifier"
- No percentages or confidence scores shown to the user
- No red warning icons or alarming visuals — a neutral, warm color palette
- Never say "you were almost scammed" — avoid shame framing
- Always frame advice as options, not instructions: "you can" not "you must"

---

## Permissions Summary

| Permission | Feature | What It Enables | What It Doesn't Do |
|---|---|---|---|
| `READ_PHONE_STATE` | Call Advisor | Detect call state, check contact membership | Cannot read call content without `RECORD_AUDIO` |
| `RECORD_AUDIO` | Call Advisor | On-device transcription of suspicious call audio only | Never records. No audio stored. Inactive between calls. |
| Notification Listener | SMS Advisor | Read body of SMS being actively viewed by user | Cannot read other notification types, other apps, or SMS history |
| Accessibility Service | Email, Social DM, Remote Access Advisor | Read on-screen text of active email / DM / app screen | Cannot read background apps, cannot access passwords, cannot capture keystrokes |
| Browser Extension | Browser & Popup Advisor | Analyze DOM of active browser tab on page load | Cannot access other tabs, history, bookmarks, or stored credentials |
| `QUERY_ALL_PACKAGES` | Remote Access Detector | Check if known remote access apps are installed or launched | Cannot read app content, data, or activity |

**Never requested:** Location. Camera. Contacts list. Gallery. Files. Clipboard. Any cloud account credentials.

---

## Privacy Architecture: Hard Constraints

**No server processing.** All inference runs on device via quantized DistilBERT on NPU. No content is transmitted to any server.

**No persistent content.** Message text, email bodies, call transcriptions, DM content — all are ephemeral. They are classified and discarded. Nothing survives past the advisory being dismissed.

**No behavioral profiling.** Trusti does not build a model of the user's habits, contacts, communication patterns, or usage history.

**No contact reading.** Trusti asks only "is this number in contacts — yes or no" via system API. It never accesses, reads, copies, or stores the contacts list.

**No background monitoring.** Every agent is dormant unless a specific trigger event fires. There is no always-on listening, no polling, no scheduled background scans.

**Local log only.** Trusti stores: timestamp, which feature fired, confidence band (low/medium/high). No content. This log is deletable in Settings at any time.

**Accessibility Service scope.** The Accessibility Service is the most powerful permission in this stack. It is scoped in the manifest to specific package names only (email client, Instagram, Messenger, target remote access apps). It does not receive events from other apps. It cannot read the home screen, system settings, banking apps, or any app not in its explicit allowlist.

---

## On-Device Model

**Model:** DistilBERT (66M parameters → INT8 quantized → ~25MB active inference memory)

**What it was trained on:** Public scam transcript corpora, FTC/IC3 complaint text samples, academic phishing datasets, synthesized scam dialogue examples. No user data.

**Inference time:**
- Apple Neural Engine (A14+): ~80–120ms
- Android NPU (Snapdragon 865+ / Dimensity 1200+): ~100–180ms

**Fallback (low-battery / NPU unavailable):** Rule-based keyword classifier activates. ~70% recall vs ~87% for ML model. Zero inference cost.

**Updates:** Model updates ship with app version updates only. No silent over-the-air model replacement.

---

## Out of Scope (v1)

- Payment interception or financial transaction monitoring (removed by design)
- Family notification or shared monitoring features
- Automated actions of any kind (no hang-ups, no closures, no deletions)
- Desktop or web platform
- Real-time AI scambait responses
- Legal call recording

---

## Hackathon MVP — Two Features in One Day

**Feature A: Browser & Popup Advisor** (Chrome Extension)
- `onCompleted` listener fires on every page load
- DOM text extraction → local keyword classifier (rule-based for speed, <50ms)
- Fake virus alert detected → inject advisory panel into the active page (non-blocking, dismissible)
- Remote access page detected → inject different advisory panel
- Demo script: load a fake "CALL MICROSOFT NOW" page → Trusti injects calm advisory text + "what you can do" steps. The page stays. The user decides.

**Feature B: SMS Advisor** (Android)
- Notification Listener reads SMS body on message open (unknown sender only)
- On-device keyword classifier scores the text
- High confidence → overlay advisory panel on top of Messages app
- Uninitiated OTP detected → targeted OTP advisory shown
- Demo script: send a fake FedEx scam SMS to the device → user opens it → Trusti advisory appears with plain-English explanation and suggested steps

**Demo narrative:**
> "She opened a text that looked like FedEx. Before she could tap anything, Trusti told her: this text is pretending to be FedEx, the link inside is likely fake, here's what to do instead. She didn't need to know what phishing was. She just needed someone to tell her it didn't look right — and leave the decision to her."

---

## Pitch Statement

> "Scammers use urgency and fear to stop people from thinking. Trusti does the opposite — it gives people the one thing scammers are trying to take away: a moment to pause and understand what's actually happening. It never acts for you. It just makes sure you always know what you're looking at."
