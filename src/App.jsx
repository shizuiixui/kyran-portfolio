import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./sections/navbar/Navbar";
import Header from "./sections/header/Header";
import Portfolio from "./sections/portfolio/Portfolio";
import About from "./sections/about/About";
import Contact from "./sections/contact/Contact";
import Footer from "./sections/footer/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CustomCursor from "./components/CustomCursor";
import ScrollPathPlane from "./components/ScrollPathPlane";
import CelestialBackdrop from "./components/CelestialBackdrop";

const App = () => {
  const pageWrapRef = useRef(null);

  useEffect(() => {
    // Buttery momentum scrolling via Lenis
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    let animId;
    function raf(time) {
      lenis.raf(time);
      animId = requestAnimationFrame(raf);
    }
    animId = requestAnimationFrame(raf);

    // Intercept hash anchor links so clicks glide with Lenis momentum
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.25 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    // Custom event so ScrollToTop & buttons can glide via Lenis
    const handleLenisScrollTo = (e) => {
      const target = e.detail?.target ?? 0;
      if (typeof target === "number") {
        lenis.scrollTo(target, { duration: 1.3 });
      } else {
        const el = document.querySelector(target);
        if (el) lenis.scrollTo(el, { offset: -72, duration: 1.25 });
      }
    };
    window.addEventListener("lenis-scroll-to", handleLenisScrollTo);

    const handleLenisStop = () => lenis.stop();
    const handleLenisStart = () => lenis.start();
    window.addEventListener("lenis-stop", handleLenisStop);
    window.addEventListener("lenis-start", handleLenisStart);

    // Smooth scroll-triggered reveals with subtle stagger
    const revealEls = () => document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    const observeAll = () => {
      revealEls().forEach((el, idx) => {
        if (!el.classList.contains("is-visible")) {
          // Gentle stagger for sibling cards in grids
          if (el.classList.contains("work_card")) {
            el.style.transitionDelay = `${(idx % 2) * 90}ms`;
          }
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Re-observe newly rendered elements (e.g. when switching project filter tabs)
    const mutationObserver = new MutationObserver(() => observeAll());
    if (pageWrapRef.current) {
      mutationObserver.observe(pageWrapRef.current, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("lenis-scroll-to", handleLenisScrollTo);
      window.removeEventListener("lenis-stop", handleLenisStop);
      window.removeEventListener("lenis-start", handleLenisStart);
      observer.disconnect();
      mutationObserver.disconnect();
      lenis.destroy();
    };
  }, []);

  return (
    <main ref={pageWrapRef} className="page_wrap">
      <CelestialBackdrop />
      <CustomCursor />
      <ScrollPathPlane containerRef={pageWrapRef} />
      <Navbar />
      <Header />
      <div className="section_divider" />
      <Portfolio />
      <div className="section_divider" />
      <About />
      <div className="section_divider" />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
};

export default App;
