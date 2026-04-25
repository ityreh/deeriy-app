// === Shell: Header, Footer, Cart Drawer ===

const Header = ({ lang, setLang, route, setRoute, cartCount, openCart }) => {
  const t = window.DEERIY.COPY[lang];
  const navItems = [
    { id: "home", label: t.nav.home },
    { id: "shop", label: t.nav.shop },
    { id: "custom", label: t.nav.custom },
    { id: "about", label: t.nav.about },
  ];
  return (
    <header className="app-header">
      <div className="container header-inner">
        <a onClick={() => setRoute({ name: "home" })} style={{ cursor: "pointer" }}>
          <Wordmark />
        </a>
        <nav className="nav">
          {navItems.map(n => (
            <a
              key={n.id}
              className={route.name === n.id || (n.id === "shop" && route.name === "plp") || (n.id === "shop" && route.name === "pdp") ? "active" : ""}
              onClick={() => setRoute({ name: n.id === "shop" ? "plp" : n.id })}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-toggle">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "de" ? "active" : ""} onClick={() => setLang("de")}>DE</button>
          </div>
          <button className="icon-btn" title="Search"><Icon name="search" /></button>
          <button className="icon-btn" title="Account" onClick={() => setRoute({ name: "account" })}><Icon name="user" /></button>
          <button className="icon-btn" title="Cart" onClick={openCart}>
            <Icon name="bag" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer = ({ lang, setRoute }) => {
  const isDE = lang === "de";
  return (
    <footer className="app-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Wordmark />
            <p style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 12, maxWidth: 320, lineHeight: 1.6 }}>
              {isDE
                ? "Langsam genähte Kleidung aus Brandenburg. Eine Person. Eine Maschine. Ein Stück nach dem anderen."
                : "Slow-stitched clothing made in Brandenburg. One person. One machine. One piece at a time."}
            </p>
            <p className="script" style={{ fontSize: 22, color: "var(--moss)", marginTop: 12 }}>
              — Mira
            </p>
          </div>
          <div>
            <h4>{isDE ? "Stöbern" : "Shop"}</h4>
            <ul>
              <li><a onClick={() => setRoute({ name: "plp", cat: "baby" })}>{isDE ? "Baby" : "Baby"}</a></li>
              <li><a onClick={() => setRoute({ name: "plp", cat: "kids" })}>{isDE ? "Kinder" : "Kids"}</a></li>
              <li><a onClick={() => setRoute({ name: "plp", cat: "adults" })}>{isDE ? "Erwachsene" : "Adults"}</a></li>
              <li><a onClick={() => setRoute({ name: "custom" })}>{isDE ? "Maßanfertigung" : "Custom"}</a></li>
            </ul>
          </div>
          <div>
            <h4>{isDE ? "Werkstatt" : "Studio"}</h4>
            <ul>
              <li><a onClick={() => setRoute({ name: "about" })}>{isDE ? "Geschichte" : "Our story"}</a></li>
              <li><a>{isDE ? "Stoffe" : "Materials"}</a></li>
              <li><a>{isDE ? "Pflege" : "Care guide"}</a></li>
              <li><a>{isDE ? "Größentabelle" : "Size guide"}</a></li>
            </ul>
          </div>
          <div>
            <h4>{isDE ? "Hilfe" : "Help"}</h4>
            <ul>
              <li><a>{isDE ? "Versand" : "Shipping"}</a></li>
              <li><a>{isDE ? "Rückgabe" : "Returns"}</a></li>
              <li><a>{isDE ? "Kontakt" : "Contact"}</a></li>
              <li><a>{isDE ? "Impressum" : "Imprint"}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DeerIY · Forst, DE</span>
          <span className="mono">{isDE ? "Mit Sorgfalt genäht." : "Sewn with care."}</span>
        </div>
      </div>
    </footer>
  );
};

const CartDrawer = ({ open, onClose, items, lang, updateQty, removeItem, setRoute }) => {
  const isDE = lang === "de";
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <>
      <div className={`drawer-backdrop ${open ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px dashed var(--line)" }}>
          <div>
            <div className="serif" style={{ fontSize: 22 }}>{isDE ? "Warenkorb" : "Your basket"}</div>
            <div className="mono" style={{ color: "var(--ink-3)", marginTop: 2 }}>{items.length} {isDE ? "Stück" : "pieces"}</div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="close" /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--ink-3)" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>
                <Icon name="bag" size={48} stroke={1} />
              </div>
              <p className="serif" style={{ fontSize: 18, color: "var(--ink-2)" }}>
                {isDE ? "Noch leer" : "Nothing here yet"}
              </p>
              <p style={{ fontSize: 13 }}>
                {isDE ? "Stöbere durch die frischen Stücke." : "Browse what's fresh from the bench."}
              </p>
            </div>
          ) : items.map(item => (
            <div className="cart-item" key={item.id + item.size + item.color}>
              <Placeholder label={isDE ? item.name_de : item.name_en} />
              <div>
                <div className="serif" style={{ fontSize: 15 }}>{isDE ? item.name_de : item.name_en}</div>
                <div className="mono" style={{ color: "var(--ink-3)", marginTop: 4 }}>
                  {item.size} · {item.color}
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 12, alignItems: "center" }}>
                  <div className="qty-stepper">
                    <button onClick={() => updateQty(item, -1)}><Icon name="minus" size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item, 1)}><Icon name="plus" size={14} /></button>
                  </div>
                  <button onClick={() => removeItem(item)} style={{ fontSize: 12, color: "var(--ink-3)", textDecoration: "underline" }}>
                    {isDE ? "Entfernen" : "Remove"}
                  </button>
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 16 }}>€{item.price * item.qty}</div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div style={{ padding: 24, borderTop: "1px dashed var(--line)", background: "var(--paper-2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13, color: "var(--ink-2)" }}>
              <span>{isDE ? "Zwischensumme" : "Subtotal"}</span>
              <span>€{subtotal}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 13, color: "var(--ink-2)" }}>
              <span>{isDE ? "Versand" : "Shipping"}</span>
              <span>{isDE ? "wird berechnet" : "calculated next"}</span>
            </div>
            <Stitch style={{ marginBottom: 16 }} />
            <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "14px" }} onClick={() => { onClose(); setRoute({ name: "checkout" }); }}>
              {isDE ? "Zur Kasse" : "Checkout"} <Icon name="arrow" size={16} />
            </button>
            <p className="mono" style={{ textAlign: "center", color: "var(--ink-3)", marginTop: 12, fontSize: 11 }}>
              {isDE ? "Versand in 3–5 Tagen · CO₂-neutral" : "Ships in 3–5 days · carbon-neutral"}
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

Object.assign(window, { Header, Footer, CartDrawer });
