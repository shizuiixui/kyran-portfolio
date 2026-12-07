import { FaGithub, FaLinkedin, FaDribbble, FaEnvelope } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer id="footer" className="studio_footer">
      <div className="container footer_inner">
        <div className="footer_brand">
          <span className="footer_copy">
            &copy; 2026 KYRAN GABRIEL E. JOSAFAT
          </span>
        </div>

        <ul className="footer_links">
          <li><a href="#header">Home</a></li>
          <li><a href="#portfolio">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Toolkit</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="footer_socials">
          <a
            href="https://github.com/shizuiixui"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/kyran-gabriel-josafat-37a1432a1/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://dribbble.com/shizuii"
            target="_blank"
            rel="noreferrer"
            aria-label="Dribbble"
          >
            <FaDribbble />
          </a>
          <a
            href="mailto:kyjosafat02@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
