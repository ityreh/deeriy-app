// === Main app ===
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "paper",
  "density": "cozy",
  "heroVariant": "split",
  "cardStyle": "classic",
  "wordmark": "default"
}/*EDITMODE-END*/;

const PALETTES = {
  paper: { paper: "#FAF6F0", paper2: "#F2EBDF", paper3: "#E8DFCD", ink: "#2B2A26", line: "#D9CFB9" },
  fog:   { paper: "#F4F4F1", paper2: "#E8E8E2", paper3: "#DBDBD2", ink: "#1F2024", line: "#C9C9C0" },
  forest:{ paper: "#F1EFE6", paper2: "#E1E5D5", paper3: "#CFD7BD", ink: "#1F2820", line: "#B5BDA3" },
};

function App() {
  const [tweaks, setTweaks] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useState("en");
  const [route, setRoute] = useState({ name: "home" });
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState({ show: false, msg: "" });

  // Apply palette
  useEffect(() => {
    const p = PALETTES[tweaks.palette] || PALETTES.paper;
    const r = document.documentElement.style;
    r.setProperty("--paper", p.paper);
    r.setProperty("--paper-2", p.paper2);
    r.setProperty("--paper-3", p.paper3);
    r.setProperty("--ink", p.ink);
    r.setProperty("--line", p.line);
    document.body.dataset.density = tweaks.density;
  }, [tweaks.palette, tweaks.density]);

  useEffect(() => { window.scrollTo(0, 0); }, [route]);

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg }), 2200);
  };

  const addToCart = (item) => {
    setCart(prev => {
      const key = `${item.id}-${item.size}-${item.color}`;
      const exists = prev.find(p => `${p.id}-${p.size}-${p.color}` === key);
      if (exists) {
        return prev.map(p => `${p.id}-${p.size}-${p.color}` === key ? { ...p, qty: p.qty + item.qty } : p);
      }
      return [...prev, item];
    });
    setCartOpen(true);
    showToast(lang === "de" ? "Hinzugefügt" : "Added to basket");
  };
  const updateQty = (item, delta) => {
    setCart(prev => prev.map(p => p === item ? { ...p, qty: Math.max(1, p.qty + delta) } : p));
  };
  const removeItem = (item) => setCart(prev => prev.filter(p => p !== item));
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Header lang={lang} setLang={setLang} route={route} setRoute={setRoute} cartCount={cartCount} openCart={() => setCartOpen(true)} />
      <main>
        {route.name === "home" && <HomePage lang={lang} setRoute={setRoute} />}
        {route.name === "plp" && <PLP lang={lang} setRoute={setRoute} initialCat={route.cat} />}
        {route.name === "pdp" && <PDP lang={lang} setRoute={setRoute} productId={route.id} addToCart={addToCart} />}
        {route.name === "checkout" && <Checkout lang={lang} setRoute={setRoute} items={cart} clearCart={clearCart} />}
        {route.name === "account" && <Account lang={lang} setRoute={setRoute} />}
        {route.name === "about" && <About lang={lang} setRoute={setRoute} />}
        {route.name === "custom" && <Builder lang={lang} setRoute={setRoute} addToCart={addToCart} />}
        {route.name === "custom-request" && <Custom lang={lang} setRoute={setRoute} />}
      </main>
      <Footer lang={lang} setRoute={setRoute} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        lang={lang}
        updateQty={updateQty}
        removeItem={removeItem}
        setRoute={setRoute}
      />
      <Toast show={toast.show} msg={toast.msg} />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette">
          <TweakRadio label="Tone" value={tweaks.palette}
            onChange={v => setTweaks({ palette: v })}
            options={[
              { value: "paper", label: "Craft paper" },
              { value: "fog", label: "Linen fog" },
              { value: "forest", label: "Forest sage" },
            ]} />
        </TweakSection>
        <TweakSection title="Layout">
          <TweakRadio label="Density" value={tweaks.density}
            onChange={v => setTweaks({ density: v })}
            options={[{ value: "cozy", label: "Cozy" }, { value: "compact", label: "Compact" }]} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
