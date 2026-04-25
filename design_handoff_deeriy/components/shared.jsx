// === Icons & shared components ===
const Icon = ({ name, size = 20, stroke = 1.6 }) => {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor",
    strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round",
  };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" /></>,
    heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
    close: <><path d="M6 6l12 12M18 6L6 18" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 5 5L20 7" />,
    star: <path d="m12 3 2.6 5.6 6 .6-4.5 4.2 1.3 6L12 16.5 6.6 19.4l1.3-6L3.4 9.2l6-.6L12 3z" />,
    truck: <><path d="M3 7h11v10H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
    leaf: <><path d="M20 4c0 9-7 16-16 16 0-9 7-16 16-16z" /><path d="M4 20 20 4" /></>,
    scissors: <><circle cx="6" cy="7" r="2.5" /><circle cx="6" cy="17" r="2.5" /><path d="m8 8 12 8M8 16l12-8" /></>,
    chevron: <path d="m9 6 6 6-6 6" />,
    chevronDown: <path d="m6 9 6 6 6-6" />,
    grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="3.5" cy="6" r="0.8" fill="currentColor" /><circle cx="3.5" cy="12" r="0.8" fill="currentColor" /><circle cx="3.5" cy="18" r="0.8" fill="currentColor" /></>,
    zoom: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></>,
  };
  return <svg {...props}>{paths[name]}</svg>;
};

// Wordmark with subtle antler tick
const Wordmark = ({ variant = "default" }) => {
  if (variant === "stamp") {
    return (
      <div className="brand">
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic" }}>
          DeerIY
        </span>
        <span className="mono" style={{ color: "var(--ink-3)", fontSize: 10 }}>· est. 2024</span>
      </div>
    );
  }
  return (
    <div className="brand">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{ color: "var(--moss)" }}>
        <path d="M12 16v4" />
        <path d="M9 8c-1.5-1-3-2.5-3-5" />
        <path d="M15 8c1.5-1 3-2.5 3-5" />
        <path d="M7 5c0-1 .5-2 1-2" />
        <path d="M17 5c0-1-.5-2-1-2" />
        <ellipse cx="12" cy="12" rx="4" ry="4.5" />
      </svg>
      <span>DeerIY</span>
    </div>
  );
};

const Placeholder = ({ label, aspectRatio, style, ...rest }) => (
  <div className="ph" style={{ aspectRatio, ...style }} {...rest}>
    {label && <span className="ph-label">{label}</span>}
  </div>
);

const Stitch = ({ style }) => <hr className="stitch" style={style} />;

// Toast
const Toast = ({ msg, show }) => (
  <div className={`toast ${show ? "show" : ""}`}>
    <span className="check"><Icon name="check" size={16} /></span>
    {msg}
  </div>
);

Object.assign(window, { Icon, Wordmark, Placeholder, Stitch, Toast });
