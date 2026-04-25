// === PDP ===
const PDP = ({ lang, setRoute, productId, addToCart }) => {
  const isDE = lang === "de";
  const p = window.DEERIY.PRODUCTS.find(x => x.id === productId) || window.DEERIY.PRODUCTS[0];
  const t = window.DEERIY.COPY[lang];

  const [imgIdx, setImgIdx] = React.useState(0);
  const [size, setSize] = React.useState(p.sizes[0]);
  const [color, setColor] = React.useState(p.colors[0].name);
  const [qty, setQty] = React.useState(1);
  const [tab, setTab] = React.useState("details");
  const [zoom, setZoom] = React.useState({ x: 50, y: 50, on: false });
  const imgRef = React.useRef(null);

  const handleMove = (e) => {
    const r = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setZoom({ x, y, on: true });
  };

  const onAdd = () => {
    addToCart({ ...p, size, color, qty });
    setQty(1);
  };

  return (
    <div className="page container">
      <div className="mono" style={{ color: "var(--ink-3)", padding: "32px 0 0" }}>
        <a onClick={() => setRoute({ name: "home" })} style={{ cursor: "pointer" }}>{isDE ? "Start" : "Home"}</a> /{" "}
        <a onClick={() => setRoute({ name: "plp" })} style={{ cursor: "pointer" }}>{isDE ? "Shop" : "Shop"}</a> /{" "}
        {isDE ? p.name_de : p.name_en}
      </div>

      <div className="pdp-grid">
        <div className="gallery">
          <div className="thumbs">
            {p.images.map((img, i) => (
              <div key={i}
                className={`thumb ph ${i === imgIdx ? "active" : ""}`}
                onClick={() => setImgIdx(i)}>
                <span className="ph-label" style={{ fontSize: 8, margin: 4 }}>{i + 1}</span>
              </div>
            ))}
          </div>
          <div
            ref={imgRef}
            className="main-image ph"
            onMouseMove={handleMove}
            onMouseLeave={() => setZoom({ ...zoom, on: false })}
          >
            <span className="ph-label">{p.images[imgIdx]}</span>
            <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(250,246,240,0.9)", padding: "6px 10px", borderRadius: 999, fontSize: 11, display: "flex", alignItems: "center", gap: 6, color: "var(--ink-2)" }}>
              <Icon name="zoom" size={14} /> {isDE ? "Bewegen zum Zoomen" : "Hover to zoom"}
            </div>
            {zoom.on && (
              <div style={{
                position: "absolute",
                left: `${zoom.x}%`, top: `${zoom.y}%`,
                width: 140, height: 140, marginLeft: -70, marginTop: -70,
                border: "2px solid var(--paper)",
                borderRadius: 8,
                pointerEvents: "none",
                background: "repeating-linear-gradient(135deg, var(--paper-2) 0 7px, var(--paper-3) 7px 14px)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
              }} />
            )}
          </div>
        </div>

        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {p.tag_en && <span className="tag terra">{isDE ? p.tag_de : p.tag_en}</span>}
            <span className="tag moss">{isDE ? "auf Lager" : "in stock"}</span>
          </div>
          <h1 className="serif" style={{ fontSize: 42, fontWeight: 400, margin: "0 0 8px", letterSpacing: "-0.01em", lineHeight: 1.1 }}>
            {isDE ? p.name_de : p.name_en}
          </h1>
          <p className="mono" style={{ color: "var(--ink-3)", marginBottom: 24 }}>
            {isDE ? p.fabric_de : p.fabric_en} · #{p.id.toUpperCase()}
          </p>
          <div style={{ fontSize: 28, fontFamily: "var(--font-display)", marginBottom: 32 }}>€{p.price}</div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span className="label">{isDE ? "Farbe" : "Color"}: <strong style={{ color: "var(--ink)", fontWeight: 500 }}>{color}</strong></span>
            </div>
            <div className="variant-row">
              {p.colors.map(c => (
                <button key={c.name}
                  className={`swatch color ${color === c.name ? "active" : ""}`}
                  style={{ "--c": c.hex }}
                  title={c.name}
                  onClick={() => setColor(c.name)}
                />
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span className="label">{isDE ? "Größe" : "Size"}</span>
              <a style={{ fontSize: 12, color: "var(--ink-3)", textDecoration: "underline", cursor: "pointer" }}>{t.sizeGuide}</a>
            </div>
            <div className="variant-row">
              {p.sizes.map(s => (
                <button key={s}
                  className={`swatch ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >{s}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div className="qty-stepper" style={{ padding: 4 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={14} /></button>
              <span style={{ minWidth: 32 }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)}><Icon name="plus" size={14} /></button>
            </div>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center", padding: "14px 20px" }} onClick={onAdd}>
              <Icon name="bag" size={16} /> {t.add} · €{p.price * qty}
            </button>
            <button className="icon-btn" style={{ border: "1px solid var(--line)" }}><Icon name="heart" /></button>
          </div>

          <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--ink-2)", padding: "16px 0", borderTop: "1px dashed var(--line)", borderBottom: "1px dashed var(--line)", marginBottom: 24 }}>
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="truck" size={16} /> {t.shipping}</span>
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="leaf" size={16} /> {isDE ? "GOTS-zertifiziert" : "GOTS certified"}</span>
          </div>

          <div>
            <div style={{ display: "flex", gap: 24, borderBottom: "1px solid var(--line-soft)", marginBottom: 16 }}>
              {[
                { id: "details", label: isDE ? "Details" : "Details" },
                { id: "fabric", label: t.careNotes },
                { id: "maker", label: isDE ? "Wer hat's gemacht" : "Who made it" },
              ].map(tt => (
                <button key={tt.id}
                  onClick={() => setTab(tt.id)}
                  style={{
                    padding: "10px 0",
                    fontSize: 13,
                    borderBottom: tab === tt.id ? "1.5px solid var(--ink)" : "1.5px solid transparent",
                    color: tab === tt.id ? "var(--ink)" : "var(--ink-3)",
                    fontWeight: tab === tt.id ? 500 : 400,
                  }}>{tt.label}</button>
              ))}
            </div>
            <div style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.7 }}>
              {tab === "details" && (
                <>
                  <p>{isDE
                    ? "Schmal geschnittener Strampler aus weichem Bio-Leinen, mit Holzknöpfen aus heimischer Birke. Innenseite mit Baumwoll-Voile gefüttert für empfindliche Haut."
                    : "Slim-cut romper in soft organic linen, with native birch wood buttons. Lined inside with cotton voile for sensitive skin."}</p>
                  <ul style={{ margin: "12px 0 0 20px", padding: 0 }}>
                    <li>{isDE ? "Schulterknöpfe für leichtes An- und Ausziehen" : "Shoulder buttons for easy on/off"}</li>
                    <li>{isDE ? "Verstellbare Bündchen am Bein" : "Adjustable leg cuffs"}</li>
                    <li>{isDE ? "Zwei aufgesetzte Taschen" : "Two patch pockets"}</li>
                  </ul>
                </>
              )}
              {tab === "fabric" && (
                <p>{isDE
                  ? "Bei 30 °C im Wollwaschgang waschen, liegend trocknen. Leinen wird mit jeder Wäsche weicher — keine Sorge um leichte Knitter, das gehört dazu."
                  : "Wash at 30 °C on the wool cycle, dry flat. Linen softens with every wash — gentle creases are part of the character."}</p>
              )}
              {tab === "maker" && (
                <p>{isDE
                  ? "Mira hat dieses Stück am 19. April genäht. Es war das dritte Leinenstück der Woche — am Vormittag, mit einer Tasse Earl Grey neben der Maschine."
                  : "Mira sewed this piece on April 19th. It was the third linen piece of the week — morning hours, with a cup of Earl Grey beside the machine."}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.PDP = PDP;
