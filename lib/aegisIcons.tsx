import React from "react";

interface IconProps {
  style?: React.CSSProperties;
  className?: string;
}

interface IconHelperProps extends IconProps {
  d?: string;
  sw?: number;
  children?: React.ReactNode;
}

const Icon = ({ d, sw = 1.8, children, style, className }: IconHelperProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    style={style}
    className={className}
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

export const Shield = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" style={p.style} className={p.className}>
    <path
      d="M12 2.6 19.2 5.2v6c0 4.6-3 8.1-7.2 9.9-4.2-1.8-7.2-5.3-7.2-9.9v-6L12 2.6Z"
      fill="currentColor"
      stroke="none"
    />
    <path
      d="M8.7 12.2l2.3 2.3 4.4-4.6"
      stroke="#fff"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const Phone = (p: IconProps) => (
  <Icon
    {...p}
    d="M6.5 3.5h3l1.4 4-2 1.4a12 12 0 0 0 6 6l1.4-2 4 1.4v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.5 5.6 2 2 0 0 1 6.5 3.5Z"
  />
);

export const Message = (p: IconProps) => (
  <Icon
    {...p}
    d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5V17H4A1.5 1.5 0 0 1 2.5 15.5V7A1.5 1.5 0 0 1 4 5.5Z"
  />
);

export const Mail = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.2" />
    <path d="M4 7l8 5.5L20 7" />
  </Icon>
);

export const Globe = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.4 2.6 15.6 0 18M12 3c-2.6 2.4-2.6 15.6 0 18" />
  </Icon>
);

export const Chat = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 11.5a7.5 8 0 0 1-10.8 7.2L4 20.5l1.9-5A8 8 0 0 1 21 11.5Z" />
  </Icon>
);

export const Grid = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </Icon>
);

export const Lock = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.6" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <circle cx="12" cy="15.2" r="1.1" fill="currentColor" stroke="none" />
  </Icon>
);

export const Eye = (p: IconProps) => (
  <Icon {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.6" />
  </Icon>
);

export const Bell = (p: IconProps) => (
  <Icon
    {...p}
    d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2.5H4.4L6 16.5ZM9.5 19.5a2.6 2.6 0 0 0 5 0"
  />
);

export const Check = (p: IconProps) => <Icon {...p} d="M4.5 12.5l5 5 10-11" sw={2.2} />;

export const ChevR = (p: IconProps) => <Icon {...p} d="M9 5l7 7-7 7" sw={2} />;

export const X = (p: IconProps) => (
  <Icon {...p} d="M5.5 5.5l13 13M18.5 5.5l-13 13" sw={2} />
);

export const Trash = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4.5 6.5h15M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5M6.5 6.5l1 13a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-13" />
  </Icon>
);

export const Info = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

export const Plus = (p: IconProps) => <Icon {...p} d="M12 5.2v13.6M5.2 12h13.6" sw={2} />;

export const People = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.1" />
    <path d="M3.6 19.4a5.4 5.4 0 0 1 10.8 0" />
    <path d="M15.8 5.2a3.1 3.1 0 0 1 0 5.9M17.4 19.4a5.4 5.4 0 0 0-2.9-4.8" />
  </Icon>
);
