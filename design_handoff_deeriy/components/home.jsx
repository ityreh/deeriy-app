// === Home page ===
const ProductCard = ({ p, lang, onClick }) => {
  const isDE = lang === "de";
  const tag = isDE ? p.tag_de : p.tag_en;
  return (
    <div className="product-card" onClick={onClick}>
      <Placeholder label={p.images[0]}>
        {tag && <span className="tag terra" style={{ position: "absolute", top: 12, left: 12 }}>{tag}</span>}
      </Placeholder>
      <div>
        <h3 className="name">{isDE ? p.name_de : p.name_en}</h3>
        <div className="meta">
          <span>{p.colors.length} {isDE ? "Farben" : "colors"} · {p.sizes.length} {isDE ? "Größen" : "sizes"}</span>
          <span className="price">€{p.price}</span>
        </div>
      </div>
    </div>
  );
};

const HomePage = ({ lang, setRoute }) => {
  const t = window.DEERIY.COPY[lang];
  const products = window.DEERIY.PRODUCTS;
  const isDE = lang === "de";
  const featured = products.slice(0, 4);

  return (
    <div className="page">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="mono" style={{ color: "var(--moss)", marginBottom: 24, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 11 }}>
              {t.hero.eyebrow}
            </div>
            <h1>
              {t.hero.title_a} <em style={{ fontStyle: "italic", color: "var(--moss)" }}>{t.hero.title_em}</em>{t.hero.title_b}
            </h1>
            <p className="lede">{t.hero.lede}</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn btn-primary" onClick={() => setRoute({ name: "plp" })}>
                {t.hero.cta_a} <Icon name="arrow" size={16} />
              </button>
              <button className="btn btn-ghost" onClick={() => setRoute({ name: "custom" })}>
                {t.hero.cta_b}
              </button>
            </div>
            <Stitch style={{ margin: "40px 0 24px", maxWidth: 360 }} />
            <div style={{ display: "flex", gap: 32, fontSize: 13, color: "var(--ink-2)" }}>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="leaf" size={16} /> {isDE ? "Bio-Stoffe" : "Organic fabrics"}</span>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="scissors" size={16} /> {isDE ? "Handgenäht" : "Hand-sewn"}</span>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="truck" size={16} /> {isDE ? "EU-weiter Versand" : "EU shipping"}</span>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <Placeholder label="hero · linen romper, sage, on linen" />
            <div style={{
              position: "absolute", bottom: -16, right: -16,
              background: "var(--paper)", border: "1px dashed var(--line)",
              padding: "12px 16px", borderRadius: 12, maxWidth: 220,
              transform: "rotate(2deg)",
            }}>
              <div className="script" style={{ fontSize: 22, color: "var(--moss)", lineHeight: 1 }}>
                {isDE ? "frisch genäht" : "fresh off the bench"}
              </div>
              <div className="mono" style={{ color: "var(--ink-3)", marginTop: 4, fontSize: 10 }}>
                {isDE ? "letzten Donnerstag" : "last Thursday"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 32 }}>
        <div className="section-h">
          <div>
            <div className="eyebrow">{t.sections.featured.eyebrow}</div>
            <h2>{t.sections.featured.title}</h2>
          </div>
          <a className="btn btn-ghost" onClick={() => setRoute({ name: "plp" })}>
            {isDE ? "Alle ansehen" : "See all"} <Icon name="arrow" size={14} />
          </a>
        </div>
        <div className="grid-4">
          {featured.map(p => (
            <ProductCard key={p.id} p={p} lang={lang} onClick={() => setRoute({ name: "pdp", id: p.id })} />
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingTop: 96 }}>
        <div className="section-h">
          <div>
            <div className="eyebrow">{t.sections.cats.eyebrow}</div>
            <h2>{t.sections.cats.title}</h2>
          </div>
        </div>
        <div className="grid-4">
          {t.cats.map((c, i) => (
            <a key={c.id}
              onClick={() => setRoute(c.id === "custom" ? { name: "custom" } : { name: "plp", cat: c.id })}
              style={{ cursor: "pointer", display: "block" }}>
              <Placeholder label={`${c.id} · category`} aspectRatio="3/4" style={{ marginBottom: 12 }} />
              <div className="serif" style={{ fontSize: 18 }}>{c.name}</div>
              {c.count != null && <div className="mono" style={{ color: "var(--ink-3)", marginTop: 2 }}>{c.count} {isDE ? "Stück" : "pieces"}</div>}
              {c.count == null && <div className="mono" style={{ color: "var(--terracotta)", marginTop: 2 }}>{isDE ? "auf Anfrage" : "by request"}</div>}
            </a>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingTop: 96 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 64, alignItems: "center", padding: "48px 0" }}>
          <Placeholder label="mira at the sewing table · daylight" aspectRatio="4/3" />
          <div>
            <div className="eyebrow" style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--moss)", marginBottom: 8 }}>
              {t.sections.story.eyebrow}
            </div>
            <h2 className="serif" style={{ fontSize: 40, fontWeight: 400, lineHeight: 1.1, margin: "0 0 20px", letterSpacing: "-0.01em" }}>
              {t.sections.story.title}
            </h2>
            <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.65, marginBottom: 24 }}>
              {isDE
                ? "Ich nähe in einem ehemaligen Lehrerinnenzimmer in Forst, mit Blick auf einen alten Apfelbaum. Jedes Stück bekommt seine Zeit — Stoffwahl, Zuschnitt, Naht, Saum, Etikett. Kein Lager, keine Massenproduktion. Nur das, was gerade entstehen darf."
                : "I sew in a former schoolhouse in Forst, looking out at an old apple tree. Each piece gets its time — choosing fabric, cutting, stitching, hemming, labeling. No warehouse, no mass production. Just whatever wants to come into being right now."}
            </p>
            <a className="btn btn-ghost" onClick={() => setRoute({ name: "about" })}>
              {isDE ? "Mehr aus der Werkstatt" : "More from the studio"} <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 64 }}>
        <div style={{
          background: "var(--paper-2)",
          borderRadius: "var(--radius-lg)",
          padding: "56px 48px",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 48,
          alignItems: "center",
          border: "1.5px dashed var(--line)",
        }}>
          <div>
            <div className="eyebrow" style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--terracotta)", marginBottom: 8 }}>
              {t.sections.custom.eyebrow}
            </div>
            <h2 className="serif" style={{ fontSize: 36, fontWeight: 400, margin: "0 0 12px" }}>
              {t.sections.custom.title}
            </h2>
            <p style={{ fontSize: 15, color: "var(--ink-2)", maxWidth: 520, lineHeight: 1.6 }}>
              {isDE ? "Tauf-Kleider, Trauzeugen-Westen, das eine Erbstück, das nie verloren gehen soll. Schreib mir — wir nehmen uns Zeit." : "Christening gowns, groomsmen vests, the one heirloom that should never be lost. Write to me — we'll take our time."}
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setRoute({ name: "custom" })}>
            {isDE ? "Anfrage starten" : "Start a request"} <Icon name="arrow" size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { HomePage, ProductCard });
