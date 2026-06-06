export type ThreatLevel = "safe" | "warning" | "danger";

export type EventType = "sms" | "call" | "install" | "transfer" | "notification";

export type EventPhase = "idle" | "event" | "analyzing" | "verdict";

export interface Advisory {
  title: string;
  why: string;
  steps: string[];
  closing: string;
}

export interface Verdict {
  level: ThreatLevel;
  signals: string[];
  verdict: string;
  suggestion: string;
  why: string;
  confidence: number;
  advisory?: Advisory;
}

export interface ScenarioMeta {
  service: string;
  parsed: string;
  scanning: string;
  rawInput: string;
}

export interface OsEvent {
  ts: string;
  service: string;
  event: string;
  detail: string;
}

export interface ScenarioEvent {
  id: string;
  label: string;
  type: EventType;
  content: string;
  phoneScreen: PhoneScreen;
  scenarioMeta: ScenarioMeta;
  osEvents: OsEvent[];
}

export interface PhoneScreen {
  kind: "call" | "sms" | "install" | "transfer" | "home";
  callerName?: string;
  callerNumber?: string;
  callState?: "ringing" | "connected";
  transcriptWords?: string[];
  transcriptRevealedCount?: number;
  smsFrom?: string;
  smsBody?: string;
  smsVariant?: "pharmacy";
  installApp?: string;
  installInstructor?: string;
  transferAmount?: string;
  transferRecipient?: string;
  notificationText?: string;
}
