const { useState } = React;

function Pill({ children, variant = "default", style }) {
  const bg = {
    default: "#eee5d6",
    accent: "#f4dcc4",
    yellow: "#f9e6bf",
  }[variant];
  const fg = {
    default: "#6a5a4a",
    accent: "#ad621e",
    yellow: "#8a5e10",
  }[variant];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "4px 12px", borderRadius: 999,
      background: bg, color: fg,
      fontFamily: "Montserrat, sans-serif", fontWeight: 600,
      fontSize: 12, letterSpacing: "0.04em",
      ...style
    }}>{children}</span>
  );
}

function Button({ children, variant = "primary", onClick, size = "md", style, as: As = "button", ...rest }) {
  const base = {
    fontFamily: "Montserrat, sans-serif",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    borderRadius: 6,
    transition: "all 150ms cubic-bezier(0.2,0.7,0.2,1)",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    letterSpacing: "0.01em",
    textDecoration: "none",
  };
  const sizes = {
    sm: { padding: "8px 14px", fontSize: 13 },
    md: { padding: "11px 20px", fontSize: 14 },
    lg: { padding: "14px 24px", fontSize: 15 },
  };
  const variants = {
    primary: { background: "#ca752d", color: "#fff" },
    secondary: { background: "transparent", color: "#ca752d", border: "1.5px solid #ca752d" },
    ghost: { background: "transparent", color: "#3c3936" },
    yellow: { background: "#eaae3c", color: "#3c3936" },
    dark: { background: "#3c3936", color: "#fff" },
  };
  const [hover, setHover] = useState(false);
  const hoverStyle = hover ? {
    primary: { background: "#ad621e" },
    secondary: { background: "#f4dcc4" },
    ghost: { background: "rgba(60,57,54,0.06)" },
    yellow: { background: "#c8902a", color: "#fff" },
    dark: { background: "#2b2825" },
  }[variant] : {};
  return (
    <As
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...base, ...sizes[size], ...variants[variant], ...hoverStyle, ...style }}
      {...rest}
    >{children}</As>
  );
}

// Tiny stroke icon (Lucide-style). 24x24 default.
function Icon({ name, size = 20, color = "currentColor", strokeWidth = 1.75, style }) {
  const paths = {
    arrowRight: <><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
    download: <><path d="M12 3v12"/><path d="M6 11l6 6 6-6"/><path d="M5 21h14"/></>,
    menu: <><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></>,
    close: <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
    facebook: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>,
    twitter: <path d="M22 5.8a8.4 8.4 0 01-2.36.7 4.13 4.13 0 001.8-2.3 8.2 8.2 0 01-2.6 1A4.1 4.1 0 0011.85 9a11.65 11.65 0 01-8.46-4.3 4.1 4.1 0 001.27 5.5A4.07 4.07 0 012.8 9.7v.05a4.1 4.1 0 003.3 4 4.1 4.1 0 01-1.86.07 4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 18.4 11.62 11.62 0 008.29 20c7.55 0 11.67-6.25 11.67-11.67v-.53A8.3 8.3 0 0022 5.8z"/>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill={color} stroke="none"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill={color}/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
         style={style}>
      {paths[name]}
    </svg>
  );
}

window.Pill = Pill;
window.Button = Button;
window.Icon = Icon;
