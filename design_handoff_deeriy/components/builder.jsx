// === Custom builder ===
const Builder = ({ lang, setRoute, addToCart }) => {
  const isDE = lang === "de";
  const { FABRICS, PATTERNS } = window.DEERIY_BUILDER;

  const [pattern, setPattern] = React.useState(null);
  const [size, setSize] = React.useState(null);
  const [zoneFabrics, setZoneFabrics] = React.useState({});
  const [activeZone, setActiveZone] = React.useState(null);
  const [notes, setNotes] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const choosePattern = (p) => {
    setPattern(p);
    setSize(p.sizes[0]);
    const initial = {};
    p.zones.forEach((z, i) => { initial[z.id] = FABRICS[i % FABRICS.length].id; });
    setZoneFabrics(initial);
    setActiveZone(p.zones[0].id);
  };

  const fabricById = (id) => FABRICS.find(f => f.id === id);
  const zoneColor = (z) => {
    const f = fabricById(zoneFabrics[z.id]);
    return f ? f.hex : "#E0E0E0";
  };

  const fabricCost = pattern ? pattern.zones.reduce((s, z) => s + (fabricById(zoneFabrics[z.id])?.price || 0), 0) : 0;
  const total = pattern ? pattern.basePrice + fabricCost : 0;

  // Step 0: pattern picker
  if (!pattern) {
    return (
      <div className="page container" style={{ paddingTop: 48 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "end", marginBottom: 40 }}>
          <div style={{ maxWidth: 640 }}>
            <div className="mono" style={{ color: "var(--terracotta)", marginBottom: 12, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 11 }}>
              {isDE ? "Maßanfertigung · Schritt 1 von 4" : "Made-to-measure · step 1 of 4"}
            </div>
            <h1 className="serif" style={{ fontSize: 56, fontWeight: 400, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-0.02em" }}>
              {isDE ? "Wähle ein Schnittmuster." : "Pick a pattern."}
            </h1>
            <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.65 }}>
              {isDE
                ? "Jedes Schnittmuster gibt's in mehreren Größen. Manche haben mehrere Stoff-Bereiche, die du einzeln zusammenstellen kannst."
                : "Every pattern comes in several sizes. Some have multiple fabric zones you can combine to your own taste."}
            </p>
          </div>
          <button className="btn btn-ghost" onClick={() => setRoute({ name: "custom-request" })}>
            {isDE ? "Etwas ganz anderes? Schreib mir." : "Something else entirely? Write me."} <Icon name="arrow" size={14} />
          </button>
        </div>

        <div className="grid-3">
          {PATTERNS.map(p => (
            <div key={p.id}
              onClick={() => choosePattern(p)}
              style={{
                cursor: "pointer", padding: 20, background: "var(--paper)",
                border: "1px solid var(--line-soft)", borderRadius: 16,
                transition: "transform 0.2s, border 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = "var(--ink)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "var(--line-soft)"; }}
            >
              <div style={{ aspectRatio: "1", background: "var(--paper-2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, position: "relative", overflow: "hidden" }}>
                <svg viewBox="0 0 200 220" width="80%">
                  <g dangerouslySetInnerHTML={{
                    __html: p.illu(Object.fromEntries(p.zones.map((z, i) => [z.id, ["#D8CDB6","#A3B598","#C89A82","#ECE4D4"][i % 4]])))
                  }} />
                </svg>
                <span className="tag" style={{ position: "absolute", top: 12, left: 12, background: "var(--paper)" }}>
                  {p.zones.length} {p.zones.length === 1 ? (isDE ? "Stoff-Bereich" : "fabric zone") : (isDE ? "Stoff-Bereiche" : "fabric zones")}
                </span>
              </div>
              <h3 className="serif" style={{ fontSize: 22, fontWeight: 500, margin: "0 0 6px" }}>
                {isDE ? p.name_de : p.name_en}
              </h3>
              <p style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.55, marginBottom: 12 }}>
                {isDE ? p.blurb_de : p.blurb_en}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>
                  {p.sizes.length} {isDE ? "Größen" : "sizes"} · {p.sizes[0]}–{p.sizes[p.sizes.length - 1]}
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>
                  {isDE ? "ab" : "from"} €{p.basePrice}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Submitted (added to basket)
  if (submitted) {
    return (
      <div className="page container" style={{ paddingTop: 80, textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ width: 80, height: 80, borderRadius: 999, background: "var(--moss-soft)", color: "var(--moss)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <Icon name="check" size={36} />
        </div>
        <h2 className="serif" style={{ fontSize: 40, fontWeight: 400, margin: "0 0 12px" }}>
          {isDE ? "In den Warenkorb gelegt." : "Added to your basket."}
        </h2>
        <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.6, marginBottom: 24 }}>
          {isDE
            ? "Sobald du bezahlst, beginne ich mit dem Zuschnitt. Versand in 3–4 Wochen — du bekommst einen Foto-Update, sobald dein Stück auf dem Tisch liegt."
            : "Once you pay, I'll start cutting. Delivery in 3–4 weeks — you'll get a photo update the moment your piece is on the table."}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn btn-primary" onClick={() => setRoute({ name: "checkout" })}>
            {isDE ? "Zur Kasse" : "Checkout"} <Icon name="arrow" size={16} />
          </button>
          <button className="btn btn-ghost" onClick={() => { setPattern(null); setSubmitted(false); }}>
            {isDE ? "Noch ein Stück bauen" : "Build another"}
          </button>
        </div>
      </div>
    );
  }

  // Builder
  return (
    <div className="page container" style={{ paddingTop: 32 }}>
      <div className="mono" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
        <a onClick={() => setRoute({ name: "home" })} style={{ cursor: "pointer" }}>{isDE ? "Start" : "Home"}</a> /{" "}
        <a onClick={() => setPattern(null)} style={{ cursor: "pointer" }}>{isDE ? "Maßanfertigung" : "Custom"}</a> /{" "}
        {isDE ? pattern.name_de : pattern.name_en}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56, alignItems: "start", paddingTop: 24, paddingBottom: 64 }}>
        {/* Live preview */}
        <div style={{ position: "sticky", top: 96 }}>
          <div style={{
            background: "var(--paper-2)",
            borderRadius: 20,
            padding: 32,
            aspectRatio: "4/5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px dashed var(--line)",
            position: "relative",
          }}>
            <svg viewBox="0 0 200 220" width="70%">
              <g dangerouslySetInnerHTML={{ __html: pattern.illu(Object.fromEntries(pattern.zones.map(z => [z.id, zoneColor(z)]))) }} />
              {/* Zone hotspot labels */}
              {pattern.zones.map((z, i) => (
                <g key={z.id} style={{ cursor: "pointer" }} onClick={() => setActiveZone(z.id)}>
                  <circle
                    cx={20 + (i * 35)}
                    cy={20}
                    r={activeZone === z.id ? 10 : 8}
                    fill={zoneColor(z)}
                    stroke="#2B2A26"
                    strokeWidth={activeZone === z.id ? 2 : 1}
                  />
                  <text x={20 + (i * 35)} y={24} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#2B2A26" fontWeight="500">{i + 1}</text>
                </g>
              ))}
            </svg>
            <div className="script" style={{ position: "absolute", bottom: 16, right: 24, fontSize: 22, color: "var(--moss)", transform: "rotate(-3deg)" }}>
              {isDE ? "deine Version" : "your version"}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            {pattern.zones.map((z, i) => {
              const f = fabricById(zoneFabrics[z.id]);
              return (
                <div key={z.id} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "6px 10px", background: "var(--paper)",
                  border: "1px solid var(--line-soft)", borderRadius: 999,
                  fontSize: 12,
                }}>
                  <span style={{ width: 14, height: 14, borderRadius: 999, background: f?.hex, border: "1px solid var(--line)" }} />
                  <span className="mono" style={{ color: "var(--ink-3)" }}>{i + 1}</span>
                  <span>{isDE ? z.name_de : z.name_en}:</span>
                  <strong>{f && (isDE ? f.name_de : f.name_en)}</strong>
                </div>
              );
            })}
          </div>
        </div>

        {/* Configurator */}
        <div>
          <h1 className="serif" style={{ fontSize: 40, fontWeight: 400, lineHeight: 1.1, margin: "0 0 8px", letterSpacing: "-0.01em" }}>
            {isDE ? pattern.name_de : pattern.name_en}
          </h1>
          <p style={{ color: "var(--ink-2)", marginBottom: 32 }}>
            {isDE ? pattern.blurb_de : pattern.blurb_en}
          </p>

          {/* Size */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
              <span className="label" style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)" }}>
                {isDE ? "Größe" : "Size"}
              </span>
              <a style={{ fontSize: 12, color: "var(--ink-3)", textDecoration: "underline", cursor: "pointer" }}>
                {isDE ? "Größentabelle" : "Size guide"}
              </a>
            </div>
            <div className="variant-row">
              {pattern.sizes.map(s => (
                <button key={s} className={`swatch ${size === s ? "active" : ""}`} onClick={() => setSize(s)}>{s}</button>
              ))}
              <button className="swatch" style={{ borderStyle: "dashed" }}>
                + {isDE ? "Maßanfertigung" : "Made-to-measure"}
              </button>
            </div>
          </div>

          <Stitch style={{ margin: "24px 0" }} />

          {/* Zones + fabrics */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <span className="label" style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)" }}>
                {pattern.zones.length === 1
                  ? (isDE ? "Stoff" : "Fabric")
                  : (isDE ? `Stoffe (${pattern.zones.length} Bereiche)` : `Fabrics (${pattern.zones.length} zones)`)}
              </span>
              {pattern.zones.length > 1 && (
                <span className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>
                  {isDE ? "Bereich wählen, dann Stoff" : "pick a zone, then a fabric"}
                </span>
              )}
            </div>

            {/* Zone tabs (only if >1 zone) */}
            {pattern.zones.length > 1 && (
              <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
                {pattern.zones.map((z, i) => {
                  const f = fabricById(zoneFabrics[z.id]);
                  const active = activeZone === z.id;
                  return (
                    <button key={z.id} onClick={() => setActiveZone(z.id)}
                      style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "10px 14px",
                        border: active ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                        background: active ? "var(--paper-2)" : "var(--paper)",
                        borderRadius: 12,
                        fontSize: 13,
                      }}>
                      <span className="mono" style={{ color: "var(--ink-3)", fontSize: 10 }}>{i + 1}</span>
                      <span style={{ width: 14, height: 14, borderRadius: 999, background: f?.hex, border: "1px solid var(--line)" }} />
                      <span>{isDE ? z.name_de : z.name_en}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Fabric grid for active zone */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {FABRICS.map(f => {
                const selected = zoneFabrics[activeZone] === f.id;
                return (
                  <button key={f.id}
                    onClick={() => setZoneFabrics({ ...zoneFabrics, [activeZone]: f.id })}
                    style={{
                      display: "flex", alignItems: "center", gap: 12,
                      padding: 12,
                      border: selected ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                      background: selected ? "var(--paper-2)" : "var(--paper)",
                      borderRadius: 10,
                      textAlign: "left",
                    }}>
                    <span style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: f.hex,
                      flexShrink: 0,
                      border: "1px solid var(--line)",
                      backgroundImage: f.swatch === "stripe"
                        ? `repeating-linear-gradient(45deg, rgba(0,0,0,0.08) 0 3px, transparent 3px 6px)`
                        : f.swatch === "dot"
                        ? `radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)`
                        : f.swatch === "weave"
                        ? `repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 4px), repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 4px)`
                        : `repeating-linear-gradient(135deg, rgba(0,0,0,0.05) 0 4px, transparent 4px 8px)`,
                      backgroundSize: f.swatch === "dot" ? "6px 6px" : "auto",
                    }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{isDE ? f.name_de : f.name_en}</div>
                      <div className="mono" style={{ color: "var(--ink-3)", fontSize: 10, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {isDE ? f.blurb_de : f.blurb_en}
                      </div>
                    </div>
                    <span style={{ fontSize: 12, color: f.price === 0 ? "var(--ink-3)" : "var(--ink)", fontFamily: "var(--font-display)" }}>
                      {f.price > 0 ? `+€${f.price}` : f.price < 0 ? `−€${Math.abs(f.price)}` : (isDE ? "inkl." : "incl.")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <Stitch style={{ margin: "24px 0" }} />

          {/* Notes */}
          <div style={{ marginBottom: 32 }}>
            <label className="label" style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)" }}>
              {isDE ? "Noch was wichtiges?" : "Anything important to note?"}
            </label>
            <textarea className="textarea" rows={3}
              placeholder={isDE ? "z.B. Holzknöpfe statt Druckknöpfe, Initialen einsticken, …" : "e.g. wooden buttons instead of snaps, embroidered initials, …"}
              value={notes} onChange={e => setNotes(e.target.value)} />
          </div>

          {/* Sticky summary bar */}
          <div style={{
            background: "var(--ink)", color: "var(--paper)",
            borderRadius: 16, padding: 20,
            display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center",
          }}>
            <div>
              <div className="mono" style={{ fontSize: 10, opacity: 0.6, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
                {isDE ? "Dein Stück" : "Your piece"}
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
                €{total} <span style={{ fontSize: 13, opacity: 0.6, marginLeft: 8 }}>
                  {isDE ? "· Lieferung in 3–4 Wochen" : "· delivery in 3–4 weeks"}
                </span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>
                {isDE ? "Basis" : "Base"} €{pattern.basePrice}
                {fabricCost !== 0 && ` · ${isDE ? "Stoff" : "Fabric"} ${fabricCost > 0 ? "+" : "−"}€${Math.abs(fabricCost)}`}
              </div>
            </div>
            <button className="btn"
              style={{ background: "var(--paper)", color: "var(--ink)", padding: "14px 22px" }}
              onClick={() => {
                addToCart({
                  id: `custom-${pattern.id}-${Date.now()}`,
                  name_en: `Custom · ${pattern.name_en}`,
                  name_de: `Maßanfertigung · ${pattern.name_de}`,
                  price: total,
                  size,
                  color: pattern.zones.map(z => fabricById(zoneFabrics[z.id])?.[isDE ? "name_de" : "name_en"]).join(" + "),
                  qty: 1,
                });
                setSubmitted(true);
              }}>
              <Icon name="bag" size={16} /> {isDE ? "In den Warenkorb" : "Add to basket"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

window.Builder = Builder;
