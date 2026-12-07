import { useState } from "react";
import "./about.css";
import Picture from "../../assets/picture.jpg";
import {
  SiFlutter,
  SiDart,
  SiKotlin,
  SiFigma,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiCanva,
  SiSupabase,
  SiPostgresql,
  SiNodedotjs,
  SiMongodb,
  SiGit,
} from "react-icons/si";
import { MdHive } from "react-icons/md";

const TOOLKIT_ROWS = [
  {
    id: "row-1",
    dir: "left",
    items: [
      {
        name: "Flutter",
        tag: "Mobile",
        color: "#027DFD",
        ink: "#ffffff",
        icon: <SiFlutter />,
        note: "Cross-platform mobile apps & fluid animations",
      },
      {
        name: "Dart",
        tag: "Language",
        color: "#0175C2",
        ink: "#ffffff",
        icon: <SiDart />,
        note: "Core language powering responsive mobile builds",
      },
      {
        name: "Kotlin",
        tag: "Android",
        color: "#7F52FF",
        ink: "#ffffff",
        icon: <SiKotlin />,
        note: "Native Android engineering (FCMS)",
      },
      {
        name: "Hive",
        tag: "Storage",
        color: "#E8B931",
        ink: "#141311",
        icon: <MdHive />,
        note: "Fast offline-first local database for mobile",
      },
    ],
  },
  {
    id: "row-2",
    dir: "right",
    items: [
      {
        name: "Figma",
        tag: "UI/UX",
        color: "#F24E1E",
        ink: "#ffffff",
        icon: <SiFigma />,
        note: "Wireframes, design systems & interactive prototypes",
      },
      {
        name: "React",
        tag: "Web",
        color: "#087EA4",
        ink: "#ffffff",
        icon: <SiReact />,
        note: "Component-driven web applications & portfolios",
      },
      {
        name: "Tailwind CSS",
        tag: "Styling",
        color: "#06B6D4",
        ink: "#0b1920",
        icon: <SiTailwindcss />,
        note: "Utility-first responsive UI systems (Turno)",
      },
      {
        name: "JavaScript",
        tag: "Web",
        color: "#F0DB4F",
        ink: "#141311",
        icon: <SiJavascript />,
        note: "Interactive frontend logic & custom motion",
      },
      {
        name: "Canva",
        tag: "Visuals",
        color: "#00C4CC",
        ink: "#0b1920",
        icon: <SiCanva />,
        note: "Brand graphics & presentation decks",
      },
    ],
  },
  {
    id: "row-3",
    dir: "left",
    items: [
      {
        name: "Supabase",
        tag: "Backend",
        color: "#3ECF8E",
        ink: "#0d1912",
        icon: <SiSupabase />,
        note: "Authentication, Postgres database & realtime sync",
      },
      {
        name: "PostgreSQL",
        tag: "Database",
        color: "#4169E1",
        ink: "#ffffff",
        icon: <SiPostgresql />,
        note: "Relational schema design & structured queries",
      },
      {
        name: "Node.js",
        tag: "API",
        color: "#5FA04E",
        ink: "#ffffff",
        icon: <SiNodedotjs />,
        note: "REST APIs & full-stack backend services",
      },
      {
        name: "MongoDB",
        tag: "Database",
        color: "#47A248",
        ink: "#ffffff",
        icon: <SiMongodb />,
        note: "Document database powering Turno & LCSG",
      },
      {
        name: "Git & GitHub",
        tag: "Workflow",
        color: "#F05032",
        ink: "#ffffff",
        icon: <SiGit />,
        note: "Version control, branching & APK releases",
      },
    ],
  },
];

const About = () => {
  const [readout, setReadout] = useState("Mobile · UI/UX · Full-Stack Web");

  return (
    <section id="about" className="about_section">
      <div className="container about_grid">
        {/* Left: Editorial Bio & Portrait */}
        <div className="about_left fade-up">
          <div className="section_eyebrow">02 / About</div>
          <div className="portrait_frame">
            <div className="portrait_bar">
              <span>KYRAN_PORTRAIT.JPG</span>
              <span>AGUILAR, PH</span>
            </div>
            <div className="portrait_img_wrap">
              <img src={Picture} alt="Kyran Gabriel E. Josafat" />
            </div>
            <div className="portrait_bar portrait_bar_bottom">
              <span>BSIT 4TH YEAR</span>
              <span>PHINMA-UPANG</span>
            </div>
          </div>

          <p className="about_bio">
            I&apos;m <strong>Kyran Gabriel E. Josafat</strong>, a 4th-year
            Information Technology student at PHINMA&ndash;University of
            Pangasinan. I care a lot about how software feels in people&apos;s
            hands&mdash;designing clean interfaces in Figma and building them
            end-to-end with Flutter and React to solve real, everyday problems.
          </p>

          <div className="about_stats">
            <div className="stat_item">
              <strong>7+</strong>
              <span>Shipped Apps</span>
            </div>
            <div className="stat_item">
              <strong>3</strong>
              <span>Live APKs</span>
            </div>
            <div className="stat_item">
              <strong>UI/UX</strong>
              <span>+ Full-Stack</span>
            </div>
          </div>
        </div>

        {/* Right: Sleek Colorful 3-Row Kinetic Toolkit */}
        <div id="skills" className="toolkit_col fade-up">
          <div className="toolkit_top">
            <div className="section_eyebrow" style={{ marginBottom: 0 }}>
              03 / Toolkit
            </div>
            <span className="toolkit_hint">Hover any row to inspect</span>
          </div>

          <div className="toolkit_panel">
            <div className="toolkit_ribbons">
              {TOOLKIT_ROWS.map((row) => {
                const repeated = [...row.items, ...row.items, ...row.items, ...row.items];
                return (
                  <div key={row.id} className="ribbon_row">
                    <div
                      className={
                        row.dir === "left"
                          ? "ribbon_track ribbon_left"
                          : "ribbon_track ribbon_right"
                      }
                    >
                      {repeated.map((tool, index) => (
                        <div
                          key={`${row.id}-${tool.name}-${index}`}
                          className="tool_tile"
                          style={{
                            "--tile-accent": tool.color,
                            "--tile-ink": tool.ink,
                          }}
                          onMouseEnter={() =>
                            setReadout(`${tool.name} — ${tool.note}`)
                          }
                        >
                          <span className="tool_badge">{tool.icon}</span>
                          <span className="tool_name">{tool.name}</span>
                          <span className="tool_tag">{tool.tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="toolkit_footer">
              <span className="toolkit_readout">{readout}</span>
              <span className="toolkit_count">14 TOOLS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
