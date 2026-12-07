import { useRef, useState, useEffect } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaDribbble } from "react-icons/fa";
import {
  IoPaperPlaneOutline,
  IoCheckmarkCircle,
  IoAlertCircle,
  IoInformationCircle,
  IoCopyOutline,
  IoCheckmarkDoneOutline,
} from "react-icons/io5";
import "./contact.css";

const Contact = () => {
  const formRef = useRef();
  const nameInputRef = useRef();
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;

  useEffect(() => {
    const handleAutoFocus = () => {
      if (nameInputRef.current) {
        setTimeout(() => {
          nameInputRef.current.focus();
          nameInputRef.current.classList.add("input_pulse_highlight");
          setTimeout(() => {
            nameInputRef.current?.classList.remove("input_pulse_highlight");
          }, 2200);
        }, 650);
      }
    };

    window.addEventListener("focus-contact-form", handleAutoFocus);
    return () =>
      window.removeEventListener("focus-contact-form", handleAutoFocus);
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("kyjosafat02@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();

    if (!accessKey) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const formData = new FormData(formRef.current);
      formData.append("access_key", accessKey);
      formData.append("from_name", "Portfolio Visitor");
      formData.append("subject", "New Message from Portfolio");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        formRef.current.reset();
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "Failed to send message. Please try again."
        );
      }
    } catch (error) {
      console.error("Web3Forms submission error:", error);
      setStatus("error");
      setErrorMessage(
        "Network error. Please email directly or try again later."
      );
    }
  };

  return (
    <section id="contact" className="contact_section">
      <div className="container">
        <div className="contact_banner fade-up">
          <div className="contact_banner_copy">
            <div className="section_eyebrow">04 / Contact</div>
            <h2 className="contact_poster_title">
              LET&apos;S WORK
              <br />
              <span>TOGETHER.</span>
            </h2>
            <p className="contact_lead">
              Open to internships, freelance mobile &amp; UI/UX projects, and
              product collaborations. Drop a message or copy my email directly.
            </p>
          </div>

          <div className="contact_quick_actions">
            <button
              type="button"
              className="btn solid"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <IoCheckmarkDoneOutline /> : <IoCopyOutline />}
              <span>{copied ? "Email Copied" : "kyjosafat02@gmail.com"}</span>
            </button>
          </div>
        </div>

        <div className="contact_grid fade-up">
          <div className="contact_channels">
            <div className="channel_card">
              <span className="channel_icon">
                <FaEnvelope />
              </span>
              <div className="channel_info">
                <span className="channel_label">Email</span>
                <button
                  type="button"
                  className="channel_link_btn"
                  onClick={handleCopyEmail}
                >
                  kyjosafat02@gmail.com
                </button>
              </div>
            </div>

            <a
              className="channel_card"
              href="https://www.linkedin.com/in/kyran-gabriel-josafat-37a1432a1/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="channel_icon">
                <FaLinkedin />
              </span>
              <div className="channel_info">
                <span className="channel_label">LinkedIn</span>
                <span className="channel_value">
                  linkedin.com/in/kyran-josafat
                </span>
              </div>
            </a>

            <a
              className="channel_card"
              href="https://github.com/shizuiixui"
              target="_blank"
              rel="noreferrer"
            >
              <span className="channel_icon">
                <FaGithub />
              </span>
              <div className="channel_info">
                <span className="channel_label">GitHub</span>
                <span className="channel_value">github.com/shizuiixui</span>
              </div>
            </a>

            <a
              className="channel_card"
              href="https://dribbble.com/shizuii"
              target="_blank"
              rel="noreferrer"
            >
              <span className="channel_icon">
                <FaDribbble />
              </span>
              <div className="channel_info">
                <span className="channel_label">Dribbble</span>
                <span className="channel_value">dribbble.com/shizuii</span>
              </div>
            </a>
          </div>

          <form ref={formRef} onSubmit={handleSendEmail} className="contact_form">
            <div className="form_row">
              <div className="form_group">
                <label htmlFor="contact-name-input">Name</label>
                <input
                  ref={nameInputRef}
                  id="contact-name-input"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  disabled={status === "sending"}
                />
              </div>

              <div className="form_group">
                <label htmlFor="contact-email-input">Email</label>
                <input
                  id="contact-email-input"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  disabled={status === "sending"}
                />
              </div>
            </div>

            <div className="form_group">
              <label htmlFor="contact-message-input">Message</label>
              <textarea
                id="contact-message-input"
                name="message"
                rows="5"
                placeholder="Tell me about your project or role..."
                required
                disabled={status === "sending"}
              />
            </div>

            <button
              type="submit"
              className={`btn primary contact_submit ${
                status === "sending" ? "loading" : ""
              }`}
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  <span className="spinner" />
                  <span>Sending...</span>
                </>
              ) : status === "success" ? (
                <>
                  <IoCheckmarkCircle />
                  <span>Message Sent</span>
                </>
              ) : (
                <>
                  <IoPaperPlaneOutline />
                  <span>Send Message</span>
                </>
              )}
            </button>

            {status === "success" && (
              <div className="contact_status_banner success" role="alert">
                <IoCheckmarkCircle className="status_banner_icon" />
                <div>
                  <strong>Message sent successfully.</strong>
                  <p>Thanks for reaching out — I&apos;ll get back to you soon.</p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="contact_status_banner error" role="alert">
                <IoAlertCircle className="status_banner_icon" />
                <div>
                  <strong>Something went wrong.</strong>
                  <p>{errorMessage}</p>
                </div>
              </div>
            )}

            {status === "unconfigured" && (
              <div className="contact_status_banner info" role="alert">
                <IoInformationCircle className="status_banner_icon" />
                <div>
                  <strong>Web3Forms Key Not Found</strong>
                  <p>
                    Ensure <code>REACT_APP_WEB3FORMS_ACCESS_KEY</code> is set in{" "}
                    <code>.env</code> and restart the dev server.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
