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
        <path
          d="M14 0 L-10 -8.5 L-5 0 L-10 8.5 Z"
          fill="var(--path-stroke)"
          stroke="var(--bg)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line
          x1="-5"
          y1="0"
          x2="12"
          y2="0"
          stroke="var(--bg)"
          strokeWidth="1.25"
        />
      </g>
    </svg>
  );
};

export default ScrollPathPlane;
