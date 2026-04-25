// === PLP ===
const PLP = ({ lang, setRoute, initialCat }) => {
  const isDE = lang === "de";
  const all = window.DEERIY.PRODUCTS;
  const t = window.DEERIY.COPY[lang];

  const [cat, setCat] = React.useState(initialCat || "all");
  const [sort, setSort] = React.useState("new");
  const [view, setView] = React.useState("grid");
  const [size, setSize] = React.useState(new Set());
  const [color, setColor] = React.useState(new Set());

  const filtered = React.useMemo(() => {
    let list = all;
    if (cat !== "all") list = list.filter(p => p.cat === cat);
    if (size.size > 0) list = list.filter(p => p.sizes.some(s => size.has(s)));
    if (color.size > 0) list = list.filter(p => p.colors.some(c => color.has(c.name)));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, sort, size, color]);

  const allSizes = [...new Set(all.flatMap(p => p.sizes))];
  const allColors = [...new Map(all.flatMap(p => p.colors).map(c => [c.name, c])).values()];

  const toggleSet = (set, setter, val) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    setter(next);
  };

  const cats = [
    { id: "all", name: isDE ? "Alle" : "All" },
    { id: "baby", name: isDE ? "Baby" : "Baby" },
    { id: "kids", name: isDE ? "Kinder" : "Kids" },
    { id: "adults", name: isDE ? "Erwachsene" : "Adults" },
  ];

  return (
    <div className="page container">
      <div style={{ paddingTop: 48 }}>
        <div className="mono" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          <a onClick={() => setRoute({ name: "home" })} style={{ cursor: "pointer" }}>{isDE ? "Start" : "Home"}</a> / {isDE ? "Shop" : "Shop"}
        </div>
        <h1 className="serif" style={{ fontSize: 56, fontWeight: 400, margin: "0 0 8px", letterSpacing: "-0.02em" }}>
          {cats.find(c => c.id === cat)?.name || (isDE ? "Alle" : "All")}
        </h1>
        <p style={{ color: "var(--ink-2)", maxWidth: 540 }}>
          {isDE ? "Jedes Stück ein Einzelstück. Was du siehst, wurde diese Saison genäht." : "Every piece a one-off. What you see was sewn this season."}
        </p>
      </div>

      <div className="plp-layout">
        <aside>
          <div className="filter-group">
            <h4>{isDE ? "Kategorie" : "Category"}</h4>
            {cats.map(c => (
              <label className="filter-row" key={c.id}>
                <input type="radio" name="cat" checked={cat === c.id} onChange={() => setCat(c.id)} />
                {c.name}
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h4>{isDE ? "Größe" : "Size"}</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {allSizes.map(s => (
                <button key={s}
                  className="swatch"
                  style={{ padding: "6px 10px", fontSize: 12, ...(size.has(s) ? { borderColor: "var(--ink)", background: "var(--paper-2)" } : {}) }}
                  onClick={() => toggleSet(size, setSize, s)}
                >{s}</button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <h4>{isDE ? "Farbe" : "Color"}</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {allColors.map(c => (
                <button key={c.name}
                  className="swatch color"
                  title={c.name}
                  style={{ "--c": c.hex, ...(color.has(c.name) ? { borderColor: "var(--ink)" } : {}) }}
                  onClick={() => toggleSet(color, setColor, c.name)}
                />
              ))}
            </div>
          </div>
          <div className="filter-group" style={{ borderBottom: "none" }}>
            <h4>{isDE ? "Stoff" : "Fabric"}</h4>
            {(isDE ? ["Bio-Leinen", "Recycelte Baumwolle", "Wolle"] : ["Organic linen", "Reclaimed cotton", "Wool"]).map(s => (
              <label className="filter-row" key={s}>
                <input type="checkbox" /> {s}
              </label>
            ))}
          </div>
        </aside>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, paddingBottom: 16, borderBottom: "1px dashed var(--line)" }}>
            <span className="mono" style={{ color: "var(--ink-3)" }}>{filtered.length} {isDE ? "Stück" : "pieces"}</span>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <select className="select" style={{ width: "auto", padding: "8px 12px" }} value={sort} onChange={e => setSort(e.target.value)}>
                <option value="new">{isDE ? "Neueste" : "Newest"}</option>
                <option value="price-asc">{isDE ? "Preis: aufsteigend" : "Price: low to high"}</option>
                <option value="price-desc">{isDE ? "Preis: absteigend" : "Price: high to low"}</option>
              </select>
              <div style={{ display: "flex", border: "1px solid var(--line)", borderRadius: 8, padding: 2 }}>
                <button className="icon-btn" style={{ width: 32, height: 32, background: view === "grid" ? "var(--paper-2)" : "transparent" }} onClick={() => setView("grid")}><Icon name="grid" size={16} /></button>
                <button className="icon-btn" style={{ width: 32, height: 32, background: view === "list" ? "var(--paper-2)" : "transparent" }} onClick={() => setView("list")}><Icon name="list" size={16} /></button>
              </div>
            </div>
          </div>
          <div className={view === "grid" ? "grid-3" : ""} style={view === "list" ? { display: "grid", gap: 16 } : {}}>
            {filtered.map(p => view === "grid" ? (
              <ProductCard key={p.id} p={p} lang={lang} onClick={() => setRoute({ name: "pdp", id: p.id })} />
            ) : (
              <div key={p.id} onClick={() => setRoute({ name: "pdp", id: p.id })}
                style={{ display: "grid", gridTemplateColumns: "160px 1fr auto", gap: 24, padding: 16, border: "1px solid var(--line-soft)", borderRadius: 12, cursor: "pointer", background: "var(--paper)" }}>
                <Placeholder label={p.images[0]} aspectRatio="1" />
                <div>
                  <h3 className="serif" style={{ fontSize: 20, margin: "0 0 6px" }}>{isDE ? p.name_de : p.name_en}</h3>
                  <div className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>{p.colors.length} {isDE ? "Farben" : "colors"} · {p.sizes.join(", ")}</div>
                  <p style={{ color: "var(--ink-2)", fontSize: 13, marginTop: 12, maxWidth: 400 }}>
                    {isDE ? p.fabric_de : p.fabric_en} {isDE ? "· handgenäht in Forst" : "· hand-sewn in Forst"}
                  </p>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>€{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

window.PLP = PLP;
