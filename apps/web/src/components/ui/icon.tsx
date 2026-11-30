import type { IconName } from "@/types/domain";

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export function Icon({ name, className, size = 20, strokeWidth = 1.8 }: IconProps) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 7V6a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h16v10H5a3 3 0 0 1-3-3V7" />
        <path d="M16 14h2" />
      </>
    ),
    activity: (
      <>
        <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />
      </>
    ),
    pinya: (
      <>
        <circle cx="12" cy="5" r="2" />
        <circle cx="6" cy="12" r="2" />
        <circle cx="18" cy="12" r="2" />
        <circle cx="3" cy="20" r="2" />
        <circle cx="9" cy="20" r="2" />
        <circle cx="15" cy="20" r="2" />
        <circle cx="21" cy="20" r="2" />
        <path d="M11 7 7 10M13 7l4 3M5.3 14l-1.6 4M6.7 14l1.6 4M17.3 14l-1.6 4M18.7 14l1.6 4" />
      </>
    ),
    report: (
      <>
        <path d="M5 3v18h14" />
        <path d="M8 16h2v-4H8zM13 16h2V8h-2zM18 16h2V5h-2z" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.41 2.45-.09-.03A1.7 1.7 0 0 0 16 20v.1h-2.8A1.7 1.7 0 0 0 11.8 21h-2.6a1.7 1.7 0 0 0-1.4-.9v-.1a1.7 1.7 0 0 0-2.3-.64l-.09.03-1.41-2.45.06-.06A1.7 1.7 0 0 0 4.4 15H4v-3h.4a1.7 1.7 0 0 0-.34-1.88L4 10.06l1.41-2.45.09.03A1.7 1.7 0 0 0 7.8 7V6.9H10a1.7 1.7 0 0 0 1.4-1.8h1.2A1.7 1.7 0 0 0 14 6.9h2.2v.1a1.7 1.7 0 0 0 2.3.64l.09-.03L20 10.06l-.06.06A1.7 1.7 0 0 0 19.6 12h.4v3h-.6Z" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    "chevron-right": <path d="m9 18 6-6-6-6" />,
    "arrow-up-right": <path d="M7 17 17 7M7 7h10v10" />,
    "arrow-down-right": <path d="m7 7 10 10M17 7v10H7" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    "map-pin": (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16 16 5 5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
    moon: <path d="M20.4 14.2A8 8 0 0 1 9.8 3.6 8.5 8.5 0 1 0 20.4 14.2Z" />,
    users: (
      <>
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2 20a6 6 0 0 1 12 0M14 20a5 5 0 0 1 8 0" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM19 14l.75 2.25L22 17l-2.25.75L19 20l-.75-2.25L16 17l2.25-.75L19 14Z" />
        <path d="m5 15 .75 2.25L8 18l-2.25.75L5 21l-.75-2.25L2 18l2.25-.75L5 15Z" />
      </>
    ),
    file: (
      <>
        <path d="M6 2h8l4 4v16H6z" />
        <path d="M14 2v5h5M9 12h6M9 16h6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    news: (
      <>
        <path d="M4 5h16v15H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 9h6M7 13h10M7 17h8" />
        <path d="M4 5h1v15" />
      </>
    ),
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 20h16" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
    paperclip: <path d="m8 12 6.5-6.5a3 3 0 0 1 4.2 4.2L10 18.4a5 5 0 0 1-7.1-7.1L12 2.2" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-8-8l3-2-2-5Z" />,
    edit: <path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z" />,
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    >
      {paths[name]}
    </svg>
  );
}
