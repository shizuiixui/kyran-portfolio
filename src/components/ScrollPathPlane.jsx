import { useEffect, useRef } from "react";
import "./scrollPathPlane.css";

const ScrollPathPlane = ({ containerRef }) => {
  const svgRef = useRef(null);
  const guideRef = useRef(null);
  const activeRef = useRef(null);
  const riderRef = useRef(null);

  useEffect(() => {
    const wrap = containerRef?.current;
    const svg = svgRef.current;
    const guide = guideRef.current;
    const active = activeRef.current;
    const rider = riderRef.current;
    if (!wrap || !svg || !guide || !active || !rider) return;

    let totalLen = 1;
    let targetProgress = 0.05;
    let currentProgress = 0.05;
    let rafId = null;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const raw = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      targetProgress = 0.04 + raw * 0.96;
    };

    const buildPath = () => {
      const w = wrap.clientWidth;
      const h = wrap.scrollHeight;
      if (!w || !h) return;

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const leftX = Math.max(18, w * 0.045);
      const rightX = Math.min(w - 18, w * 0.955);
      const midX = w * 0.5;

      const d = [
        `M ${leftX} ${h * 0.045}`,
        `C ${w * 0.34} ${h * 0.08}, ${rightX} ${h * 0.13}, ${rightX} ${h * 0.23}`,
        `C ${rightX} ${h * 0.33}, ${leftX} ${h * 0.38}, ${leftX} ${h * 0.49}`,
        `C ${leftX} ${h * 0.61}, ${rightX} ${h * 0.66}, ${rightX} ${h * 0.77}`,
        `C ${rightX} ${h * 0.87}, ${midX} ${h * 0.91}, ${midX} ${h * 0.97}`,
      ].join(" ");

      guide.setAttribute("d", d);
      active.setAttribute("d", d);

      totalLen = active.getTotalLength() || 1;
      active.style.strokeDasharray = `${totalLen}`;
      updateScrollTarget();
    };

    const animate = () => {
      currentProgress += (targetProgress - currentProgress) * 0.1;
      const drawn = currentProgress * totalLen;
      active.style.strokeDashoffset = `${totalLen - drawn}`;

      const pt = active.getPointAtLength(drawn);
      const ptAhead = active.getPointAtLength(Math.min(totalLen, drawn + 4));
      const angle =
        (Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * 180) / Math.PI;

      rider.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`
      );

      rafId = requestAnimationFrame(animate);
    };

    buildPath();
    rafId = requestAnimationFrame(animate);

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", buildPath);

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => buildPath());
      resizeObserver.observe(wrap);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", buildPath);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [containerRef]);

  return (
    <svg
      ref={svgRef}
      className="scroll_path_svg"
      aria-hidden="true"
    >
      <path
        ref={guideRef}
        className="scroll_path_guide"
        fill="none"
      />
      <path
        ref={activeRef}
        className="scroll_path_active"
        fill="none"
      />
      <g ref={riderRef} className="scroll_path_plane">
        {/* Flickering exhaust flame */}
        <path
          className="rocket_flame"
          d="M -10 -2.6 L -21 0 L -10 2.6 Z"
          fill="var(--accent-3)"
        />
        {/* Fins */}
        <path
          d="M -8 -4.5 L -13 -9.5 L -3.5 -4.5 Z"
          fill="var(--accent-2)"
        />
        <path
          d="M -8 4.5 L -13 9.5 L -3.5 4.5 Z"
          fill="var(--accent-2)"
        />
        {/* Rocket body */}
        <path
          d="M -10 -4.5 L 4 -4.5 C 10 -4.5 14 -2 16 0 C 14 2 10 4.5 4 4.5 L -10 4.5 Z"
          fill="var(--text)"
          stroke="var(--bg)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Nosecone accent */}
        <path
          d="M 8 -3.6 C 12 -2.6 14.5 -1.3 16 0 C 14.5 1.3 12 2.6 8 3.6 Z"
          fill="var(--accent-2)"
        />
        {/* Porthole window */}
        <circle
          cx="1.5"
          cy="0"
          r="2.3"
          fill="var(--accent-1)"
          stroke="var(--bg)"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
};

export default ScrollPathPlane;
