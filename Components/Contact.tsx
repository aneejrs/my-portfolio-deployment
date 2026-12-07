
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaExternalLinkAlt,
} from "react-icons/fa";

const EMAIL = "aneejrs619@gmail.com";

const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Professional%20Opportunity`;

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">

        {/* CONTACT HEADING - OUTSIDE BOX */}
        
<div className="contact-heading">

  <p className="contact-label">
    CONTACT
  </p>

  <h2 className="contact-main-title">
    Let's start a <span>conversation.</span>
  </h2>

  <p className="contact-heading-description">
    Have a project in mind or looking for a frontend developer?
    I'd love to hear from you. Let's connect and create something
    meaningful together.
  </p>

</div>


        {/* CONTACT BOX */}
        <div className="contact-premium">

          <p className="contact-description">
            I'm currently open to Software Developer opportunities
            and exciting collaborations. If you're looking for
            someone passionate about building modern web experiences,
            let's connect.
          </p>

          {/* EMAIL BUTTON */}
          <a
            href={GMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-cta"
          >
            <FaEnvelope />
            <span>Get in Touch</span>
            <FaExternalLinkAlt />
          </a>

          {/* CONTACT FOOTER */}
          <div className="contact-bottom">

            <p className="contact-footer-text">
              Let's connect and build something great.
            </p>

            {/* SOCIAL ICONS */}
            <div className="contact-socials">

              {/* EMAIL */}
              <a
                href={GMAIL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope />
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/aneejrs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/aneej-r-suku-ba6959217/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
