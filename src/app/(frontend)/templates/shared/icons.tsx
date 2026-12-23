import React from 'react'
import LucideFallback from './LucideFallback'

const soft = { opacity: 0.35 } as const
const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const SHEET = 'M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z'
const SHIELD = 'M12 2 4 5v6.5c0 5 3.4 8.9 8 10.5 4.6-1.6 8-5.5 8-10.5V5l-8-3Z'
const LOCK_BODY =
  'M6.5 10h11a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-7A2.5 2.5 0 0 1 6.5 10Zm5.5 3.5a1.75 1.75 0 0 0-1 3.2V19h2v-2.3a1.75 1.75 0 0 0-1-3.2Z'

const people = (
  <>
    <circle cx="17" cy="8.5" r="3.2" style={soft} />
    <path d="M18 20.5h4.8a6 6 0 0 0-6.9-6.9 9 9 0 0 1 2.1 6.9Z" style={soft} />
    <circle cx="9" cy="8" r="4" />
    <path d="M1.5 20.5a7.5 7.5 0 0 1 15 0Z" />
  </>
)

const glyphs: Record<string, React.ReactNode> = {
  // ── Education & platform ──
  GraduationCap: (
    <>
      <path d="M5.5 12.2v4.3c0 1.7 3 3.5 6.5 3.5s6.5-1.8 6.5-3.5v-4.3L12 15.7l-6.5-3.5Z" style={soft} />
      <path d="M12 3 1.5 8.5 12 14l10.5-5.5L12 3Z" />
      <path d="M21 9.5h1.5V16H21z" />
    </>
  ),
  School: (
    <>
      <path d="M1.5 11H4v10H1.5zM20 11h2.5v10H20z" style={soft} />
      <path
        fillRule="evenodd"
        d="M12 2 5 6.8V21h5v-5h4v5h5V6.8L12 2Zm0 6.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"
      />
    </>
  ),
  BookOpen: (
    <>
      <path d="M11.2 5.4C8.6 3.8 5.4 3.4 2 4v14.6c3.4-.6 6.6-.2 9.2 1.4V5.4Z" style={soft} />
      <path d="M12.8 5.4c2.6-1.6 5.8-2 9.2-1.4v14.6c-3.4-.6-6.6-.2-9.2 1.4V5.4Z" />
    </>
  ),
  Shield: (
    <>
      <path d={SHIELD} style={soft} />
      <path d="M12 2v20c4.6-1.6 8-5.5 8-10.5V5l-8-3Z" />
    </>
  ),
  ShieldCheck: (
    <>
      <path d={SHIELD} style={soft} />
      <path d="m8.2 11.9 2.7 2.7 5-5.2" {...line} />
    </>
  ),
  LayoutDashboard: (
    <>
      <path d="M13 3h8v6h-8zM3 15h8v6H3z" style={soft} />
      <path d="M3 3h8v10H3zM13 11h8v10h-8z" />
    </>
  ),
  LayoutPanelLeft: (
    <>
      <path d="M12 3h9v8h-9zM12 13h9v8h-9z" style={soft} />
      <path d="M3 3h7v18H3z" />
    </>
  ),
  ClipboardPen: (
    <>
      <rect x="4" y="4" width="16" height="18" rx="2" style={soft} />
      <rect x="8" y="2" width="8" height="5" rx="1.5" />
      <path d="m8 18.4.7-3.2 5.8-5.8 2.5 2.5-5.8 5.8-3.2.7Z" />
    </>
  ),
  LockKeyhole: (
    <>
      <path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" {...line} style={soft} />
      <path fillRule="evenodd" d={LOCK_BODY} />
    </>
  ),
  LockKeyholeOpen: (
    <>
      <path d="M7.5 10V7a4.5 4.5 0 0 1 8.8-1.3" {...line} style={soft} />
      <path fillRule="evenodd" d={LOCK_BODY} />
    </>
  ),
  User: (
    <>
      <path d="M3.5 21.5a8.5 8.5 0 0 1 17 0Z" style={soft} />
      <circle cx="12" cy="7.2" r="4.7" />
    </>
  ),
  Users: people,
  UsersRound: people,
  House: (
    <>
      <path d="M4.5 12.8V21H10v-6h4v6h5.5v-8.2L12 6.7l-7.5 6.1Z" style={soft} />
      <path d="M12 2.5 1.5 11.2l1.3 1.6L12 5.2l9.2 7.6 1.3-1.6L12 2.5Z" />
    </>
  ),
  FileUser: (
    <>
      <path d={SHEET} style={soft} />
      <path d="M14 2v5h5l-5-5Z" />
      <circle cx="11.5" cy="12" r="2.3" />
      <path d="M7 19a4.5 4.5 0 0 1 9 0Z" />
    </>
  ),
  FileText: (
    <>
      <path d={SHEET} style={soft} />
      <path d="M14 2v5h5l-5-5ZM7 11h9v1.8H7zM7 15h9v1.8H7zM7 7h4v1.8H7z" />
    </>
  ),
  Database: (
    <>
      <path d="M4 8.2c1.7 1.3 4.7 2 8 2s6.3-.7 8-2V12c0 1.7-3.6 3-8 3s-8-1.3-8-3V8.2Z" style={soft} />
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 14.7c1.7 1.3 4.7 2 8 2s6.3-.7 8-2v3.8c0 1.7-3.6 3-8 3s-8-1.3-8-3v-3.8Z" />
    </>
  ),
  DatabaseZap: (
    <>
      <path
        d="M3 8.2c1.7 1.3 4.2 2 7.2 2 2.8 0 5.2-.6 6.8-1.7L11.4 16c-4.7.1-8.4-1.2-8.4-3V8.2Zm0 7.5c1.5 1.1 3.9 1.9 6.8 2h4.4l-.8 3.7c-1 .1-2 .1-3.2.1-4 0-7.2-1.3-7.2-3v-2.8Z"
        style={soft}
      />
      <ellipse cx="10.2" cy="5.5" rx="7.2" ry="3" />
      <path d="m18.8 8.8-5.6 7.4h3.6l-1.3 6 6.2-8H18l.8-5.4Z" />
    </>
  ),
  ChartColumn: (
    <>
      <path d="M3 12h4.5v9H3zM16.5 3H21v18h-4.5z" style={soft} />
      <path d="M9.75 7h4.5v14h-4.5z" />
    </>
  ),
  Rocket: (
    <>
      <path d="M7.4 8.6 3 10.4 2 14l4.7-1.1.7-4.3Zm8 8-4.3.7L10 22l3.6-1 1.8-4.4Z" style={soft} />
      <path
        fillRule="evenodd"
        d="M21.5 2.5c-6.4-.3-10.7 2.4-13.2 7.3l5.9 5.9c4.9-2.5 7.6-6.8 7.3-13.2Zm-6 3.9a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z"
      />
      <path d="M6.6 14.8c-2 .5-3.2 2.7-3.6 6.2 3.5-.4 5.7-1.6 6.2-3.6l-2.6-2.6Z" />
    </>
  ),
  Bot: (
    <>
      <rect x="3" y="8" width="18" height="13" rx="3" style={soft} />
      <path d="M11 4h2v4h-2zM0.8 12h1.5v5H.8zM21.7 12h1.5v5h-1.5zM9 17h6v1.4H9z" />
      <circle cx="12" cy="3.2" r="1.7" />
      <circle cx="8.4" cy="13" r="1.7" />
      <circle cx="15.6" cy="13" r="1.7" />
    </>
  ),
  Heart: (
    <>
      <path d="M12 21S2.5 15 2.5 8.6A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 9.5 2.6C21.5 15 12 21 12 21Z" style={soft} />
      <path d="M12 21V6a5.1 5.1 0 0 1 9.5 2.6C21.5 15 12 21 12 21Z" />
    </>
  ),
  Zap: <path d="M13.5 1.5 4 13.5h6.5l-1 9L20 9.8h-6.7l.2-8.3Z" />,
  Smartphone: (
    <>
      <rect x="6" y="1.5" width="12" height="21" rx="2.5" style={soft} />
      <path d="M8 4.5h8v12H8z" />
      <circle cx="12" cy="19.5" r="1.2" />
    </>
  ),
  Headphones: (
    <>
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" {...line} style={soft} />
      <rect x="2.5" y="13" width="5" height="8" rx="2" />
      <rect x="16.5" y="13" width="5" height="8" rx="2" />
    </>
  ),
  // ── Contact ──
  MapPin: (
    <>
      <path d="M12 2a8 8 0 0 0-8 8c0 5.6 8 12 8 12s8-6.4 8-12a8 8 0 0 0-8-8Z" style={soft} />
      <circle cx="12" cy="10" r="3.4" />
    </>
  ),
  Phone: (
    <>
      <path d="M14.5 2.5a7 7 0 0 1 7 7M14.5 6.5a3 3 0 0 1 3 3" {...line} strokeWidth={2} style={soft} />
      <path d="M6.6 2.5 9.7 7a1.5 1.5 0 0 1-.3 2l-1.6 1.3a13 13 0 0 0 5.9 5.9l1.3-1.6a1.5 1.5 0 0 1 2-.3l4.5 3.1c.6.5.8 1.3.4 2a4.6 4.6 0 0 1-4.1 2.6C9.4 22 2 14.6 2 6.2a4.6 4.6 0 0 1 2.6-4.1c.7-.4 1.5-.2 2 .4Z" />
    </>
  ),
  Mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2" style={soft} />
      <path d="M2.4 5.4 12 13l9.6-7.6a2 2 0 0 0-1.6-.9H4a2 2 0 0 0-1.6.9Z" />
    </>
  ),
  // ── Interface ──
  ArrowRight: <path d="M4 12h16m-6.5-6.5L20 12l-6.5 6.5" {...line} />,
  ArrowLeft: <path d="M20 12H4m6.5-6.5L4 12l6.5 6.5" {...line} />,
  ArrowUp: <path d="M12 20V4M5.5 10.5 12 4l6.5 6.5" {...line} />,
  ArrowDown: <path d="M12 4v16m-6.5-6.5L12 20l6.5-6.5" {...line} />,
  ArrowUpRight: <path d="M6.5 17.5 17.5 6.5M8 6.5h9.5V16" {...line} />,
  ExternalLink: (
    <>
      <path d="M13.5 3.5h7v7M20.5 3.5 11 13" {...line} />
      <path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V7.5A1.5 1.5 0 0 1 5.5 6h5" {...line} />
    </>
  ),
  LogIn: (
    <>
      <path d="M14 3h4.5A1.5 1.5 0 0 1 20 4.5v15a1.5 1.5 0 0 1-1.5 1.5H14" {...line} />
      <path d="M3.5 12H14m-4-4 4 4-4 4" {...line} />
    </>
  ),
  RefreshCw: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.5M4 13a8 8 0 0 0 14.3 4.5" {...line} />
      <path d="M5 2.5v4.5h4.5M19 21.5V17h-4.5" {...line} />
    </>
  ),
  RotateCcw: (
    <>
      <path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5" {...line} />
      <path d="M4 3.5v5h5" {...line} />
    </>
  ),
  FolderOpen: (
    <>
      <path d="M2 6a2 2 0 0 1 2-2h5l2 2.5h7a2 2 0 0 1 2 2V10H2V6Z" style={soft} />
      <path d="M2 10h20l-2.2 9.1a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2V10Z" />
    </>
  ),
  SearchX: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" {...line} />
      <path d="m15.5 15.5 5 5M8.3 8.3l4.4 4.4m0-4.4-4.4 4.4" {...line} />
    </>
  ),
  ChevronDown: <path d="m6 9 6 6 6-6" {...line} />,
  ChevronLeft: <path d="m15 5-7 7 7 7" {...line} />,
  ChevronRight: <path d="m9 5 7 7-7 7" {...line} />,
  Check: <path d="m4.5 12.5 5 5 10-11" {...line} strokeWidth={3.2} />,
  Menu: <path d="M3.5 7h17M3.5 12h17M9.5 17h11" {...line} />,
  X: <path d="m5.5 5.5 13 13m0-13-13 13" {...line} />,
  Search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" {...line} />
      <path d="m15.5 15.5 5 5" {...line} />
    </>
  ),
  CirclePlay: (
    <>
      <circle cx="12" cy="12" r="10" style={soft} />
      <path d="M9.8 7.6v8.8l7-4.4-7-4.4Z" />
    </>
  ),
  Calendar: (
    <>
      <path d="M3 10h18v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10Z" style={soft} />
      <path d="M6 2h2.4v2h7.2V2H18v2h1a2 2 0 0 1 2 2v2.5H3V6a2 2 0 0 1 2-2h1V2Z" />
    </>
  ),
  Eye: (
    <>
      <path d="M12 4.5C6.5 4.5 2.6 8.6 1 12c1.6 3.4 5.5 7.5 11 7.5s9.4-4.1 11-7.5c-1.6-3.4-5.5-7.5-11-7.5Z" style={soft} />
      <circle cx="12" cy="12" r="3.8" />
    </>
  ),
  Download: (
    <>
      <path d="M3 15.5h3V19h12v-3.5h3V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4.5Z" style={soft} />
      <path d="M10.5 2h3v8H18l-6 6.8L6 10h4.5V2Z" />
    </>
  ),
  ZoomIn: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" {...line} />
      <path d="m15.5 15.5 5 5M10.5 8v5M8 10.5h5" {...line} />
    </>
  ),
  Send: (
    <>
      <path d="M22 2 9.5 14.5V22l3.8-5L22 2Z" style={soft} />
      <path d="M22 2 1.5 10.3l8 4.2L22 2Zm0 0-8.7 15 5.2 2.7L22 2Z" />
    </>
  ),
  // ── Social ──
  facebook: (
    <path d="M14 8.5V6.7c0-.9.2-1.3 1.4-1.3H17V2h-2.7C11 2 10 3.6 10 6.3v2.2H7.5V12H10v10h4V12h2.7l.4-3.5H14Z" />
  ),
  twitter: (
    <path
      fillRule="evenodd"
      d="M3 3h5.7l4.4 6L18.2 3h2.3l-6.4 7.5L21.5 21h-5.7l-4.8-6.6L5.4 21H3l7-8.1L3 3Zm3.5 1.8 10.3 14.4h1.3L7.8 4.8H6.5Z"
    />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...line} strokeWidth={2.2} />
      <circle cx="12" cy="12" r="3.9" {...line} strokeWidth={2.2} />
      <circle cx="16.9" cy="7.1" r="1.3" />
    </>
  ),
  youtube: (
    <path
      fillRule="evenodd"
      d="M4.5 5h15A2.5 2.5 0 0 1 22 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5v-9A2.5 2.5 0 0 1 4.5 5Zm5.3 3.5v7l6-3.5-6-3.5Z"
    />
  ),
  linkedin: (
    <path d="M3.5 9h3.8v12H3.5V9Zm1.9-6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM9.7 9h3.6v1.7c.6-1 1.9-2 3.7-2 3.5 0 4.5 2.2 4.5 5.4V21h-3.8v-6.2c0-1.6-.3-2.9-2-2.9s-2.2 1.3-2.2 2.9V21H9.7V9Z" />
  ),
}

interface IconProps {
  name?: string | null
  size?: number | string
  className?: string
  color?: string | null
}

export default function Icon({ name, size = 24, className, color }: IconProps) {
  if (!name) return null
  const glyph = glyphs[name]

  // An editor may pick any icon in the admin; ones not drawn here load on demand.
  if (!glyph) {
    return (
      <LucideFallback
        name={name}
        size={typeof size === 'number' ? size : 24}
        className={className}
        color={color || undefined}
      />
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      style={{ flexShrink: 0, ...(color ? { color } : null) }}
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  )
}
