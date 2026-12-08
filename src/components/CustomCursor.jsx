import { useEffect, useState, useRef } from "react";
import "./customCursor.css";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const cursorRef = useRef(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    document.documentElement.classList.add("has-studio-cursor");

    const onMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setIsVisible(true);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      setIsHovered(
        !!target.closest(
          "a, button, input, textarea, [data-draggable], .work_card, .work_stage, [role='button']"
        )
      );
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.body.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-studio-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`studio_cursor ${isVisible ? "visible" : ""} ${
        isHovered ? "hovered" : ""
      } ${isClicked ? "clicked" : ""}`}
      aria-hidden="true"
    >
      <div className="multiplayer_tag_cursor">
        <svg
          className="cursor_plane_svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
        >
          {/* Main folded paper plane silhouette (nose tip at top-left click hotspot) */}
          <path
            className="cursor_plane_body"
            d="M2 2 L22 9.5 L13 13 L9.5 22 Z"
            stroke="var(--bg)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner wing fold shadow */}
          <path
            d="M2 2 L13 13 L9.5 22 Z"
            fill="var(--bg)"
            fillOpacity="0.22"
          />
          {/* Center fold crease */}
          <line
            x1="2.5"
            y1="2.5"
            x2="13"
            y2="13"
            stroke="var(--bg)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        <span className="multiplayer_pill">You</span>
      </div>
    </div>
  );
};

export default CustomCursor;
