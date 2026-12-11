import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Instagram,
  Check,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import "./App.css";

const TELEGRAM_USER = "sher_v1";
const TELEGRAM = `https://t.me/${TELEGRAM_USER}`;
const INSTAGRAM = "https://www.instagram.com/m.techmobi_surxondaryo/";
const PHONE = "+998 94 440 00 61";

const products = [
  {
    id: 1,
    brand: "APPLE",
    name: "iPhone 16 Pro Max",
    description: "Premium kamera · Pro dizayn",
    category: "Apple",
    model: "iphone",
    color: "silver",
    colorName: "Kumush",
    tag: "TOP TANLOV",
  },
  {
    id: 2,
    brand: "APPLE",
    name: "iPhone 16 Pro",
    description: "Kuchli kamera · Tezkor ishlash",
    category: "Apple",
    model: "iphone",
    color: "blue",
    colorName: "Ko‘k",
    tag: "PRO",
  },
  {
    id: 3,
    brand: "SAMSUNG",
    name: "Galaxy S25 Ultra",
    description: "Katta ekran · Premium imkoniyatlar",
    category: "Samsung",
    model: "samsung",
    color: "black",
    colorName: "Qora",
    tag: "FLAGMAN",
  },
  {
    id: 4,
    brand: "XIAOMI",
    name: "Redmi Note 14 Pro",
    description: "Yorqin ekran · Kundalik qulaylik",
    category: "Xiaomi",
    model: "redmi",
    color: "purple",
    colorName: "Binafsha",
    tag: "",
  },
  {
    id: 5,
    brand: "AKSESSUAR",
    name: "iPhone uchun qopqoq",
    description: "Silikon · MagSafe · Yumshoq ushlash",
    category: "Qopqoq",
    model: "case",
    color: "blue",
    colorName: "Ko‘k",
    tag: "YANGI",
  },
  {
    id: 6,
    brand: "AKSESSUAR",
    name: "Samsung uchun qopqoq",
    description: "Zarbadan himoya · Ingichka dizayn",
    category: "Qopqoq",
    model: "case",
    color: "black",
    colorName: "Qora",
    tag: "",
  },
  {
    id: 7,
    brand: "AKSESSUAR",
    name: "Tez zaryadlagich 65W",
    description: "USB-C · Tez zaryadlash",
    category: "Zaryadka",
    model: "charger",
    color: "silver",
    colorName: "Oq",
    tag: "TEZKOR",
  },
  {
    id: 8,
    brand: "AKSESSUAR",
    name: "Zaryadlagich 20W",
    description: "USB-C · Ixcham va yengil",
    category: "Zaryadka",
    model: "charger",
    color: "black",
    colorName: "Qora",
    tag: "",
  },
];

const BASE = import.meta.env.BASE_URL;

function Logo() {
  const [src, setSrc] = useState(`${BASE}logo.png`);

  return (
    <img
      className="logo-img"
      src={src}
      alt="M-TECH"
      onError={() =>
        setSrc((current) =>
          current.endsWith("logo.svg") ? current : `${BASE}logo.svg`
        )
      }
    />
  );
}

function AppleLogo() {
  return (
    <svg className="apple-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function AccessoryMock({ color, model, large }) {
  const className = `phone-mock acc-mock ${color} model-${model} ${
    large ? "phone-large" : ""
  }`;

  if (model === "case") {
    return (
      <div className={className}>
        <div className="phone-frame">
          <div className="phone-back">
            <div className="case-cut">
              <i className="c-lens c1" />
              <i className="c-lens c2" />
              <i className="c-lens c3" />
            </div>
            <span className="case-ring" />
            <span className="brand-word">MagSafe</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="brick">
        <span className="port" />
        <span className="watt">FAST</span>
        <small className="watt-sub">USB-C</small>
      </div>
    </div>
  );
}

function PhoneMock({
  color = "silver",
  large = false,
  model = "iphone",
  view = "back",
}) {
  if (model === "case" || model === "charger") {
    return <AccessoryMock color={color} model={model} large={large} />;
  }

  const className = `phone-mock ${color} model-${model} view-${view} ${
    large ? "phone-large" : ""
  }`;

  if (view === "front") {
    return (
      <div className={className}>
        <div className="phone-frame">
          <div className="phone-screen">
            <span className="island" />
            <div className="screen-time">9:41</div>
            <div className="screen-sub">M-TECH</div>
            <span className="home-bar" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="phone-frame">
        <div className="phone-back">
          {model === "iphone" && (
            <>
              <div className="cam-plate">
                <i className="lens l1" />
                <i className="lens l2" />
                <i className="lens l3" />
                <b className="flash" />
                <b className="lidar" />
              </div>
              <AppleLogo />
            </>
          )}

          {model === "samsung" && (
            <>
              <i className="lens s1" />
              <i className="lens s2" />
              <i className="lens s3" />
              <b className="sdot sd1" />
              <b className="sdot sd2" />
              <span className="brand-word">SAMSUNG</span>
            </>
          )}

          {model === "redmi" && (
            <>
              <div className="rm-plate">
                <i className="lens r1" />
                <i className="lens r2" />
                <b className="rdot" />
              </div>
              <span className="brand-word">Redmi</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = document.querySelector(
      `[data-reveal="${className}-${delay}"]`
    );

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [className, delay]);

  return (
    <div
      data-reveal={`${className}-${delay}`}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const cartRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        activeCategory === "Barchasi" ||
        product.category === activeCategory;

      const searchMatch = (
        product.name + " " + product.brand
      )
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function goTo(id) {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function commitToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setBump(true);
    window.setTimeout(() => setBump(false), 600);

    setToast(`${product.name} savatga qo‘shildi`);
    window.setTimeout(() => setToast(""), 2200);
  }

  function addToCart(product, event) {
    const button = event?.currentTarget;
    const target = cartRef.current;
    const source =
      button?.closest(".product-card")?.querySelector(".phone-mock");

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!button || !target || !source || !document.body.animate || reduce) {
      commitToCart(product);
      return;
    }

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();

    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;
    const endX = to.left + to.width / 2;
    const endY = to.top + to.height / 2;

    const fly = document.createElement("div");
    fly.className = "fly-item";
    fly.style.left = `${startX}px`;
    fly.style.top = `${startY}px`;

    const clone = source.cloneNode(true);
    clone.style.transform = "translate(-50%, -50%) rotate(-10deg) scale(.5)";
    clone.style.position = "absolute";
    clone.style.left = "0";
    clone.style.top = "0";
    fly.appendChild(clone);
    document.body.appendChild(fly);

    const dx = endX - startX;
    const dy = endY - startY;

    const animation = fly.animate(
      [
        { transform: "translate(0px, 0px) scale(1)", opacity: 1, offset: 0 },
        {
          transform: `translate(${dx * 0.25}px, ${dy * 0.25 - 90}px) scale(.75)`,
          opacity: 1,
          offset: 0.4,
        },
        {
          transform: `translate(${dx}px, ${dy}px) scale(.08)`,
          opacity: 0.4,
          offset: 1,
        },
      ],
      { duration: 750, easing: "cubic-bezier(.5, 0, .75, .4)" }
    );

    animation.onfinish = () => {
      fly.remove();
      commitToCart(product);
    };
  }

  function changeQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  function buildOrderText() {
    const lines = cart.map(
      (item, index) =>
        `${index + 1}) ${item.name}\n` +
        `   Brend: ${item.brand}\n` +
        `   Rang: ${item.colorName}\n` +
        `   Ma’lumot: ${item.description}\n` +
        `   Soni: ${item.quantity} dona`
    );

    return (
      "Assalomu alaykum! M-TECH saytidan buyurtma:\n\n" +
      lines.join("\n\n") +
      `\n\nJami: ${totalItems} dona\n` +
      "Narxi va mavjudligini aytib bersangiz, kelishib olamiz."
    );
  }

  const orderUrl = `${TELEGRAM}?text=${encodeURIComponent(
    buildOrderText()
  )}`;

  function clearCart() {
    setCart([]);
  }

  function afterOrder() {
    window.setTimeout(() => {
      setCart([]);
      setCartOpen(false);
      setToast("Telegram chat ochildi — xabarni yuboring");
      window.setTimeout(() => setToast(""), 3200);
    }, 500);
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <Sparkles size={14} />
        <span>M-TECH SMARTFONLAR MARKAZI</span>
        <span className="announcement-divider">•</span>
        <span>JARQO‘RG‘ON</span>
      </div>

      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <a
          href="#top"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            goTo("top");
          }}
        >
          <span className="brand-mark">
            <Logo />
          </span>
          <span className="brand-text">
            M-TECH
            <small>SMARTFONLAR MARKAZI</small>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <button onClick={() => goTo("top")}>Bosh sahifa</button>
          <button onClick={() => goTo("catalog")}>Telefonlar</button>
          <button onClick={() => goTo("advantages")}>Afzalliklar</button>
          <button onClick={() => goTo("contact")}>Aloqa</button>
        </nav>

        <div className="nav-actions">
          <button
            ref={cartRef}
            className={`cart-button ${bump ? "cart-bump" : ""}`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={19} />
            <span>Savat</span>
            <b>{totalItems}</b>
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menyuni ochish"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              M-TECH · JARQO‘RG‘ON
            </div>

            <h1>
              Texnologiya
              <br />
              <span>sizga yaqin.</span>
            </h1>

            <p>
              iPhone va boshqa smartfonlar. O‘zingizga mos
              telefonni tanlang, narxi va mavjudligini bizdan
              aniqlang.
            </p>

            <div className="hero-buttons">
              <button
                className="button-primary"
                onClick={() => goTo("catalog")}
              >
                Telefonlarni ko‘rish
                <ArrowRight size={18} />
              </button>

              <a
                className="button-ghost"
                href={TELEGRAM}
                target="_blank"
                rel="noreferrer"
              >
                Telegram
                <ArrowUpRight size={17} />
              </a>
            </div>

            <a
              className="insta-link"
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              <span className="proof-icon">
                <Instagram size={22} />
              </span>

              <span className="insta-text">
                <strong>Instagram sahifamiz</strong>
                <small>@m.techmobi_surxondaryo</small>
              </span>

              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="hero-chip chip-top">
              <Camera size={20} />
              <span>
                <b>Pro kamera</b>
                <small>Uch kamerali dizayn</small>
              </span>
            </div>

            <div className="hero-phones">
              <div className="hero-phone">
                <PhoneMock color="silver" model="iphone" large />
              </div>

              <div className="hero-phone hero-phone-front">
                <PhoneMock
                  color="silver"
                  model="iphone"
                  view="front"
                  large
                />
              </div>
            </div>

            <div className="hero-chip chip-bottom">
              <Zap size={20} />
              <span>
                <b>Premium dizayn</b>
                <small>Smartfonlar markazi</small>
              </span>
            </div>

            <div className="visual-label">
              M-TECH <span>/</span> SMARTPHONE STORE
            </div>
          </div>

          <button
            className="scroll-cue"
            onClick={() => goTo("advantages")}
          >
            PASTGA AYLANING
            <ArrowDown size={16} />
          </button>
        </section>

        <section className="ticker">
          <div className="ticker-track">
            {[1, 2].map((item) => (
              <div className="ticker-set" key={item}>
                <span>SMARTFONLAR</span>
                <i>✳</i>
                <span>IPHONE</span>
                <i>✳</i>
                <span>AKSESSUARLAR</span>
                <i>✳</i>
                <span>M-TECH JARQO‘RG‘ON</span>
                <i>✳</i>
              </div>
            ))}
          </div>
        </section>

        <section
          className="advantages section-pad"
          id="advantages"
        >
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">
                <span className="eyebrow-dot" />
                M-TECH AFZALLIKLARI
              </div>

              <h2>
                Telefon tanlash
                <br />
                <em>endi osonroq.</em>
              </h2>
            </div>

            <p>
              Kerakli modelni tanlang. Narx, rang va mavjudligi
              bo‘yicha do‘kon bilan to‘g‘ridan-to‘g‘ri bog‘laning.
            </p>
          </Reveal>

          <div className="feature-grid">
            <Reveal className="feature-card feature-one" delay={80}>
              <span className="feature-number">01 / TANLOV</span>
              <div className="feature-graphic camera-graphic">
                <div className="graphic-lens" />
                <div className="graphic-lens small-lens" />
                <div className="graphic-lens small-lens second-lens" />
              </div>
              <div className="feature-copy">
                <Smartphone size={23} />
                <h3>Turli smartfonlar.</h3>
                <p>
                  O‘zingizga mos model va xotira hajmini tanlang.
                </p>
              </div>
            </Reveal>

            <Reveal className="feature-card feature-two" delay={160}>
              <span className="feature-number">02 / MASLAHAT</span>
              <div className="feature-orb">
                <Logo />
              </div>
              <div className="feature-copy">
                <Zap size={23} />
                <h3>Sizga mos yechim.</h3>
                <p>
                  Telefon tanlash bo‘yicha do‘kondan ma’lumot oling.
                </p>
              </div>
            </Reveal>

            <Reveal className="feature-card feature-three" delay={240}>
              <span className="feature-number">03 / ALOQA</span>
              <div className="feature-mini-phone">
                <PhoneMock color="purple" model="redmi" />
              </div>
              <div className="feature-copy">
                <ShieldCheck size={23} />
                <h3>Bevosita bog‘laning.</h3>
                <p>
                  Telegram yoki telefon orqali murojaat qiling.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="catalog section-pad" id="catalog">
          <div className="catalog-top">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                M-TECH VITRINASI
              </div>

              <h2>
                Smartfonlar<span>.</span>
              </h2>

              <p>
                Namunaviy modellar. Narx va mavjudligini do‘kondan
                so‘rang.
              </p>
            </div>

            <div className="catalog-tools">
              <label className="search-box">
                <Search size={17} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Qidirish..."
                />
              </label>

              <div className="filters">
                {["Barchasi", "Apple", "Samsung", "Xiaomi", "Qopqoq", "Zaryadka"].map(
                  (category) => (
                    <button
                      key={category}
                      className={
                        activeCategory === category
                          ? "filter-active"
                          : ""
                      }
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <Reveal
                className="product-card"
                delay={index * 80}
                key={product.id}
              >
                <div className={`product-art art-${product.color}`}>
                  {product.tag && (
                    <span className="product-tag">{product.tag}</span>
                  )}

                  <span className="product-number">
                    0{index + 1}
                  </span>

                  <PhoneMock color={product.color} model={product.model} />
                </div>

                <div className="product-info">
                  <div className="product-brand">
                    {product.brand}
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <div>
                      <strong>Narxni so‘rang</strong>
                      <small>Mavjudligini aniqlang</small>
                    </div>

                    <button
                      className="add-button"
                      onClick={(event) => addToCart(product, event)}
                      aria-label="Savatga qo‘shish"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              Bu qidiruv bo‘yicha hech narsa topilmadi.
            </div>
          )}

          <div className="catalog-note">
            <ShieldCheck size={17} />
            Model, rang va narxni M-Tech bilan aniqlashtiring.
          </div>
        </section>

        <section className="banner-section">
          <div className="banner-glow" />

          <div className="banner-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              M-TECH BILAN BOG‘LANING
            </div>

            <h2>
              O‘zingizga mos
              <br />
              <span>smartfonni toping.</span>
            </h2>

            <p>
              Telefonlar bo‘yicha narx va mavjudlikni Telegram
              orqali so‘rang.
            </p>

            <a
              className="button-primary"
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
            >
              Telegramga o‘tish
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="banner-phone">
            <PhoneMock color="silver" model="iphone" large />
          </div>

          <div className="banner-star">✳</div>
        </section>

        <section className="contact section-pad" id="contact">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-dot" />
              BIZNING MANZIL
            </div>

            <h2>
              M-TECH
              <br />
              <em>Jarqo‘rg‘on.</em>
            </h2>
          </div>

          <div className="contact-right">
            <p>
              Do‘kon manzili: Jarqo‘rg‘on Dehqon bozori
              ro‘parasida. Telefonlar va boshqa ma’lumotlar uchun
              biz bilan bog‘laning.
            </p>

            <a
              className="contact-link"
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
            >
              t.me/sher_v1
              <ArrowUpRight size={19} />
            </a>

            <a
              className="contact-link"
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              Instagram: m.techmobi_surxondaryo
              <ArrowUpRight size={19} />
            </a>

            <a className="phone-link" href={`tel:${PHONE}`}>
              {PHONE}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#top" className="brand footer-brand">
          <span className="brand-mark">
            <Logo />
          </span>
          <span className="brand-text">
            M-TECH
            <small>SMARTFONLAR MARKAZI</small>
          </span>
        </a>

        <span>
          © 2026 M-TECH. Barcha huquqlar himoyalangan.
        </span>

        <button onClick={() => goTo("top")}>
          Yuqoriga
          <ArrowUpRight size={16} />
        </button>
      </footer>

      {cartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-head">
              <div>
                <span className="eyebrow dark-eyebrow">
                  SIZNING SAVATINGIZ
                </span>
                <h2>
                  Savat ({totalItems})
                </h2>
              </div>

              <button
                className="close-drawer"
                onClick={() => setCartOpen(false)}
                aria-label="Savatni yopish"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag size={36} />
                <h3>Savat hozircha bo‘sh</h3>
                <p>
                  Vitrinadan o‘zingizga yoqqan telefonni qo‘shing.
                </p>

                <button
                  className="button-primary"
                  onClick={() => {
                    setCartOpen(false);
                    goTo("catalog");
                  }}
                >
                  Telefonlarni ko‘rish
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-thumb art-${item.color}`}>
                        <PhoneMock color={item.color} model={item.model} />
                      </div>

                      <div className="cart-item-info">
                        <b>{item.name}</b>
                        <small>Narxni do‘kondan aniqlang</small>

                        <div className="qty-control">
                          <button
                            onClick={() =>
                              changeQuantity(item.id, -1)
                            }
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(item.id, 1)
                            }
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="O‘chirish"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Tanlangan telefonlar</span>
                  <strong>{totalItems} dona</strong>
                </div>

                <a
                  className="checkout-button"
                  href={orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={afterOrder}
                >
                  Telegramda buyurtma berish
                  <ArrowRight size={18} />
                </a>

                <button className="clear-cart" onClick={clearCart}>
                  <Trash2 size={15} />
                  Hammasini o‘chirish
                </button>

                <p className="checkout-hint">
                  Telegram chat ochiladi va xabar tayyor bo‘ladi:
                  model, rang va soni yozilgan. “Yuborish”ni
                  bosing, narxni esa sotuvchi bilan kelishib
                  olasiz.
                </p>
              </>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}
