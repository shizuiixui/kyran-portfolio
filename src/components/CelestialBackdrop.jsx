import "./celestialBackdrop.css";

const STARS = [
  { x: 4, y: 8, size: 2.2, delay: 0.2, dur: 3.1, tone: "mustard", sparkle: false },
  { x: 11, y: 18, size: 2.8, delay: 1.4, dur: 4.2, tone: "cream", sparkle: true },
  { x: 18, y: 6, size: 1.8, delay: 0.7, dur: 2.8, tone: "muted", sparkle: false },
  { x: 24, y: 27, size: 2.0, delay: 2.1, dur: 3.6, tone: "cream", sparkle: false },
  { x: 31, y: 12, size: 2.4, delay: 0.4, dur: 4.5, tone: "mustard", sparkle: false },
  { x: 39, y: 22, size: 1.6, delay: 1.9, dur: 2.9, tone: "muted", sparkle: false },
  { x: 46, y: 7, size: 2.8, delay: 0.9, dur: 3.8, tone: "cream", sparkle: true },
  { x: 54, y: 16, size: 1.8, delay: 2.5, dur: 3.3, tone: "muted", sparkle: false },
  { x: 63, y: 9, size: 2.2, delay: 1.1, dur: 4.0, tone: "mustard", sparkle: false },
  { x: 71, y: 21, size: 2.0, delay: 0.3, dur: 3.2, tone: "cream", sparkle: false },
  { x: 79, y: 11, size: 2.6, delay: 1.7, dur: 4.4, tone: "mustard", sparkle: true },
  { x: 92, y: 24, size: 2.0, delay: 0.8, dur: 3.5, tone: "cream", sparkle: false },

  { x: 6, y: 39, size: 2.0, delay: 1.6, dur: 3.7, tone: "cream", sparkle: false },
  { x: 14, y: 48, size: 2.6, delay: 0.5, dur: 4.1, tone: "mustard", sparkle: true },
  { x: 22, y: 41, size: 1.7, delay: 2.3, dur: 2.7, tone: "muted", sparkle: false },
  { x: 34, y: 52, size: 2.1, delay: 1.0, dur: 3.9, tone: "cream", sparkle: false },
  { x: 48, y: 44, size: 1.8, delay: 2.8, dur: 3.4, tone: "muted", sparkle: false },
  { x: 61, y: 37, size: 2.3, delay: 0.6, dur: 4.3, tone: "mustard", sparkle: false },
  { x: 74, y: 49, size: 2.8, delay: 1.8, dur: 3.6, tone: "cream", sparkle: true },
  { x: 84, y: 38, size: 1.9, delay: 0.2, dur: 3.0, tone: "muted", sparkle: false },
  { x: 94, y: 46, size: 2.2, delay: 2.0, dur: 4.6, tone: "mustard", sparkle: false },

  { x: 8, y: 66, size: 2.2, delay: 0.9, dur: 3.4, tone: "mustard", sparkle: false },
  { x: 17, y: 74, size: 1.8, delay: 2.4, dur: 2.9, tone: "cream", sparkle: false },
  { x: 27, y: 63, size: 2.7, delay: 1.2, dur: 4.2, tone: "cream", sparkle: true },
  { x: 38, y: 78, size: 1.9, delay: 0.4, dur: 3.5, tone: "muted", sparkle: false },
  { x: 51, y: 69, size: 2.1, delay: 1.9, dur: 3.8, tone: "mustard", sparkle: false },
  { x: 65, y: 73, size: 1.7, delay: 0.7, dur: 3.1, tone: "muted", sparkle: false },
  { x: 77, y: 64, size: 2.3, delay: 2.6, dur: 4.0, tone: "cream", sparkle: false },
  { x: 88, y: 71, size: 2.8, delay: 1.3, dur: 3.7, tone: "mustard", sparkle: true },
  { x: 95, y: 61, size: 1.8, delay: 0.5, dur: 2.8, tone: "cream", sparkle: false },

  { x: 5, y: 88, size: 2.4, delay: 1.5, dur: 4.1, tone: "cream", sparkle: false },
  { x: 19, y: 93, size: 2.0, delay: 0.3, dur: 3.2, tone: "mustard", sparkle: false },
  { x: 35, y: 89, size: 1.8, delay: 2.2, dur: 3.6, tone: "muted", sparkle: false },
  { x: 56, y: 92, size: 2.6, delay: 1.0, dur: 4.4, tone: "cream", sparkle: true },
  { x: 73, y: 87, size: 2.0, delay: 2.7, dur: 3.3, tone: "mustard", sparkle: false },
  { x: 90, y: 91, size: 2.2, delay: 0.8, dur: 3.9, tone: "cream", sparkle: false },
];

const CelestialBackdrop = () => {
  return (
    <div className="celestial_backdrop" aria-hidden="true">
      {/* Upper-right Celestial Orb: Crescent Moon (Dark) ↔ Editorial Sun (Light) */}
      <div className="celestial_orb_slot">
        {/* Crescent Moon (Dark Mode) */}
        <div className="celestial_moon">
          <svg viewBox="0 0 110 110" width="92" height="92" fill="none">
            <circle
              cx="55"
              cy="55"
              r="46"
              className="moon_orbit"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <path
              className="moon_body"
              d="M66 22 A33 33 0 1 0 84 74 A25 25 0 1 1 66 22 Z"
            />
            <circle cx="44" cy="48" r="3.2" className="moon_crater" />
            <circle cx="52" cy="67" r="2.2" className="moon_crater" />
            <circle cx="38" cy="61" r="1.6" className="moon_crater" />
            <path
              className="moon_sparkle"
              d="M78 26 L79.5 30.5 L84 32 L79.5 33.5 L78 38 L76.5 33.5 L72 32 L76.5 30.5 Z"
            />
          </svg>
        </div>

        {/* Matte Editorial Sun (Light Mode) */}
        <div className="celestial_sun">
          <svg viewBox="0 0 110 110" width="92" height="92" fill="none">
            <circle
              cx="55"
              cy="55"
              r="46"
              className="sun_orbit"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <g className="sun_rays">
              <line x1="55" y1="14" x2="55" y2="23" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="55" y1="87" x2="55" y2="96" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="14" y1="55" x2="23" y2="55" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="87" y1="55" x2="96" y2="55" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="26" y1="26" x2="32.5" y2="32.5" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="77.5" y1="77.5" x2="84" y2="84" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="84" y1="26" x2="77.5" y2="32.5" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="32.5" y1="77.5" x2="26" y2="84" strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <circle cx="55" cy="55" r="22" className="sun_core" />
            <circle cx="55" cy="55" r="16" className="sun_inner_ring" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Blinking stars across the whole viewport (Dark Mode) */}
      <div className="celestial_stars_layer">
        {STARS.map((star, idx) =>
          star.sparkle ? (
            <svg
              key={idx}
              className={`celestial_star celestial_sparkle tone_${star.tone}`}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size * 3.6}px`,
                height: `${star.size * 3.6}px`,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.dur}s`,
              }}
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" />
            </svg>
          ) : (
            <span
              key={idx}
              className={`celestial_star celestial_dot tone_${star.tone}`}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.dur}s`,
              }}
            />
          )
        )}
      </div>
    </div>
  );
};

export default CelestialBackdrop;
