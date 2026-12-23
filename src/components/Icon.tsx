import { useState, type ReactNode } from "react";

type IconName =
  | "grid"
  | "cursor"
  | "input"
  | "tabs"
  | "card"
  | "color"
  | "type"
  | "bell"
  | "search"
  | "plus"
  | "arrow"
  | "check"
  | "chevron"
  | "info"
  | "file"
  | "close"
  | "download"
  | "settings"
  | "sun"
  | "moon";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const icons: Record<IconName, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    cursor: (
      <>
        <path d="m5 3 14 9-7 2-3 7z" />
        <path d="m13 14 5 5" />
      </>
    ),
    input: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M7 10v4M10 10v4" />
      </>
    ),
    tabs: (
      <>
        <path d="M4 7h16M4 17h16" />
        <path d="M8 7v10M16 7v10" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
      </>
    ),
    color: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0 0-3H12a2 2 0 0 1 0-4h4a5 5 0 0 0 5-5c0-3.3-4-6-9-6Z" />
        <circle cx="7.5" cy="10" r=".5" />
        <circle cx="10" cy="6.5" r=".5" />
        <circle cx="15" cy="7" r=".5" />
      </>
    ),
    type: (
      <>
        <path d="M4 6V3h16v3M9 21h6M12 3v18" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M14 21h-4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </>
    ),
    file: (
      <>
        <path d="M6 2.5h8l4 4V21H6z" />
        <path d="M14 2.5V7h4M9 12h6M9 16h6" />
      </>
    ),
    close: <path d="M18 6 6 18M6 6l12 12" />,
    download: (
      <>
        <path d="M12 3v12M7 10l5 5 5-5" />
        <path d="M4 21h16" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 15 6l-.3-2.5h-4L10.4 6A8 8 0 0 0 9 7L6.5 6 4.6 9.5l2 1.5a7 7 0 0 0 0 2l-2 1.5L6.5 18l2.4-1a8 8 0 0 0 1.5 1l.3 2.5h4L15 18a8 8 0 0 0 1.5-1l2.4 1 2-3.5-2-1.5a7 7 0 0 0 .1-1Z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export { Icon };

