import { useState, useEffect, useCallback, useRef } from "react";

// ── Embla via CDN (loaded in index.html) – here we recreate core logic inline
// since we can't import npm in a single-file artifact we implement a
// lightweight Embla-style engine ourselves with the same API feel.

const SLIDES = [
  {
    id: 1,
    tag: "New Arrival",
    name: "Cloud Runner Pro",
    subtitle: "Lightweight Performance",
    price: "$289",
    colorway: "Cream / Ivory",
    bg: "#E8DFD0",
    accent: "#C4A882",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    badge: "SS25",
  },
  {
    id: 2,
    tag: "Bestseller",
    name: "Terra Luxe Low",
    subtitle: "Refined Everyday Wear",
    price: "$349",
    colorway: "Cognac / White",
    bg: "#2C2420",
    accent: "#C4956A",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
    badge: "FW24",
  },
  {
    id: 3,
    tag: "Limited Edition",
    name: "Axis Blanc",
    subtitle: "Street Meets Studio",
    price: "$415",
    colorway: "Triple White",
    bg: "#F0EDE8",
    accent: "#888070",
    image:
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80",
    badge: "ED",
  },
  {
    id: 4,
    tag: "Classic",
    name: "Midnight Drift",
    subtitle: "Tonal Stealth Build",
    price: "$325",
    colorway: "Obsidian / Slate",
    bg: "#1A1C22",
    accent: "#6B7FA3",
    image:
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
    badge: "PE",
  },
  {
    id: 5,
    tag: "Collaboration",
    name: "Dune Walker X",
    subtitle: "Desert Heritage Pack",
    price: "$475",
    colorway: "Sand / Rust",
    bg: "#C2A882",
    accent: "#7A5C3A",
    image:
      "https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=800&q=80",
    badge: "COL",
  },
];

function useEmblaLike(length) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [dir, setDir] = useState(1);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const go = useCallback(
    (next) => {
      if (animating) return;
      const d = next > current ? 1 : -1;
      setDir(d);
      setPrev(current);
      setCurrent(next);
      setAnimating(true);
      setTimeout(() => {
        setPrev(null);
        setAnimating(false);
      }, 680);
    },
    [current, animating],
  );

  const next = useCallback(
    () => go((current + 1) % length),
    [go, current, length],
  );
  const goTo = useCallback((i) => go(i), [go]);
  const back = useCallback(
    () => go((current - 1 + length) % length),
    [go, current, length],
  );

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [next]);

  const pause = () => clearInterval(timerRef.current);
  const resume = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  return { current, prev, dir, animating, next, back, goTo, pause, resume };
}

function SlidePanel({ slide, state }) {
  // state: "enter-right" | "enter-left" | "active" | "exit-right" | "exit-left" | "hidden"
  const transforms = {
    "enter-right": "translate(8%, 0) scale(0.96)",
    "enter-left": "translate(-8%, 0) scale(0.96)",
    active: "translate(0, 0) scale(1)",
    "exit-right": "translate(10%, 0) scale(0.94)",
    "exit-left": "translate(-10%, 0) scale(0.94)",
    hidden: "translate(0, 0) scale(0.9)",
  };
  const opacities = {
    "enter-right": 0,
    "enter-left": 0,
    active: 1,
    "exit-right": 0,
    "exit-left": 0,
    hidden: 0,
  };

  const isDark =
    slide.bg.startsWith("#1") ||
    slide.bg.startsWith("#2") ||
    slide.bg === "#C2A882";
  const textColor =
    slide.bg === "#2C2420" || slide.bg === "#1A1C22" ? "white" : "#1a1a1a";
  const mutedColor =
    slide.bg === "#2C2420" || slide.bg === "#1A1C22"
      ? "rgba(255,255,255,0.5)"
      : "rgba(0,0,0,0.4)";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: slide.bg,
        transform: transforms[state],
        opacity: opacities[state],
        transition:
          "transform 0.68s cubic-bezier(0.77,0,0.18,1), opacity 0.55s ease",
        pointerEvents: state === "active" ? "auto" : "none",
        willChange: "transform, opacity",
      }}
    >
      {/* Grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          pointerEvents: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          right: "-8%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "70%",
          paddingBottom: "70%",
          borderRadius: "50%",
          background: slide.accent,
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          padding: "0 7% 0 9%",
          gap: "4%",
        }}
      >
        {/* Left — copy */}
        <div style={{ zIndex: 2 }}>
          {/* Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 24,
              opacity: state === "active" ? 1 : 0,
              transform:
                state === "active" ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.5s 0.25s, transform 0.5s 0.25s",
            }}
          >
            <span
              style={{
                width: 28,
                height: 1.5,
                background: slide.accent,
                display: "block",
              }}
            />
            <span
              style={{
                fontSize: 11,
                fontFamily: "'DM Mono', 'Courier New', monospace",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: slide.accent,
                fontWeight: 500,
              }}
            >
              {slide.tag}
            </span>
          </div>

          {/* Name */}
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.8rem, 6vw, 5.2rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: textColor,
              marginBottom: 14,
              opacity: state === "active" ? 1 : 0,
              transform:
                state === "active" ? "translateY(0)" : "translateY(18px)",
              transition: "opacity 0.55s 0.32s, transform 0.55s 0.32s",
            }}
          >
            {slide.name}
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
              color: mutedColor,
              letterSpacing: "0.04em",
              marginBottom: 32,
              opacity: state === "active" ? 1 : 0,
              transform:
                state === "active" ? "translateY(0)" : "translateY(14px)",
              transition: "opacity 0.5s 0.38s, transform 0.5s 0.38s",
            }}
          >
            {slide.subtitle}
          </p>

          {/* Price + colorway */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              marginBottom: 40,
              opacity: state === "active" ? 1 : 0,
              transform:
                state === "active" ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.5s 0.44s, transform 0.5s 0.44s",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                color: textColor,
                letterSpacing: "-0.01em",
              }}
            >
              {slide.price}
            </span>
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: mutedColor,
              }}
            >
              {slide.colorway}
            </span>
          </div>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              opacity: state === "active" ? 1 : 0,
              transform:
                state === "active" ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.5s 0.5s, transform 0.5s 0.5s",
            }}
          >
            <button
              style={{
                padding: "14px 32px",
                background: textColor,
                color: slide.bg,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                borderRadius: 3,
              }}
            >
              Shop Now →
            </button>
            <button
              style={{
                padding: "14px 24px",
                background: "transparent",
                color: textColor,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                border: `1.5px solid ${textColor}`,
                opacity: 0.5,
                cursor: "pointer",
                borderRadius: 3,
              }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* Right — shoe image */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            height: "100%",
            zIndex: 2,
          }}
        >
          {/* Badge */}
          <div
            style={{
              position: "absolute",
              top: "14%",
              right: "6%",
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: slide.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'DM Mono', monospace",
              fontSize: 9,
              letterSpacing: "0.14em",
              color: "white",
              fontWeight: 600,
              opacity: state === "active" ? 1 : 0,
              transition: "opacity 0.4s 0.6s",
            }}
          >
            {slide.badge}
          </div>

          <img
            src={slide.image}
            alt={slide.name}
            style={{
              maxWidth: "88%",
              maxHeight: "72%",
              objectFit: "contain",
              filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.22))",
              transform:
                state === "active"
                  ? "translateY(0) rotate(-6deg)"
                  : "translateY(30px) rotate(-3deg)",
              opacity: state === "active" ? 1 : 0,
              transition:
                "transform 0.75s cubic-bezier(0.34,1.4,0.64,1) 0.15s, opacity 0.5s 0.15s",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ShoeCarousel() {
  const { current, prev, dir, animating, next, back, goTo, pause, resume } =
    useEmblaLike(SLIDES.length);
  const [hovered, setHovered] = useState(false);

  const getState = (i) => {
    if (i === current) return "active";
    if (i === prev && animating) return dir === 1 ? "exit-left" : "exit-right";
    return "hidden";
  };

  const slide = SLIDES[current];
  const isDark = slide.bg.startsWith("#1") || slide.bg.startsWith("#2");
  const textColor = isDark ? "white" : "#1a1a1a";
  const mutedColor = isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.3)";

  return (
    <>
      {/* Google fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #111; }
        button:focus { outline: none; }
        button:hover { filter: brightness(1.07); }
      `}</style>

      {/* ── Navbar ── */}
      <nav
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 6%",
          background: "transparent",
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: textColor,
            transition: "color 0.5s",
          }}
        >
          SNIKEI
        </span>

        <div style={{ display: "flex", gap: 40 }}>
          {["Categories", "Shop", "About", "Blog", "Contact"].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                letterSpacing: "0.04em",
                color: textColor,
                textDecoration: "none",
                opacity: 0.75,
                transition: "color 0.5s, opacity 0.2s",
              }}
            >
              {l}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          {["⌕", "♡", "⊙"].map((icon, i) => (
            <button
              key={i}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 18,
                color: textColor,
                opacity: 0.75,
                transition: "color 0.5s",
              }}
            >
              {icon}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Main Carousel ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          background: "#111",
          fontFamily: "'DM Sans', sans-serif",
          userSelect: "none",
        }}
        onMouseEnter={() => {
          setHovered(true);
          pause();
        }}
        onMouseLeave={() => {
          setHovered(false);
          resume();
        }}
      >
        {/* Slide layers */}
        {SLIDES.map((s, i) => (
          <SlidePanel key={s.id} slide={s} state={getState(i)} />
        ))}

        {/* ── Bottom bar ── */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "0 6% 36px",
            pointerEvents: "none",
          }}
        >
          {/* Dot indicators */}
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              pointerEvents: "auto",
            }}
          >
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === current ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === current ? slide.accent : textColor,
                  opacity: i === current ? 1 : 0.3,
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition:
                    "width 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s, background 0.5s",
                }}
              />
            ))}
          </div>

          {/* Counter */}
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.1em",
              color: textColor,
              opacity: 0.5,
              transition: "color 0.5s",
            }}
          >
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(SLIDES.length).padStart(2, "0")}
          </div>
        </div>

        {/* ── Arrow buttons ── */}
        <button
          onClick={back}
          style={{
            position: "absolute",
            left: "3.5%",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 60,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: textColor,
            color: slide.bg,
            border: "none",
            cursor: "pointer",
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 0.9 : 0.35,
            transition: "opacity 0.3s, background 0.5s, color 0.5s",
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          ←
        </button>

        <button
          onClick={next}
          style={{
            position: "absolute",
            right: "3.5%",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 60,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: textColor,
            color: slide.bg,
            border: "none",
            cursor: "pointer",
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 0.9 : 0.35,
            transition: "opacity 0.3s, background 0.5s, color 0.5s",
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          →
        </button>

        {/* ── Progress bar ── */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 2,
            background: "rgba(0,0,0,0.1)",
            zIndex: 70,
          }}
        >
          <div
            key={current}
            style={{
              height: "100%",
              background: slide.accent,
              animation: "progress 5s linear forwards",
              transformOrigin: "left",
            }}
          />
        </div>

        <style>{`
          @keyframes progress {
            from { width: 0% }
            to   { width: 100% }
          }
        `}</style>
      </div>
    </>
  );
}
