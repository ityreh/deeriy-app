// === Custom builder data ===
// Each pattern has 1+ fabric zones. Patterns scale price by base + per-fabric-area + size factor.
const FABRICS = [
  { id: "linen-bone",   name_en: "Bone linen",         name_de: "Bone-Leinen",        hex: "#ECE4D4", swatch: "diagonal", price: 0,  blurb_en: "GOTS organic, light, breathable", blurb_de: "GOTS Bio, leicht, atmungsaktiv" },
  { id: "linen-sage",   name_en: "Sage linen",         name_de: "Salbei-Leinen",      hex: "#A3B598", swatch: "diagonal", price: 0,  blurb_en: "GOTS organic, soft moss tone",   blurb_de: "GOTS Bio, weicher Mosston" },
  { id: "linen-clay",   name_en: "Clay linen",         name_de: "Ton-Leinen",         hex: "#C89A82", swatch: "diagonal", price: 0,  blurb_en: "GOTS organic, sun-warmed",       blurb_de: "GOTS Bio, sonnig-warm" },
  { id: "linen-ink",    name_en: "Ink linen",          name_de: "Tinten-Leinen",      hex: "#2B2A26", swatch: "diagonal", price: 8,  blurb_en: "Heavier weight, deep dye",       blurb_de: "Schweres Gewicht, tiefe Färbung" },
  { id: "cotton-oat",   name_en: "Oat cotton voile",   name_de: "Hafer-Voile",        hex: "#D8CDB6", swatch: "dot",      price: -10, blurb_en: "Reclaimed, soft against skin",  blurb_de: "Recycelt, hautweich" },
  { id: "cotton-stripe",name_en: "Reclaimed stripe",   name_de: "Streifen, recycelt", hex: "#C5BBA4", swatch: "stripe",   price: 4,  blurb_en: "One-of-a-kind, limited",         blurb_de: "Einzelstück, begrenzt" },
  { id: "wool-moss",    name_en: "Moss wool",          name_de: "Moos-Wolle",         hex: "#7C8A64", swatch: "weave",    price: 22, blurb_en: "Local shepherd, 40 km away",    blurb_de: "Schäfer, 40 km entfernt" },
  { id: "wool-oat",     name_en: "Oat wool",           name_de: "Hafer-Wolle",        hex: "#B7AC8E", swatch: "weave",    price: 22, blurb_en: "Local shepherd, undyed",        blurb_de: "Schäfer, ungefärbt" },
];

// SVG illustrations for each pattern (simple flat-line drawings, color-able zones)
// Returns: { sizes, basePrice, zones:[{id,name_en,name_de}], render(zoneColors) -> svg }
const PATTERNS = [
  {
    id: "romper",
    name_en: "Linen romper",
    name_de: "Leinen-Strampler",
    blurb_en: "First-year staple. Shoulder buttons, adjustable cuffs.",
    blurb_de: "Klassiker fürs erste Jahr. Schulterknöpfe, verstellbare Bündchen.",
    basePrice: 78,
    sizes: ["0–3m", "3–6m", "6–12m", "12–18m"],
    zones: [
      { id: "body", name_en: "Body", name_de: "Korpus" },
      { id: "trim", name_en: "Cuffs & trim", name_de: "Bündchen & Saum" },
    ],
    illu: (c) => `
      <g stroke="#2B2A26" stroke-width="1.5" fill="none">
        <path d="M70 60 L80 50 L100 50 L100 70 L120 70 L120 50 L140 50 L150 60 L150 90 L130 95 L130 180 L90 180 L90 95 L70 90 Z" fill="${c.body}"/>
        <path d="M90 95 L70 90" /><path d="M130 95 L150 90" />
        <rect x="88" y="175" width="44" height="10" fill="${c.trim}" stroke="#2B2A26" stroke-width="1.5"/>
        <rect x="68" y="85" width="22" height="8"  fill="${c.trim}" stroke="#2B2A26" stroke-width="1.5"/>
        <rect x="130" y="85" width="22" height="8" fill="${c.trim}" stroke="#2B2A26" stroke-width="1.5"/>
        <circle cx="100" cy="60" r="2" fill="#2B2A26"/><circle cx="120" cy="60" r="2" fill="#2B2A26"/>
      </g>`,
  },
  {
    id: "pinafore",
    name_en: "Wool pinafore",
    name_de: "Woll-Trägerkleid",
    blurb_en: "Two patch pockets, contrast bib lining.",
    blurb_de: "Zwei aufgesetzte Taschen, Latz mit Konstrast-Futter.",
    basePrice: 168,
    sizes: ["3y", "4y", "5y", "6y", "7y"],
    zones: [
      { id: "body",    name_en: "Skirt & straps", name_de: "Rock & Träger" },
      { id: "bib",     name_en: "Bib lining",     name_de: "Latz-Futter" },
      { id: "pockets", name_en: "Pockets",        name_de: "Taschen" },
    ],
    illu: (c) => `
      <g stroke="#2B2A26" stroke-width="1.5" fill="none">
        <path d="M90 50 L90 70 L80 80 L60 200 L160 200 L140 80 L130 70 L130 50" fill="${c.body}"/>
        <path d="M90 50 L100 35 L120 35 L130 50" fill="${c.body}"/>
        <rect x="98" y="60" width="24" height="28" fill="${c.bib}"/>
        <rect x="80" y="130" width="24" height="28" fill="${c.pockets}"/>
        <rect x="116" y="130" width="24" height="28" fill="${c.pockets}"/>
        <circle cx="103" cy="48" r="2" fill="#2B2A26"/><circle cx="117" cy="48" r="2" fill="#2B2A26"/>
      </g>`,
  },
  {
    id: "overalls",
    name_en: "Field overalls",
    name_de: "Latzhose",
    blurb_en: "Wood buttons, knee reinforcement, deep pocket.",
    blurb_de: "Holzknöpfe, Knieverstärkung, tiefe Tasche.",
    basePrice: 156,
    sizes: ["2y", "3y", "4y", "5y", "6y"],
    zones: [
      { id: "body",  name_en: "Main fabric",  name_de: "Hauptstoff" },
      { id: "knees", name_en: "Knee patches", name_de: "Knieflicken" },
      { id: "bib",   name_en: "Front bib",    name_de: "Vorderlatz" },
    ],
    illu: (c) => `
      <g stroke="#2B2A26" stroke-width="1.5" fill="none">
        <path d="M75 60 L75 90 L65 200 L100 200 L105 130 L110 200 L145 200 L135 90 L135 60 Z" fill="${c.body}"/>
        <path d="M85 50 L100 35 L110 35 L125 50 L135 60 L75 60 Z" fill="${c.body}"/>
        <rect x="92" y="55" width="26" height="32" fill="${c.bib}"/>
        <rect x="70" y="140" width="26" height="22" rx="4" fill="${c.knees}"/>
        <rect x="114" y="140" width="26" height="22" rx="4" fill="${c.knees}"/>
        <circle cx="92" cy="58" r="2.5" fill="#2B2A26"/><circle cx="118" cy="58" r="2.5" fill="#2B2A26"/>
      </g>`,
  },
  {
    id: "tunic",
    name_en: "Everyday tunic",
    name_de: "Alltagstunika",
    blurb_en: "Adult sizes. Drop shoulder, side slits.",
    blurb_de: "Erwachsenengrößen. Tief sitzende Schulter, Seitenschlitze.",
    basePrice: 124,
    sizes: ["XS", "S", "M", "L", "XL"],
    zones: [
      { id: "body", name_en: "Body", name_de: "Korpus" },
    ],
    illu: (c) => `
      <g stroke="#2B2A26" stroke-width="1.5" fill="none">
        <path d="M60 55 L100 40 L120 40 L160 55 L155 80 L140 75 L140 200 L80 200 L80 75 L65 80 Z" fill="${c.body}"/>
        <path d="M100 40 Q110 50 120 40" />
      </g>`,
  },
  {
    id: "gown",
    name_en: "Christening gown",
    name_de: "Taufkleid",
    blurb_en: "Long, lined, with pintuck bodice.",
    blurb_de: "Lang, gefüttert, mit Biesen-Mieder.",
    basePrice: 220,
    sizes: ["0–3m", "3–6m", "6–12m"],
    zones: [
      { id: "skirt",  name_en: "Skirt",           name_de: "Rock" },
      { id: "bodice", name_en: "Bodice",          name_de: "Mieder" },
      { id: "trim",   name_en: "Trim & ribbons",  name_de: "Saum & Bänder" },
      { id: "lining", name_en: "Lining",          name_de: "Futter" },
    ],
    illu: (c) => `
      <g stroke="#2B2A26" stroke-width="1.5" fill="none">
        <path d="M40 220 L70 80 L130 80 L160 220 Z" fill="${c.skirt}"/>
        <path d="M70 80 L80 50 L120 50 L130 80 Z" fill="${c.bodice}"/>
        <path d="M80 65 L120 65" stroke="${c.trim || '#2B2A26'}" stroke-width="2" />
        <path d="M85 72 L115 72" stroke="${c.trim || '#2B2A26'}" stroke-width="2" />
        <rect x="40" y="215" width="120" height="6" fill="${c.trim}"/>
        <rect x="60" y="83" width="80" height="3" fill="${c.lining}" opacity="0.6"/>
      </g>`,
  },
];

window.DEERIY_BUILDER = { FABRICS, PATTERNS };
