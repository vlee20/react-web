import "../styles/Contact.css";
import "../styles/styles.css";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="Contact" className="contact-section page-background">
      <span className="section-eyebrow">Get In Touch</span>
      <h1 className="section-heading">Contact</h1>
      <p className="section-sub">
        Let&rsquo;s connect &mdash; I&rsquo;m always open to new
        opportunities.
      </p>

      <motion.div
        className="panel contact-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
        viewport={{ once: true }}
      >
        <div className="contact-info">
          <p>
            <span className="contact-key">Email</span>
            <a href="mailto:vlee20@protonmail.com">vlee20@protonmail.com</a>
          </p>
          <p>
            <span className="contact-key">Phone</span>
            <a href="tel:+16267577482">+1 (626) 757-7482</a>
          </p>
          <p>
            <span className="contact-key">LinkedIn</span>
            <a
              href="https://www.linkedin.com/in/vlee20"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/vlee20
            </a>
          </p>
          <p>
            <span className="contact-key">GitHub</span>
            <a
              href="https://github.com/vlee20"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/vlee20
            </a>
          </p>
          <p>
            <span className="contact-key">Resume</span>
            <a
              href={process.env.PUBLIC_URL + "/resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download PDF
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
