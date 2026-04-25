// === Checkout, Account, About, Custom ===

const Checkout = ({ lang, setRoute, items, clearCart }) => {
  const isDE = lang === "de";
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({
    email: "", firstName: "", lastName: "", street: "", city: "", postal: "", country: "Deutschland",
    shipping: "standard", payment: "card",
  });
  const update = (k, v) => setData(d => ({ ...d, [k]: v }));

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = data.shipping === "express" ? 9 : 4.5;
  const total = subtotal + shipping;

  const stepLabels = isDE
    ? ["Adresse", "Versand", "Zahlung", "Bestätigt"]
    : ["Address", "Shipping", "Payment", "Confirmed"];

  return (
    <div className="page container" style={{ paddingTop: 32 }}>
      <h1 className="serif" style={{ fontSize: 40, fontWeight: 400, margin: "0 0 8px" }}>
        {isDE ? "Zur Kasse" : "Checkout"}
      </h1>

      <div className="steps">
        {stepLabels.map((label, i) => (
          <React.Fragment key={i}>
            <div className={`step ${step === i ? "active" : ""} ${step > i ? "done" : ""}`}>
              <span className="dot">{step > i ? <Icon name="check" size={14} /> : i + 1}</span>
              <span>{label}</span>
            </div>
            {i < stepLabels.length - 1 && <div className="step-line" />}
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 48, alignItems: "start" }}>
        <div>
          {step === 0 && (
            <div>
              <h3 className="serif" style={{ fontSize: 22, margin: "0 0 20px" }}>{isDE ? "Wohin soll's gehen?" : "Where should it go?"}</h3>
              <div style={{ display: "grid", gap: 16 }}>
                <div>
                  <label className="label">{isDE ? "E-Mail" : "Email"}</label>
                  <input className="input" type="email" value={data.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label className="label">{isDE ? "Vorname" : "First name"}</label><input className="input" value={data.firstName} onChange={e => update("firstName", e.target.value)} /></div>
                  <div><label className="label">{isDE ? "Nachname" : "Last name"}</label><input className="input" value={data.lastName} onChange={e => update("lastName", e.target.value)} /></div>
                </div>
                <div><label className="label">{isDE ? "Straße & Nr." : "Street & no."}</label><input className="input" value={data.street} onChange={e => update("street", e.target.value)} /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 12 }}>
                  <div><label className="label">PLZ</label><input className="input" value={data.postal} onChange={e => update("postal", e.target.value)} /></div>
                  <div><label className="label">{isDE ? "Stadt" : "City"}</label><input className="input" value={data.city} onChange={e => update("city", e.target.value)} /></div>
                </div>
                <div><label className="label">{isDE ? "Land" : "Country"}</label>
                  <select className="select" value={data.country} onChange={e => update("country", e.target.value)}>
                    <option>Deutschland</option><option>Österreich</option><option>Schweiz</option><option>Niederlande</option><option>Frankreich</option>
                  </select>
                </div>
              </div>
            </div>
          )}
          {step === 1 && (
            <div>
              <h3 className="serif" style={{ fontSize: 22, margin: "0 0 20px" }}>{isDE ? "Wie schnell?" : "How fast?"}</h3>
              <div style={{ display: "grid", gap: 12 }}>
                {[
                  { id: "standard", title: isDE ? "Standard · 3–5 Tage" : "Standard · 3–5 days", price: "€4,50", sub: isDE ? "DHL GoGreen" : "DHL GoGreen" },
                  { id: "express", title: isDE ? "Express · 1–2 Tage" : "Express · 1–2 days", price: "€9,00", sub: isDE ? "DHL Express" : "DHL Express" },
                  { id: "pickup", title: isDE ? "Abholung in Forst" : "Pickup in Forst", price: isDE ? "kostenlos" : "free", sub: isDE ? "Werkstatt-Termin" : "by appointment" },
                ].map(opt => (
                  <label key={opt.id} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: 16, border: data.shipping === opt.id ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                    borderRadius: 12, cursor: "pointer", background: data.shipping === opt.id ? "var(--paper-2)" : "var(--paper)",
                  }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <input type="radio" checked={data.shipping === opt.id} onChange={() => update("shipping", opt.id)} style={{ accentColor: "var(--ink)" }} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{opt.title}</div>
                        <div className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>{opt.sub}</div>
                      </div>
                    </div>
                    <strong>{opt.price}</strong>
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h3 className="serif" style={{ fontSize: 22, margin: "0 0 20px" }}>{isDE ? "Wie zahlen?" : "How to pay?"}</h3>
              <div style={{ display: "grid", gap: 12 }}>
                {[
                  { id: "card", title: isDE ? "Karte" : "Card", sub: "Visa · Mastercard · Amex" },
                  { id: "klarna", title: "Klarna", sub: isDE ? "Rechnung in 14 Tagen" : "Pay in 14 days" },
                  { id: "paypal", title: "PayPal", sub: isDE ? "schnelle Abwicklung" : "express checkout" },
                  { id: "sepa", title: "SEPA", sub: isDE ? "Lastschrift" : "Direct debit" },
                ].map(opt => (
                  <label key={opt.id} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: 16, border: data.payment === opt.id ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                    borderRadius: 12, cursor: "pointer", background: data.payment === opt.id ? "var(--paper-2)" : "var(--paper)",
                  }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <input type="radio" checked={data.payment === opt.id} onChange={() => update("payment", opt.id)} style={{ accentColor: "var(--ink)" }} />
                      <div>
                        <div style={{ fontWeight: 500 }}>{opt.title}</div>
                        <div className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>{opt.sub}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              {data.payment === "card" && (
                <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
                  <div><label className="label">{isDE ? "Kartennummer" : "Card number"}</label><input className="input" placeholder="•••• •••• •••• ••••" /></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div><label className="label">MM/JJ</label><input className="input" placeholder="04/29" /></div>
                    <div><label className="label">CVC</label><input className="input" placeholder="123" /></div>
                  </div>
                </div>
              )}
            </div>
          )}
          {step === 3 && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ width: 80, height: 80, borderRadius: 999, background: "var(--moss-soft)", color: "var(--moss)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                <Icon name="check" size={40} />
              </div>
              <h2 className="serif" style={{ fontSize: 36, fontWeight: 400, margin: "0 0 8px" }}>
                {isDE ? "Danke." : "Thank you."}
              </h2>
              <p className="script" style={{ fontSize: 26, color: "var(--moss)", marginBottom: 16 }}>
                {isDE ? "ich nähe los — Mira" : "off to the bench — Mira"}
              </p>
              <p style={{ color: "var(--ink-2)", maxWidth: 420, margin: "0 auto 24px" }}>
                {isDE ? "Bestellnummer #DR-2042. Eine Bestätigung kommt gleich per Mail. Versand in 3–5 Tagen."
                  : "Order #DR-2042. A confirmation is on its way to your inbox. Ships in 3–5 days."}
              </p>
              <button className="btn btn-ghost" onClick={() => { clearCart(); setRoute({ name: "home" }); }}>
                {isDE ? "Zurück zur Startseite" : "Back to home"}
              </button>
            </div>
          )}

          {step < 3 && (
            <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between" }}>
              <button className="btn btn-ghost" onClick={() => step > 0 ? setStep(step - 1) : setRoute({ name: "home" })}>
                {isDE ? "Zurück" : "Back"}
              </button>
              <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
                {step === 2 ? (isDE ? "Bezahlen" : "Place order") : (isDE ? "Weiter" : "Continue")} <Icon name="arrow" size={16} />
              </button>
            </div>
          )}
        </div>

        <aside style={{ background: "var(--paper-2)", padding: 24, borderRadius: 16, border: "1px dashed var(--line)", position: "sticky", top: 96 }}>
          <h4 className="serif" style={{ fontSize: 18, margin: "0 0 16px" }}>{isDE ? "Deine Bestellung" : "Your order"}</h4>
          {items.map(i => (
            <div key={i.id + i.size + i.color} style={{ display: "grid", gridTemplateColumns: "48px 1fr auto", gap: 10, marginBottom: 12, fontSize: 13 }}>
              <Placeholder aspectRatio="1" style={{ borderRadius: 6 }} />
              <div>
                <div>{isDE ? i.name_de : i.name_en}</div>
                <div className="mono" style={{ color: "var(--ink-3)", fontSize: 10 }}>{i.size} · {i.color} · {i.qty}×</div>
              </div>
              <div>€{i.price * i.qty}</div>
            </div>
          ))}
          <Stitch style={{ margin: "16px 0" }} />
          <div style={{ display: "grid", gap: 6, fontSize: 13 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>{isDE ? "Zwischensumme" : "Subtotal"}</span><span>€{subtotal.toFixed(2)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>{isDE ? "Versand" : "Shipping"}</span><span>€{shipping.toFixed(2)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-display)", fontSize: 18, marginTop: 8 }}><span>{isDE ? "Gesamt" : "Total"}</span><span>€{total.toFixed(2)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const Account = ({ lang, setRoute }) => {
  const isDE = lang === "de";
  const [tab, setTab] = React.useState("orders");
  const orders = [
    { id: "DR-2041", date: "12.04.2026", status: isDE ? "geliefert" : "delivered", total: 220, items: [{ name_en: "Linen romper, sage", name_de: "Leinen-Strampler, Salbei", img: "linen romper" }, { name_en: "Linen bonnet", name_de: "Leinen-Häubchen", img: "bonnet" }] },
    { id: "DR-2018", date: "02.03.2026", status: isDE ? "geliefert" : "delivered", total: 156, items: [{ name_en: "Field overalls", name_de: "Latzhose", img: "overalls" }] },
    { id: "DR-1989", date: "14.01.2026", status: isDE ? "in Arbeit" : "in progress", total: 168, items: [{ name_en: "Custom · christening gown", name_de: "Maßanfertigung · Taufkleid", img: "christening gown" }] },
  ];

  return (
    <div className="page container">
      <div style={{ paddingTop: 48 }}>
        <h1 className="serif" style={{ fontSize: 48, fontWeight: 400, margin: "0 0 8px" }}>
          {isDE ? "Hallo, Lena" : "Hello, Lena"}
        </h1>
        <p style={{ color: "var(--ink-2)" }}>{isDE ? "Schön, dass du wieder da bist." : "Good to see you again."}</p>
      </div>
      <div className="account-layout">
        <nav className="side-nav">
          {[
            { id: "orders", label: isDE ? "Bestellungen" : "Orders" },
            { id: "addresses", label: isDE ? "Adressen" : "Addresses" },
            { id: "wishlist", label: isDE ? "Merkliste" : "Wishlist" },
            { id: "custom", label: isDE ? "Maßanfertigungen" : "Custom orders" },
            { id: "settings", label: isDE ? "Einstellungen" : "Settings" },
            { id: "logout", label: isDE ? "Abmelden" : "Sign out" },
          ].map(n => <a key={n.id} className={tab === n.id ? "active" : ""} onClick={() => setTab(n.id)}>{n.label}</a>)}
        </nav>
        <div>
          {tab === "orders" && (
            <div>
              <h3 className="serif" style={{ fontSize: 22, margin: "0 0 20px" }}>{isDE ? "Deine Bestellungen" : "Your orders"}</h3>
              {orders.map(o => (
                <div className="order-row" key={o.id}>
                  <Placeholder label={o.items[0].img} />
                  <div>
                    <div style={{ fontWeight: 500 }}>#{o.id}</div>
                    <div className="mono" style={{ color: "var(--ink-3)", fontSize: 11, marginTop: 2 }}>
                      {o.date} · {o.items.length} {isDE ? "Stück" : "pieces"}
                    </div>
                    <div style={{ marginTop: 6, fontSize: 13, color: "var(--ink-2)" }}>
                      {o.items.map(i => isDE ? i.name_de : i.name_en).join(", ")}
                    </div>
                  </div>
                  <span className={`tag ${o.status === "in progress" || o.status === "in Arbeit" ? "terra" : "moss"}`}>{o.status}</span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>€{o.total}</div>
                    <a style={{ fontSize: 12, color: "var(--ink-3)", textDecoration: "underline", cursor: "pointer" }}>{isDE ? "Details" : "View"}</a>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab !== "orders" && (
            <div style={{ padding: 60, textAlign: "center", color: "var(--ink-3)", border: "1px dashed var(--line)", borderRadius: 16 }}>
              <p className="serif" style={{ fontSize: 22, color: "var(--ink-2)" }}>{isDE ? "Bald hier" : "Coming soon"}</p>
              <p className="mono" style={{ fontSize: 11 }}>section · {tab}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const About = ({ lang, setRoute }) => {
  const isDE = lang === "de";
  return (
    <div className="page container" style={{ paddingTop: 48 }}>
      <div style={{ maxWidth: 720, marginBottom: 56 }}>
        <div className="mono" style={{ color: "var(--moss)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 11 }}>
          {isDE ? "Aus der Werkstatt" : "From the studio"}
        </div>
        <h1 className="serif" style={{ fontSize: 64, fontWeight: 400, lineHeight: 1.05, margin: "0 0 24px", letterSpacing: "-0.02em" }}>
          {isDE ? "Eine alte Maschine, ein Apfelbaum, und viel Zeit." : "An old machine, an apple tree, and a lot of time."}
        </h1>
        <p style={{ fontSize: 18, color: "var(--ink-2)", lineHeight: 1.7 }}>
          {isDE
            ? "DeerIY ist klein. Eine Person — Mira — näht jedes Stück selbst, in einer ehemaligen Lehrerinnenwohnung in Forst, Brandenburg. Der Name ist halb Reh, halb DIY. Beides darf es sein."
            : "DeerIY is small. One person — Mira — sews every piece herself, in a former schoolhouse in Forst, Brandenburg. The name is half deer, half DIY. It gets to be both."}
        </p>
      </div>
      <div className="bento">
        <Placeholder label="the studio · north window · daylight" className="a" style={{ gridRow: "span 2" }} />
        <Placeholder label="hands at the machine" />
        <Placeholder label="bolts of linen, stacked" />
        <Placeholder label="the apple tree, in march" style={{ gridColumn: "span 2" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32, marginTop: 80, padding: "48px 0", borderTop: "1px dashed var(--line)", borderBottom: "1px dashed var(--line)" }}>
        {[
          { eyebrow: isDE ? "Stoff" : "Fabric", title: isDE ? "GOTS, oder gerettet" : "GOTS, or reclaimed", body: isDE ? "Bio-Leinen vom Lieferanten in Lódź. Baumwoll-Reste vom Berliner Bühnenbauer. Wolle vom Schäfer 40 km weiter." : "Organic linen from a mill in Łódź. Cotton offcuts from a Berlin set-builder. Wool from a shepherd 40 km away." },
          { eyebrow: isDE ? "Tempo" : "Pace", title: isDE ? "10–15 Stück / Woche" : "10–15 pieces / week", body: isDE ? "Mehr geht nicht. Weniger manchmal auch. Das ist die Größe, in der ich genau weiß, was meine Hände tun." : "No more. Sometimes less. This is the scale at which I know exactly what my hands are doing." },
          { eyebrow: isDE ? "Versprechen" : "Promise", title: isDE ? "Lebenslang reparierbar" : "Repairable for life", body: isDE ? "Reißt eine Naht? Schick es zurück. Solange ich nähe, nähe ich es nach." : "Seam pulled? Send it back. As long as I'm sewing, I'll mend it." },
        ].map((card, i) => (
          <div key={i}>
            <div className="mono" style={{ color: "var(--terracotta)", marginBottom: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 11 }}>{card.eyebrow}</div>
            <h3 className="serif" style={{ fontSize: 22, fontWeight: 500, margin: "0 0 12px" }}>{card.title}</h3>
            <p style={{ color: "var(--ink-2)", fontSize: 14, lineHeight: 1.65 }}>{card.body}</p>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", padding: "80px 0 40px" }}>
        <p className="script" style={{ fontSize: 36, color: "var(--moss)", marginBottom: 8 }}>
          {isDE ? "bis bald in Forst," : "see you in Forst,"}
        </p>
        <p className="script" style={{ fontSize: 36, color: "var(--moss)", margin: 0 }}>Mira</p>
      </div>
    </div>
  );
};

const Custom = ({ lang, setRoute }) => {
  const isDE = lang === "de";
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({ kind: "", deadline: "", fabric: "", notes: "", inspiration: "" });
  const update = (k, v) => setData(d => ({ ...d, [k]: v }));

  if (step === 1) {
    return (
      <div className="page container" style={{ paddingTop: 80, textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ width: 80, height: 80, borderRadius: 999, background: "var(--terracotta-soft)", color: "var(--terracotta)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <Icon name="scissors" size={36} />
        </div>
        <h2 className="serif" style={{ fontSize: 40, fontWeight: 400, margin: "0 0 12px" }}>
          {isDE ? "Vielen Dank." : "Thank you."}
        </h2>
        <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.6, marginBottom: 24 }}>
          {isDE
            ? "Ich melde mich in den nächsten 2–3 Tagen mit Stoffmustern, einem Zeitplan und einem Preis. Falls etwas nicht passt — schreib mir einfach nochmal."
            : "I'll reply within 2–3 days with fabric samples, a timeline, and a quote. If anything doesn't fit — just write me again."}
        </p>
        <p className="script" style={{ fontSize: 28, color: "var(--moss)" }}>— Mira</p>
        <button className="btn btn-ghost" onClick={() => setRoute({ name: "home" })} style={{ marginTop: 24 }}>
          {isDE ? "Zurück zur Startseite" : "Back to home"}
        </button>
      </div>
    );
  }

  return (
    <div className="page container" style={{ paddingTop: 48 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start" }}>
        <div style={{ position: "sticky", top: 96 }}>
          <div className="mono" style={{ color: "var(--terracotta)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 11 }}>
            {isDE ? "Maßanfertigung" : "Made-to-measure"}
          </div>
          <h1 className="serif" style={{ fontSize: 52, fontWeight: 400, lineHeight: 1.05, margin: "0 0 24px", letterSpacing: "-0.02em" }}>
            {isDE ? "Erzähl mir vom Stück, das du dir vorstellst." : "Tell me about the piece you're imagining."}
          </h1>
          <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 24 }}>
            {isDE
              ? "Taufkleid, Schul-Anzug, das Brautjungfern-Kleid für die kleine Schwester, ein Stück wie ein altes — das ich neu nähen soll. Schreib so frei wie du willst. Ich antworte persönlich."
              : "A christening gown, a school suit, the bridesmaid dress for a little sister, a piece like an old one you want me to remake. Write as freely as you like. I'll answer personally."}
          </p>
          <Placeholder label="custom · taufkleid · bone linen" aspectRatio="4/5" />
        </div>
        <div>
          <div style={{ display: "grid", gap: 20, padding: 32, background: "var(--paper)", borderRadius: 16, border: "1px dashed var(--line)" }}>
            <div>
              <label className="label">{isDE ? "Was soll's sein?" : "What kind of piece?"}</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(isDE
                  ? ["Taufkleid", "Anzug für Kinder", "Brautjungfern-Kleid", "Mantel", "Trageshirt", "Andere"]
                  : ["Christening gown", "Kid's suit", "Bridesmaid dress", "Coat", "Babywearing shirt", "Other"]
                ).map(k => (
                  <button key={k} className={`swatch ${data.kind === k ? "active" : ""}`} onClick={() => update("kind", k)}>{k}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">{isDE ? "Wann brauchst du's?" : "When do you need it?"}</label>
              <input className="input" type="text" placeholder={isDE ? "z.B. Anfang Juni" : "e.g. early June"} value={data.deadline} onChange={e => update("deadline", e.target.value)} />
            </div>
            <div>
              <label className="label">{isDE ? "Stoff-Wunsch (falls vorhanden)" : "Fabric preference (if any)"}</label>
              <input className="input" placeholder={isDE ? "z.B. weißes Bio-Leinen" : "e.g. white organic linen"} value={data.fabric} onChange={e => update("fabric", e.target.value)} />
            </div>
            <div>
              <label className="label">{isDE ? "Erzähl mir mehr" : "Tell me more"}</label>
              <textarea className="textarea" rows={6} placeholder={isDE ? "Schnitt, Anlass, Maße, was dir wichtig ist…" : "Cut, occasion, measurements, what matters to you…"} value={data.notes} onChange={e => update("notes", e.target.value)} />
            </div>
            <div>
              <label className="label">{isDE ? "Inspiration (Link oder Beschreibung)" : "Inspiration (link or description)"}</label>
              <input className="input" placeholder={isDE ? "Pinterest, alte Familienfotos, …" : "Pinterest, old family photos, …"} value={data.inspiration} onChange={e => update("inspiration", e.target.value)} />
            </div>
            <Stitch />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p className="mono" style={{ color: "var(--ink-3)", fontSize: 11, margin: 0 }}>
                {isDE ? "Antwort in 2–3 Tagen · unverbindlich" : "Reply in 2–3 days · no obligation"}
              </p>
              <button className="btn btn-primary" onClick={() => setStep(1)}>
                {isDE ? "Anfrage senden" : "Send request"} <Icon name="arrow" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { Checkout, Account, About, Custom });
