import { useState, useEffect } from "react";
import "./navbar.css";
import data from "./data";
import Logo from "../../assets/Logo.png";
import LogoDark from "../../assets/Logo_dark.png";
import { useTheme } from "../../context/ThemeContext";
import { IoSunnyOutline, IoMoonOutline, IoMenu, IoClose } from "react-icons/io5";

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [activeNav, setActiveNav] = useState("#header");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 140) {
        setActiveNav("#header");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveNav("#contact");
        return;
      }

      const sections = [
        { id: "header", link: "#header" },
        { id: "portfolio", link: "#portfolio" },
        { id: "about", link: "#about" },
        { id: "skills", link: "#skills" },
        { id: "contact", link: "#contact" },
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 160) {
            setActiveNav(section.link);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setIsMobileMenuOpen(false);
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("resize", onResize);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isMobileMenuOpen]);

  const handleContactClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveNav("#contact");
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    window.dispatchEvent(new CustomEvent("focus-contact-form"));
  };

  return (
    <div className="nav_shell">
      <nav id="navbar" className="nav_capsule" aria-label="Primary navigation">
        <a
          href="#header"
          className="nav_brand"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <img
            src={isDarkMode ? LogoDark : Logo}
            alt="Kyran Logo"
            className="nav_logo_img"
          />
          <span className="nav_brand_text">kyran.</span>
        </a>

        <ul className="nav_links">
          {data.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className={activeNav === item.link ? "active" : ""}
                onClick={() => setActiveNav(item.link)}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav_controls">
          <button
            type="button"
            className={`nav_icon_btn theme_toggle_btn ${
              isDarkMode ? "is-dark" : "is-light"
            }`}
            onClick={(e) => toggleTheme(e)}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={isDarkMode ? "Switch to Light Paper" : "Switch to Midnight Cobalt"}
          >
            <span className="theme_icon theme_icon_sun" aria-hidden="true">
              <IoSunnyOutline />
            </span>
            <span className="theme_icon theme_icon_moon" aria-hidden="true">
              <IoMoonOutline />
            </span>
          </button>

          <a
            href="#contact"
            className="nav_cta_pill"
            onClick={handleContactClick}
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            className="nav_icon_btn nav_mobile_btn"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <IoClose /> : <IoMenu />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="mobile_overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="mobile_sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile_sheet_header">
              <span className="section_eyebrow" style={{ marginBottom: 0 }}>
                Navigation
              </span>
              <button
                type="button"
                className="nav_icon_btn"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <IoClose />
              </button>
            </div>

            <ul className="mobile_sheet_links">
              <li>
                <a
                  href="#header"
                  onClick={() => {
                    setActiveNav("#header");
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Home
                </a>
              </li>
              {data.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className={activeNav === item.link ? "active" : ""}
                    onClick={() => {
                      setActiveNav(item.link);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="btn primary"
              style={{ width: "100%" }}
              onClick={handleContactClick}
            >
              Let&apos;s talk
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
