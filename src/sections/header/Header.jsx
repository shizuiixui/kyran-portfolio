import { useState, useEffect, useRef } from "react";
import "./header.css";

const DraggableSticker = ({ className, depth = 12, parallax, children }) => {
  const ref = useRef(null);
  const pos = useRef({ x: 0, y: 0, sx: 0, sy: 0, dragging: false });

  const onPointerDown = (e) => {
    const el = ref.current;
    if (!el) return;
    pos.current.dragging = true;
    pos.current.sx = e.clientX - pos.current.x;
    pos.current.sy = e.clientY - pos.current.y;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!pos.current.dragging || !ref.current) return;
    const x = e.clientX - pos.current.sx;
    const y = e.clientY - pos.current.sy;
    pos.current.x = x;
    pos.current.y = y;
    const tilt = Math.max(-14, Math.min(14, x * 0.06));
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
  };

  const onPointerUp = () => {
    pos.current.dragging = false;
  };

  const px = (parallax?.x || 0) * depth;
  const py = (parallax?.y || 0) * depth;

  return (
    <div
      className={`hero_sticker_anchor ${className}`}
      style={{
        transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`,
      }}
    >
      <div
        ref={ref}
        data-draggable
        className="hero_sticker"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {children}
      </div>
    </div>
  );
};

const Header = () => {
  const [phTime, setPhTime] = useState("");
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setPhTime(`PHT ${formatted}`);
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  const handleHeroMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleHeroMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("lenis-scroll-to", { detail: { target: "#contact" } })
    );
    window.dispatchEvent(new CustomEvent("focus-contact-form"));
  };

  return (
    <header
      id="header"
      ref={heroRef}
      className="hero_section"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      <div className="container hero_inner">
        {/* Center Poster Stage */}
        <div className="hero_stage fade-up">
          {/* Vector Bezier Curve & Anchor Nodes with Subtle Depth Parallax */}
          <svg
            className="hero_bezier_svg"
            viewBox="0 0 1000 380"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            style={{
              transform: `translate3d(${(-parallax.x * 10).toFixed(1)}px, ${(-parallax.y * 8).toFixed(1)}px, 0)`,
            }}
          >
            <path
              d="M -20 120 C 160 155, 210 315, 315 290 C 425 262, 310 55, 520 55 C 710 55, 765 245, 650 250 C 565 254, 595 160, 725 180 C 855 200, 910 305, 1020 275"
              stroke="var(--path-stroke)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <line
              x1="410"
              y1="55"
              x2="630"
              y2="55"
              stroke="var(--path-stroke)"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <rect
              x="515"
              y="50"
              width="10"
              height="10"
              fill="var(--bg)"
              stroke="var(--path-stroke)"
              strokeWidth="2"
            />
            <circle cx="410" cy="55" r="3.5" fill="var(--path-stroke)" />
            <circle cx="630" cy="55" r="3.5" fill="var(--path-stroke)" />
            <rect
              x="310"
              y="285"
              width="9"
              height="9"
              fill="var(--bg)"
              stroke="var(--path-stroke)"
              strokeWidth="2"
            />
            <rect
              x="720"
              y="175"
              width="9"
              height="9"
              fill="var(--bg)"
              stroke="var(--path-stroke)"
              strokeWidth="2"
            />
          </svg>

          {/* Gigantic Mixed-Type Editorial Headline */}
          <h1 className="hero_poster_title">
            <span className="poster_line">MOBILE APPS</span>
            <span className="poster_line">
              <span className="poster_italic">designed</span>
              <span> TO</span>
            </span>
            <span className="poster_line">
              <span>FEEL </span>
              <span className="poster_accent">RIGHT.</span>
            </span>
          </h1>

          {/* Draggable Matte Print-Shop Stickers with Parallax Depth */}
          <DraggableSticker className="sticker_tl" depth={18} parallax={parallax}>
            <div className="seal_badge">
              <svg
                className="seal_svg"
                viewBox="0 0 100 100"
                fill="var(--accent-1)"
                aria-hidden="true"
              >
                <path d="M50 2 L58 14 L72 8 L74 22 L89 22 L84 36 L98 43 L87 54 L96 67 L82 72 L84 86 L70 84 L65 98 L53 89 L43 99 L37 86 L23 90 L23 76 L9 74 L16 61 L4 52 L15 42 L8 29 L22 26 L21 12 L35 16 L41 3 Z" />
              </svg>
              <div className="seal_text seal_accent1">
                <strong>7+</strong>
                <span>Apps Built</span>
              </div>
            </div>
          </DraggableSticker>

          <DraggableSticker className="sticker_tr" depth={-14} parallax={parallax}>
            <div className="pill_sticker pill_mustard">Flutter + Figma</div>
          </DraggableSticker>

          <DraggableSticker className="sticker_bl" depth={14} parallax={parallax}>
            <div className="tag_sticker tag_coral">
              UI/UX &amp; Full-Stack Mobile
            </div>
          </DraggableSticker>

          <DraggableSticker className="sticker_br" depth={-18} parallax={parallax}>
            <div className="seal_badge seal_sm">
              <svg
                className="seal_svg"
                viewBox="0 0 100 100"
                fill="var(--text)"
                aria-hidden="true"
              >
                <path d="M50 4 L59 15 L73 10 L75 24 L89 26 L84 40 L96 49 L85 59 L90 73 L76 75 L74 89 L60 84 L51 96 L41 85 L27 90 L25 76 L11 74 L16 60 L4 51 L15 41 L10 27 L24 25 L26 11 L40 16 Z" />
              </svg>
              <div className="seal_text seal_inv">
                <strong>3 APKs</strong>
                <span>Live</span>
              </div>
            </div>
          </DraggableSticker>
        </div>

        {/* Bottom Studio Dock & Live Metadata */}
        <div className="hero_footer_bar fade-up">
          <div className="hero_meta">KYRAN GABRIEL — PANGASINAN, PH</div>

          <div className="hero_dock">
            <span className="dock_status">
              <span className="dock_dot" />
              Open for work
            </span>
            <a href="#portfolio" className="dock_primary">
              Selected Work
            </a>
            <a
              href="#contact"
              className="dock_link"
              onClick={handleContactClick}
            >
              Contact
            </a>
          </div>

          <div className="hero_meta hero_clock">{phTime || "PHT"}</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
