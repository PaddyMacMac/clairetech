const SvgIcon = ({ size = "1em", children, ...svgProps }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...svgProps}
  >
    {children}
  </svg>
);

const IconTileBackground = () => (
  <rect
    x="1"
    y="1"
    width="22"
    height="22"
    rx="6"
    fill="currentColor"
    opacity=".10"
    stroke="none"
  />
);

export const CloseIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </SvgIcon>
);

export const InfoIcon = (props) => (
  <SvgIcon strokeWidth="1.8" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6 M12 7h.01" />
  </SvgIcon>
);

export const SparklesIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    <path d="M20 3v4 M22 5h-4 M4 17v2 M5 18H3" />
  </SvgIcon>
);

export const ShieldCheckIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </SvgIcon>
);

export const ServerIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M3 3h18v7H3z M3 14h18v7H3z M6 6h.01 M6 17h.01 M11 6h7 M11 17h7" />
  </SvgIcon>
);

export const SendIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
    <path d="m21.854 2.147-10.94 10.939" />
  </SvgIcon>
);

export const RocketIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0 M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </SvgIcon>
);

export const MonitorIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" x2="16" y1="21" y2="21" />
    <line x1="12" x2="12" y1="17" y2="21" />
  </SvgIcon>
);

export const MessageIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </SvgIcon>
);

export const MenuIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </SvgIcon>
);

export const MapPinIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </SvgIcon>
);

export const MailIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M3 5h18v14H3z M3 6l9 7 9-7" />
  </SvgIcon>
);

export const HomeIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8 M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </SvgIcon>
);

export const CodeWindowIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M3 5h18v14H3z M3 9h18 M6 7h.01 M9 7h.01 M8 13l-2 2 2 2 M16 13l2 2-2 2" />
  </SvgIcon>
);

export const FolderCodeIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <path d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z m6 4-3 3 3 3 m6-6 3 3-3 3" />
  </SvgIcon>
);

export const DatabaseIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M4 6c0-4 16-4 16 0s-16 4-16 0 M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0" />
  </SvgIcon>
);

export const CodeIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M3 4h18v16H3z M3 8h18 M9 12l-3 3 3 3 M15 12l3 3-3 3 M13 11l-2 8" />
  </SvgIcon>
);

export const CloudUploadIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <IconTileBackground />
    <path d="M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.5 3.5 0 0 1-1 7 M12 20v-8 M9 15l3-3 3 3" />
  </SvgIcon>
);

export const CheckIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M20 6 9 17l-5-5" />
  </SvgIcon>
);

export const SettingsIcon = (props) => (
  <SvgIcon strokeWidth="1.7" {...props}>
    <path d="M9.53 4.39L10.26 2.15L13.74 2.15L14.47 4.39L15.63 4.87L17.74 3.81L20.19 6.26L19.13 8.37L19.61 9.53L21.85 10.26L21.85 13.74L19.61 14.47L19.13 15.63L20.19 17.74L17.74 20.19L15.63 19.13L14.47 19.61L13.74 21.85L10.26 21.85L9.53 19.61L8.37 19.13L6.26 20.19L3.81 17.74L4.87 15.63L4.39 14.47L2.15 13.74L2.15 10.26L4.39 9.53L4.87 8.37L3.81 6.26L6.26 3.81L8.37 4.87Z" />
    <circle cx="12" cy="12" r="3" />
  </SvgIcon>
);

export const ArrowRightIcon = (props) => (
  <SvgIcon strokeWidth="2" {...props}>
    <path d="M5 12h14 M12 5l7 7-7 7" />
  </SvgIcon>
);

export const CircleHelpIcon = (props) => (
  <SvgIcon strokeWidth="1.8" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4 M12 17h.01" />
  </SvgIcon>
);
