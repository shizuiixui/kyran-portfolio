import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa6";
import "./scrollToTop.css";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.dispatchEvent(
      new CustomEvent("lenis-scroll-to", { detail: { target: 0 } })
    );
  };

  return (
    <button
      type="button"
      className={`scroll_to_top ${isVisible ? "visible" : ""}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
    >
      <FaArrowUp />
    </button>
  );
};

export default ScrollToTop;
