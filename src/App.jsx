import React, { useEffect, useId, useMemo, useRef, useState } from "react";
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
  MapPin,
  Navigation,
  Phone as PhoneIcon,
  Zap,
} from "lucide-react";
import "./App.css";

const TELEGRAM_USER = "sher_v1";
const TELEGRAM = `https://t.me/${TELEGRAM_USER}`;
const INSTAGRAM = "https://www.instagram.com/m.techmobi_surxondaryo/";
const PHONE = "+998 94 440 00 61";

// Filiallar. Yangi filial qo‘shish uchun { id: 2, soon: true } o‘rniga
// pastdagi 1-filial kabi to‘liq obyekt yozing.
const BRANCHES = [
  {
    id: 1,
    name: "M-TECH Jarqo‘rg‘on",
    address: "Jarqo‘rg‘on Dehqon bozori ro‘parasida",
    phone: PHONE,
    mapQuery: "Jarqo'rg'on Dehqon bozori, Surxondaryo",
  },
  { id: 2, soon: true },
  { id: 3, soon: true },
  { id: 4, soon: true },
  { id: 5, soon: true },
];

const mapEmbedUrl = (branch) =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    branch.mapQuery
  )}&hl=uz&z=16&output=embed`;

const mapOpenUrl = (branch) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    branch.mapQuery
  )}`;

const products = [
  // Haqiqiy rasm qo‘shish: rasmni public/products/ papkasiga tashlang va
  // pastdagi mahsulotga  photo: "products/fayl-nomi.png"  qatorini yozing.
  {
    id: 1,
    brand: "APPLE",
    name: "iPhone 16 Pro Max",
    description: "Titan korpus · Pro kamera",
    category: "Apple",
    model: "iphone",
    color: "natural",
    colorName: "Natural titan",
    tag: "TOP TANLOV",
  },
  {
    id: 2,
    brand: "APPLE",
    name: "iPhone 16 Pro",
    description: "Kuchli kamera · Tezkor ishlash",
    category: "Apple",
    model: "iphone",
    color: "desert",
    colorName: "Desert titan",
    tag: "PRO",
  },
  {
    id: 3,
    brand: "SAMSUNG",
    name: "Galaxy S25 Ultra",
    description: "Katta ekran · Kuchli kamera tizimi",
    category: "Samsung",
    model: "samsung",
    photo: "products/galaxy-s25-ultra.png",
    color: "black",
    colorName: "Titan qora",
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
    colorName: "Coral binafsha",
    tag: "",
  },
  {
    id: 5,
    brand: "APPLE · G‘ILOF",
    name: "iPhone 16 Pro Max g‘ilofi",
    description: "Silikon · MagSafe · Aynan shu model uchun",
    category: "G‘ilof",
    model: "case",
    fit: "iphone",
    color: "stone",
    colorName: "Kulrang (Stone)",
    tag: "YANGI",
  },
  {
    id: 6,
    brand: "APPLE · G‘ILOF",
    name: "iPhone 16 Pro g‘ilofi",
    description: "Silikon · MagSafe · Aynan shu model uchun",
    category: "G‘ilof",
    model: "case",
    fit: "iphone",
    color: "navy",
    colorName: "To‘q ko‘k (Navy)",
    tag: "",
  },
  {
    id: 7,
    brand: "SAMSUNG · G‘ILOF",
    name: "Galaxy S25 Ultra g‘ilofi",
    description: "Zarbadan himoya · S25 Ultra kamerasiga mos",
    category: "G‘ilof",
    model: "case",
    fit: "samsung",
    color: "black",
    colorName: "Qora",
    tag: "",
  },
  {
    id: 8,
    brand: "XIAOMI · G‘ILOF",
    name: "Redmi Note 14 Pro g‘ilofi",
    description: "Yumshoq silikon · Aynan shu model uchun",
    category: "G‘ilof",
    model: "case",
    fit: "redmi",
    color: "lavender",
    colorName: "Binafsha",
    tag: "",
  },
  {
    id: 9,
    brand: "APPLE · ZARYADKA",
    name: "Apple 20W USB-C adapter",
    description: "iPhone uchun tez zaryadlash",
    category: "Zaryadka",
    model: "charger",
    fit: "apple",
    color: "white",
    colorName: "Oq",
    tag: "TEZKOR",
  },
  {
    id: 10,
    brand: "SAMSUNG · ZARYADKA",
    name: "Samsung 45W adapter",
    description: "Super Fast Charging · USB-C",
    category: "Zaryadka",
    model: "charger",
    fit: "samsung",
    color: "black",
    colorName: "Qora",
    tag: "",
  },
  {
    id: 11,
    brand: "XIAOMI · ZARYADKA",
    name: "Xiaomi 67W adapter",
    description: "Turbo zaryadlash · USB-C",
    category: "Zaryadka",
    model: "charger",
    fit: "xiaomi",
    color: "white",
    colorName: "Oq",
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

function PhoneMock({
  color = "silver",
  large = false,
  model = "iphone",
  view = "back",
}) {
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

const PALETTE = {
  natural: {
    frame: ["#e6e2d9", "#9a958b", "#d6d1c7", "#6c675e"],
    back: ["#dcd7cd", "#b3ada1", "#c8c2b7"],
    plate: ["#e6e2d9", "#bcb6aa"],
    ink: "#6c675c",
  },
  desert: {
    frame: ["#ecdccb", "#a58e79", "#dfcab5", "#7a6554"],
    back: ["#dcc5af", "#b99d85", "#cfb59e"],
    plate: ["#e7d4c1", "#bba38c"],
    ink: "#7a6350",
  },
  black: {
    frame: ["#80838a", "#2a2c31", "#6d7077", "#17181c"],
    back: ["#3b3e45", "#16171b", "#2a2c32"],
    plate: ["#474a52", "#1a1c21"],
    ink: "#aeb2ba",
  },
  purple: {
    frame: ["#dccdf7", "#7d66b0", "#cebaf0", "#54428a"],
    back: ["#cdb6f3", "#8468c6", "#b8a0e9"],
    plate: ["#2b2540", "#0e0c18"],
    ink: "#4e3f7c",
  },
  stone: {
    frame: ["#bdbcb6", "#8d8c86", "#adaca6", "#74736d"],
    back: ["#b4b3ac", "#8b8a85", "#a2a19b"],
    ink: "#6d6c67",
  },
  navy: {
    frame: ["#4c5b84", "#27355a", "#3f4e77", "#1c2742"],
    back: ["#41507c", "#222f52", "#35446e"],
    ink: "#8d9cc7",
  },
  lavender: {
    frame: ["#ded3f4", "#a58fd8", "#cfc0ee", "#8570bd"],
    back: ["#d4c7f2", "#a891dc", "#c2b2ea"],
    ink: "#7b66b3",
  },
  white: {
    frame: ["#ffffff", "#d9dce3", "#f3f4f7", "#c3c7d0"],
    back: ["#ffffff", "#dfe2e8", "#f1f3f6"],
    ink: "#8a8f9a",
  },
};

function GadgetDefs({ uid, pal }) {
  const [f1, f2, f3, f4] = pal.frame;
  const [b1, b2, b3] = pal.back;
  const [p1, p2] = pal.plate || [b1, b2];

  return (
    <defs>
      <linearGradient id={`${uid}f`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={f1} />
        <stop offset=".3" stopColor={f2} />
        <stop offset=".6" stopColor={f3} />
        <stop offset="1" stopColor={f4} />
      </linearGradient>
      <linearGradient id={`${uid}b`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={b1} />
        <stop offset=".55" stopColor={b2} />
        <stop offset="1" stopColor={b3} />
      </linearGradient>
      <linearGradient id={`${uid}p`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={p1} />
        <stop offset="1" stopColor={p2} />
      </linearGradient>
      <linearGradient id={`${uid}s`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".4" />
        <stop offset=".42" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".2" />
      </linearGradient>
      <linearGradient id={`${uid}r`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f5f6f9" />
        <stop offset=".45" stopColor="#8b919d" />
        <stop offset=".7" stopColor="#dcdfe6" />
        <stop offset="1" stopColor="#5b616d" />
      </linearGradient>
      <linearGradient id={`${uid}k`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#e4e7ee" />
        <stop offset=".5" stopColor="#8f95a2" />
        <stop offset="1" stopColor="#c9ced8" />
      </linearGradient>
      <radialGradient id={`${uid}g`} cx=".38" cy=".32" r=".8">
        <stop offset="0" stopColor="#5a63a8" />
        <stop offset=".35" stopColor="#1c2144" />
        <stop offset=".75" stopColor="#07080f" />
      </radialGradient>
      <filter id={`${uid}x`} x="-30%" y="-80%" width="160%" height="260%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
  );
}

function Lens({ uid, cx, cy, r = 13 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2.6} fill="#000" opacity=".35" />
      <circle cx={cx} cy={cy} r={r + 1.4} fill={`url(#${uid}r)`} />
      <circle cx={cx} cy={cy} r={r - 1.6} fill="#0a0b10" />
      <circle cx={cx} cy={cy} r={r - 3} fill={`url(#${uid}g)`} />
      <circle
        cx={cx}
        cy={cy}
        r={r * 0.46}
        fill="none"
        stroke="#7482c8"
        strokeOpacity=".5"
        strokeWidth=".8"
      />
      <circle cx={cx} cy={cy} r={r * 0.2} fill="#06070c" />
      <ellipse
        cx={cx - r * 0.36}
        cy={cy - r * 0.42}
        rx={r * 0.3}
        ry={r * 0.15}
        fill="#fff"
        opacity=".5"
        transform={`rotate(-32 ${cx - r * 0.36} ${cy - r * 0.42})`}
      />
    </g>
  );
}

function caseHoles(style, props) {
  if (style === "samsung") {
    return (
      <>
        {[69, 105.5, 141].map((y) => (
          <circle key={y} cx="51" cy={y} r="17" {...props} />
        ))}
        <circle cx="84" cy="70" r="10.2" {...props} />
        <circle cx="84" cy="105" r="10.2" {...props} />
        <circle cx="84" cy="87.5" r="3.6" {...props} />
      </>
    );
  }

  if (style === "redmi") {
    return <rect x="40" y="58" width="52" height="112" rx="26" {...props} />;
  }

  return <rect x="38" y="56" width="82" height="82" rx="25" {...props} />;
}

function Gadget({ kind, style, color }) {
  const uid = useId().replace(/:/g, "");
  const pal = PALETTE[color] || PALETTE.black;
  const u = (name) => `url(#${uid}${name})`;
  const isCharger = kind === "charger";

  return (
    <svg
      className={`gadget gadget-${kind}`}
      viewBox={isCharger ? "0 0 200 260" : "0 0 200 400"}
      aria-hidden="true"
    >
      <GadgetDefs uid={uid} pal={pal} />

      {kind === "phone" && (
        <g>
          <ellipse
            cx="100"
            cy="366"
            rx="62"
            ry="9"
            fill="#000"
            opacity=".5"
            filter={u("x")}
          />

          {style === "iphone" && (
            <g>
              <rect x="26" y="102" width="4" height="12" rx="2" fill={pal.frame[1]} />
              <rect x="26" y="126" width="4" height="24" rx="2" fill={pal.frame[1]} />
              <rect x="26" y="158" width="4" height="24" rx="2" fill={pal.frame[1]} />
              <rect x="170" y="140" width="4" height="38" rx="2" fill={pal.frame[1]} />
              <rect x="170" y="262" width="4" height="24" rx="2" fill={pal.frame[1]} />
              <rect x="28" y="48" width="144" height="304" rx="27" fill={u("f")} />
              <rect x="28" y="48" width="144" height="304" rx="27" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth=".8" />
              <rect x="31.5" y="51.5" width="137" height="297" rx="24" fill={u("b")} />
              <rect x="31.5" y="51.5" width="137" height="297" rx="24" fill={u("s")} />
              <rect x="41" y="61" width="72" height="72" rx="20" fill="#000" opacity=".28" transform="translate(1.5 3)" />
              <rect x="41" y="61" width="72" height="72" rx="20" fill={u("p")} stroke="#fff" strokeOpacity=".5" strokeWidth=".9" />
              <Lens uid={uid} cx={60} cy={80} r={13.5} />
              <Lens uid={uid} cx={60} cy={114} r={13.5} />
              <Lens uid={uid} cx={94} cy={97} r={13.5} />
              <circle cx="98" cy="72" r="4.2" fill="#f4ead2" stroke="#8b919d" strokeWidth=".8" />
              <circle cx="100" cy="123" r="4.6" fill="#0b0c11" stroke="#6a707c" strokeWidth=".8" />
              <circle cx="82" cy="70" r="1.6" fill="#0b0c11" />
              <g transform="translate(82 202) scale(1.4)" fill={pal.ink} opacity=".72">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
              </g>
            </g>
          )}

          {style === "samsung" && (
            <g>
              <rect x="28" y="102" width="3" height="40" rx="1.5" fill={pal.frame[1]} />
              <rect x="169" y="132" width="3" height="40" rx="1.5" fill={pal.frame[1]} />
              <rect x="169" y="190" width="3" height="22" rx="1.5" fill={pal.frame[1]} />
              <rect x="30" y="44" width="140" height="312" rx="10" fill={u("f")} />
              <rect x="30" y="44" width="140" height="312" rx="10" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
              <rect x="33" y="47" width="134" height="306" rx="8" fill={u("b")} />
              <rect x="33" y="47" width="134" height="306" rx="8" fill={u("s")} />
              <Lens uid={uid} cx={54} cy={69} r={14} />
              <Lens uid={uid} cx={54} cy={105} r={14} />
              <Lens uid={uid} cx={54} cy={141} r={14} />
              <circle cx="85" cy="70" r="9" fill="#08090d" stroke="#5b616d" strokeWidth="2" />
              <circle cx="85" cy="105" r="9" fill="#08090d" stroke="#5b616d" strokeWidth="2" />
              <circle cx="85" cy="87.5" r="3.2" fill="#f4ead2" stroke="#8b919d" strokeWidth=".7" />
              <text
                x="100"
                y="326"
                textAnchor="middle"
                fontSize="9"
                letterSpacing="3"
                fontWeight="700"
                fontFamily="Space Grotesk, sans-serif"
                fill={pal.ink}
                opacity=".75"
              >
                SAMSUNG
              </text>
            </g>
          )}

          {style === "redmi" && (
            <g>
              <rect x="26" y="116" width="3" height="40" rx="1.5" fill={pal.frame[1]} />
              <rect x="171" y="130" width="3" height="42" rx="1.5" fill={pal.frame[1]} />
              <rect x="171" y="184" width="3" height="22" rx="1.5" fill={pal.frame[1]} />
              <rect x="28" y="46" width="144" height="308" rx="22" fill={u("f")} />
              <rect x="28" y="46" width="144" height="308" rx="22" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" />
              <rect x="31.5" y="49.5" width="137" height="301" rx="19" fill={u("b")} />
              <rect x="31.5" y="49.5" width="137" height="301" rx="19" fill={u("s")} />
              <rect x="40" y="60" width="54" height="112" rx="27" fill="#000" opacity=".3" transform="translate(1.5 3)" />
              <rect x="40" y="60" width="54" height="112" rx="27" fill={u("p")} stroke="#fff" strokeOpacity=".4" strokeWidth=".9" />
              <Lens uid={uid} cx={67} cy={88} r={16} />
              <Lens uid={uid} cx={67} cy={134} r={16} />
              <circle cx="67" cy="160" r="3.2" fill="#f4ead2" />
              <text
                x="100"
                y="330"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fontStyle="italic"
                fontFamily="Space Grotesk, sans-serif"
                fill={pal.ink}
                opacity=".7"
              >
                Redmi
              </text>
            </g>
          )}
        </g>
      )}

      {kind === "case" && (
        <g>
          <ellipse cx="100" cy="368" rx="64" ry="9" fill="#000" opacity=".5" filter={u("x")} />
          <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="400">
            <rect width="200" height="400" fill="#fff" />
            <g fill="#000">{caseHoles(style, {})}</g>
          </mask>

          <g mask={u("m")}>
            <rect
              x="24"
              y="44"
              width="152"
              height="312"
              rx={style === "samsung" ? 14 : style === "redmi" ? 28 : 34}
              fill={u("b")}
            />
            <rect
              x="24"
              y="44"
              width="152"
              height="312"
              rx={style === "samsung" ? 14 : style === "redmi" ? 28 : 34}
              fill={u("s")}
            />
            <rect
              x="31"
              y="51"
              width="138"
              height="298"
              rx={style === "samsung" ? 9 : style === "redmi" ? 22 : 28}
              fill="none"
              stroke="#000"
              strokeOpacity=".16"
              strokeWidth="1.2"
            />
            <rect
              x="32"
              y="52"
              width="138"
              height="298"
              rx={style === "samsung" ? 9 : style === "redmi" ? 22 : 28}
              fill="none"
              stroke="#fff"
              strokeOpacity=".22"
              strokeWidth="1"
            />
          </g>

          {caseHoles(style, {
            fill: "none",
            stroke: "#000",
            strokeOpacity: ".5",
            strokeWidth: "2.4",
          })}
          {caseHoles(style, {
            fill: "none",
            stroke: "#fff",
            strokeOpacity: ".3",
            strokeWidth: ".8",
            transform: "translate(0 -1.6)",
          })}

          <rect x="21" y="100" width="4" height="14" rx="2" fill={pal.back[1]} />
          <rect x="21" y="126" width="4" height="26" rx="2" fill={pal.back[1]} />
          <rect x="175" y="140" width="4" height="40" rx="2" fill={pal.back[1]} />

          {style === "iphone" && (
            <g fill="none">
              <circle cx="100" cy="236" r="35" stroke="#000" strokeOpacity=".14" strokeWidth="2" />
              <circle cx="100" cy="236" r="35" stroke="#fff" strokeOpacity=".25" strokeWidth="1" transform="translate(0 -1)" />
            </g>
          )}
        </g>
      )}

      {kind === "charger" && (
        <g>
          <ellipse cx="100" cy="206" rx="52" ry="7" fill="#000" opacity=".5" filter={u("x")} />
          <rect x="75" y="160" width="11" height="42" rx="2" fill={u("k")} />
          <rect x="114" y="160" width="11" height="42" rx="2" fill={u("k")} />
          <rect x="75" y="160" width="11" height="42" rx="2" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth=".7" />
          <rect x="114" y="160" width="11" height="42" rx="2" fill="none" stroke="#000" strokeOpacity=".2" strokeWidth=".7" />

          <path
            d="M146 50 Q160 54 160 70 L160 148 Q160 162 146 166 Z"
            fill={style === "samsung" ? "#0d0e12" : "#b9bdc8"}
          />
          <rect x="50" y="42" width="98" height="124" rx="18" fill={u("b")} />
          <rect x="50" y="42" width="98" height="124" rx="18" fill={u("s")} />
          <rect x="50" y="42" width="98" height="124" rx="18" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" />
          <rect x="56" y="48" width="86" height="112" rx="14" fill="none" stroke="#000" strokeOpacity=".06" />

          <rect x="81" y="60" width="38" height="13" rx="6.5" fill="#14161b" />
          <rect x="87" y="64.5" width="26" height="4" rx="2" fill="#8d93a0" />

          {style === "apple" && (
            <text x="100" y="140" textAnchor="middle" fontSize="8" letterSpacing="2" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fill={pal.ink} opacity=".6">
              20W USB-C
            </text>
          )}

          {style === "samsung" && (
            <g fontFamily="Space Grotesk, sans-serif" fontWeight="700" textAnchor="middle">
              <text x="99" y="108" fontSize="8" letterSpacing="2.5" fill={pal.ink} opacity=".85">SAMSUNG</text>
              <text x="99" y="138" fontSize="22" fill={pal.ink}>45W</text>
            </g>
          )}

          {style === "xiaomi" && (
            <g fontFamily="Space Grotesk, sans-serif" fontWeight="700">
              <rect x="62" y="88" width="20" height="20" rx="5" fill="#ff6900" />
              <text x="72" y="102" textAnchor="middle" fontSize="10" fill="#fff">mi</text>
              <text x="99" y="142" textAnchor="middle" fontSize="22" fill={pal.ink}>67W</text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

function ProductVisual({ product }) {
  const [failed, setFailed] = useState(false);

  if (product.photo && !failed) {
    return (
      <img
        className="product-photo"
        src={`${BASE}${product.photo}`}
        alt={product.name}
        onError={() => setFailed(true)}
      />
    );
  }

  const kind =
    product.model === "case"
      ? "case"
      : product.model === "charger"
      ? "charger"
      : "phone";

  return (
    <Gadget
      kind={kind}
      style={product.fit || product.model}
      color={product.color}
    />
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
  const [activeBranch, setActiveBranch] = useState(0);
  const mapRef = useRef(null);
  const currentBranch = BRANCHES[activeBranch];

  function selectBranch(index) {
    if (BRANCHES[index].soon) return;
    setActiveBranch(index);
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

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
      button?.closest(".product-card")?.querySelector(".gadget, .product-photo");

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
    clone.style.animation = "none";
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
        <span>SURXONDARYO</span>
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
          <button onClick={() => goTo("branches")}>Filiallar</button>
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
              M-TECH · SURXONDARYO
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
                <span>M-TECH SURXONDARYO</span>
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
                  <PhoneMock color="purple" model="iphone" />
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
                {["Barchasi", "Apple", "Samsung", "Xiaomi", "G‘ilof", "Zaryadka"].map(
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
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ProductVisual product={product} />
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

        <section className="branches section-pad" id="branches">
          <Reveal className="branches-head">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                M-TECH FILIALLARI
              </div>
              <h2>
                Filiallarimiz<span>.</span>
              </h2>
            </div>
            <p>
              Surxondaryo viloyatidagi M-TECH filiallari. Sizga qulay
              filialni tanlang va xaritada ko‘ring.
            </p>
          </Reveal>

          <div className="branches-layout">
            <div className="branch-list">
              {BRANCHES.map((branch, index) => (
                <Reveal
                  className="branch-item"
                  delay={index * 80}
                  key={branch.id}
                >
                  <article
                    className={`branch-card ${
                      index === activeBranch && !branch.soon
                        ? "branch-active"
                        : ""
                    } ${branch.soon ? "branch-soon" : ""}`}
                    onClick={() => selectBranch(index)}
                  >
                    <div className="branch-top">
                      <span className="branch-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{branch.soon ? "Yangi filial" : branch.name}</h3>
                      {branch.soon && (
                        <span className="branch-badge">TEZ ORADA</span>
                      )}
                    </div>

                    <div className="branch-rows">
                      <div className="branch-row">
                        <MapPin size={16} />
                        <span>
                          {branch.soon
                            ? "Manzil tez orada qo‘shiladi"
                            : branch.address}
                        </span>
                      </div>
                      <div className="branch-row">
                        <PhoneIcon size={16} />
                        {branch.soon ? (
                          <span>Telefon tez orada qo‘shiladi</span>
                        ) : (
                          <a
                            href={`tel:${branch.phone.replace(/\s/g, "")}`}
                            onClick={(event) => event.stopPropagation()}
                          >
                            {branch.phone}
                          </a>
                        )}
                      </div>
                    </div>

                    {!branch.soon && (
                      <div className="branch-actions">
                        <button
                          className="branch-btn primary"
                          onClick={(event) => {
                            event.stopPropagation();
                            selectBranch(index);
                          }}
                        >
                          <MapPin size={15} />
                          Xaritada ko‘rish
                        </button>
                        <a
                          className="branch-btn"
                          href={mapOpenUrl(branch)}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <Navigation size={15} />
                          Yo‘nalish
                        </a>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="branch-map-wrap" delay={120}>
              <div className="branch-map" ref={mapRef}>
                <iframe
                  key={currentBranch.id}
                  title={`${currentBranch.name} xaritasi`}
                  src={mapEmbedUrl(currentBranch)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="branch-map-caption">
                  <span>
                    <b>{currentBranch.name}</b>
                    <small>{currentBranch.address}</small>
                  </span>
                  <a
                    className="branch-btn primary"
                    href={mapOpenUrl(currentBranch)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Google Maps
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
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
              <em>Surxondaryo.</em>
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
                        <ProductVisual product={item} />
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
                  <span>Tanlangan mahsulotlar</span>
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
