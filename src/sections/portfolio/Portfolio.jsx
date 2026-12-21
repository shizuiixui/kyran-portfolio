import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import "./portfolio.css";
import data from "./data";
import {
  IoClose,
  IoExpandOutline,
  IoDownloadOutline,
  IoOpenOutline,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";

const getProjectCategory = (item) => item.category || "mobile";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredProjects = data.filter((item) => {
    if (filter === "all") return true;
    return getProjectCategory(item) === filter;
  });

  const selectedProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.dispatchEvent(new CustomEvent("lenis-stop"));
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
      window.dispatchEvent(new CustomEvent("lenis-start"));
    }

    return () => {
      document.body.style.overflow = "unset";
      window.dispatchEvent(new CustomEvent("lenis-start"));
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, showPrev, showNext]);

  return (
    <section id="portfolio" className="work_section">
      <div className="container">
        <div className="work_header fade-up">
          <div>
            <div className="section_eyebrow">01 / Selected Work</div>
            <h2>Shipped Projects.</h2>
          </div>

          <div className="work_filters" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`work_filter_btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All ({data.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "mobile"}
              className={`work_filter_btn ${filter === "mobile" ? "active" : ""}`}
              onClick={() => setFilter("mobile")}
            >
              Mobile
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "web"}
              className={`work_filter_btn ${filter === "web" ? "active" : ""}`}
              onClick={() => setFilter("web")}
            >
              Web
            </button>
          </div>
        </div>

        <div className="work_grid">
          {filteredProjects.map((item, idx) => {
            const isWeb = getProjectCategory(item) === "web";
            return (
              <article key={item.id} className="work_card fade-up">
                <div
                  className={`work_stage ${isWeb ? "stage_web" : "stage_mobile"}`}
                  onClick={() => setSelectedIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  title="Click to preview design"
                >
                  <div className={`work_frame ${isWeb ? "frame_browser" : "frame_device"}`}>
                    {isWeb ? (
                      <div className="browser_bar" aria-hidden="true">
                        <span className="dot_red" />
                        <span className="dot_yellow" />
                        <span className="dot_neutral" />
                      </div>
                    ) : (
                      <div className="device_notch" aria-hidden="true" />
                    )}
                    <div className="work_img_box">
                      <img src={item.image} alt={item.title} loading="lazy" />
                    </div>
                  </div>

                  <div className="work_stage_overlay">
                    <IoExpandOutline />
                    <span>Preview</span>
                  </div>
                </div>

                <div className="work_body">
                  <div className="work_top_row">
                    <div>
                      <h3>{item.title}</h3>
                      <p className="work_meta">
                        {item.role} &mdash; {item.date}
                      </p>
                    </div>
                    {item.liveLink ? (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work_apk_badge"
                        title="Open live site"
                      >
                        <span>Live</span>
                        <IoOpenOutline />
                      </a>
                    ) : item.apkLink ? (
                      <a
                        href={item.apkLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="work_apk_badge"
                        title="Download APK"
                      >
                        <IoDownloadOutline />
                        <span>APK</span>
                      </a>
                    ) : item.status ? (
                      <span
                        className="work_status_badge"
                        title="Launching soon"
                      >
                        {item.status}
                      </span>
                    ) : (
                      <span className="work_type_badge">
                        {isWeb ? "Web" : "App"}
                      </span>
                    )}
                  </div>

                  <p className="work_desc">{item.description}</p>

                  {item.skills && (
                    <div className="work_pills">
                      {item.skills.map((skill, idx) => (
                        <span key={idx} className="work_pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Preview Modal rendered in a portal above all sections & navbar */}
      {selectedProject &&
        createPortal(
          <div
            className="lightbox_backdrop"
            data-lenis-prevent
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} preview`}
          >
            <div className="lightbox_card" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox_header">
                <div>
                  <h3>{selectedProject.title}</h3>
                  <p className="lightbox_subtitle">
                    {selectedProject.role} &middot; {selectedProject.date}
                  </p>
                </div>
                <div className="lightbox_actions">
                  <span className="lightbox_counter">
                    {selectedIndex + 1} / {filteredProjects.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox_nav_btn"
                    onClick={showPrev}
                    aria-label="Previous project"
                    title="Previous (Left arrow)"
                  >
                    <IoChevronBack />
                  </button>
                  <button
                    type="button"
                    className="lightbox_nav_btn"
                    onClick={showNext}
                    aria-label="Next project"
                    title="Next (Right arrow)"
                  >
                    <IoChevronForward />
                  </button>
                  <button
                    type="button"
                    className="lightbox_close_btn"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close preview"
                    title="Close (Esc)"
                  >
                    <IoClose />
                  </button>
                </div>
              </div>

              <div className="lightbox_image_container" data-lenis-prevent>
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <p className="lightbox_desc">{selectedProject.description}</p>

              <div className="lightbox_footer">
                <div className="work_pills">
                  {selectedProject.skills?.map((skill, idx) => (
                    <span key={idx} className="work_pill">
                      {skill}
                    </span>
                  ))}
                </div>
                {selectedProject.liveLink && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary"
                  >
                    <span>Visit Live Site</span>
                    <IoOpenOutline />
                  </a>
                )}
                {selectedProject.apkLink && (
                  <a
                    href={selectedProject.apkLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="btn primary"
                  >
                    <IoDownloadOutline />
                    <span>Download APK</span>
                  </a>
                )}
                {!selectedProject.liveLink &&
                  !selectedProject.apkLink &&
                  selectedProject.status && (
                    <span className="work_status_badge" title="Launching soon">
                      {selectedProject.status}
                    </span>
                  )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Portfolio;
