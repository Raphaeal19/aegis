// icons.jsx — simple, consistent 24px stroke icons (UI glyphs only)
// Exported to window for use across the prototype.

const Icon = ({ d, fill, stroke = "currentColor", sw = 1.8, viewBox = "0 0 24 24", children, style }) => (
  <svg viewBox={viewBox} fill="none" style={style}
       stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} fill={fill || "none"} /> : children}
  </svg>
);

// brand mark — a calm, simple shield built from a single rounded path
const Shield = (p) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M12 2.6 19.2 5.2v6c0 4.6-3 8.1-7.2 9.9-4.2-1.8-7.2-5.3-7.2-9.9v-6L12 2.6Z"
          fill="currentColor" stroke="none" />
    <path d="M8.7 12.2l2.3 2.3 4.4-4.6" stroke="#fff" strokeWidth="1.9"
          strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const Phone = (p) => <Icon {...p} d="M6.5 3.5h3l1.4 4-2 1.4a12 12 0 0 0 6 6l1.4-2 4 1.4v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.5 5.6 2 2 0 0 1 6.5 3.5Z" />;
const Message = (p) => <Icon {...p} d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5V17H4A1.5 1.5 0 0 1 2.5 15.5V7A1.5 1.5 0 0 1 4 5.5Z" />;
const Mail = (p) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.2" />
    <path d="M4 7l8 5.5L20 7" />
  </Icon>
);
const Globe = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.4 2.6 15.6 0 18M12 3c-2.6 2.4-2.6 15.6 0 18" />
  </Icon>
);
const Chat = (p) => (
  <Icon {...p}>
    <path d="M21 11.5a7.5 8 0 0 1-10.8 7.2L4 20.5l1.9-5A8 8 0 0 1 21 11.5Z" />
  </Icon>
);
const Grid = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </Icon>
);
const Lock = (p) => (
  <Icon {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.6" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <circle cx="12" cy="15.2" r="1.1" fill="currentColor" stroke="none" />
  </Icon>
);
const Eye = (p) => (
  <Icon {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.6" />
  </Icon>
);
const Bell = (p) => <Icon {...p} d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2.5H4.4L6 16.5ZM9.5 19.5a2.6 2.6 0 0 0 5 0" />;
const Moon = (p) => <Icon {...p} d="M20 14.2A8 8 0 1 1 9.8 4 6.4 6.4 0 0 0 20 14.2Z" />;
const Check = (p) => <Icon {...p} d="M4.5 12.5l5 5 10-11" sw={2.2} />;
const ChevR = (p) => <Icon {...p} d="M9 5l7 7-7 7" sw={2} />;
const ChevL = (p) => <Icon {...p} d="M15 5l-7 7 7 7" sw={2.2} />;
const X = (p) => <Icon {...p} d="M5.5 5.5l13 13M18.5 5.5l-13 13" sw={2} />;
const Trash = (p) => (
  <Icon {...p}>
    <path d="M4.5 6.5h15M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5M6.5 6.5l1 13a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-13" />
  </Icon>
);
const Sleep = (p) => (
  <Icon {...p}>
    <path d="M13 5h5l-5 6h5" sw={1.7} />
    <path d="M5 12h4l-4 5h4" sw={1.7} />
  </Icon>
);
const Hand = (p) => (
  <Icon {...p}>
    <path d="M8.5 11V5.2a1.6 1.6 0 0 1 3.2 0V10m0 0V4a1.6 1.6 0 0 1 3.2 0v6m0-4.4a1.6 1.6 0 0 1 3.2 0V14c0 3.6-2.4 6.5-6 6.5-2.4 0-3.8-1-5-2.7l-2.3-3.4a1.6 1.6 0 0 1 2.5-2l1.2 1.4V8.2a1.6 1.6 0 0 1 3.2 0V11" />
  </Icon>
);
const Wave = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    <path d="M8 8.5a5 5 0 0 0 0 7M16 8.5a5 5 0 0 1 0 7M5 5.5a9 9 0 0 0 0 13M19 5.5a9 9 0 0 1 0 13" />
  </Icon>
);
const Info = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" /><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
  </Icon>
);
const Plus = (p) => <Icon {...p} d="M12 5.2v13.6M5.2 12h13.6" sw={2} />;
const People = (p) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.1" />
    <path d="M3.6 19.4a5.4 5.4 0 0 1 10.8 0" />
    <path d="M15.8 5.2a3.1 3.1 0 0 1 0 5.9M17.4 19.4a5.4 5.4 0 0 0-2.9-4.8" />
  </Icon>
);

Object.assign(window, {
  AegisIcons: {
    Shield, Phone, Message, Mail, Globe, Chat, Grid, Lock, Eye, Bell,
    Moon, Check, ChevR, ChevL, X, Trash, Sleep, Hand, Wave, Info, Plus, People,
  },
});
