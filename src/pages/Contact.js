import "../styles/Contact.css";
import "../styles/styles.css";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="Contact" className="contact-section page-background">
      <span className="section-eyebrow">get_in_touch</span>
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
        <div className="panel-bar">
          <span className="panel-dot panel-dot-r" />
          <span className="panel-dot panel-dot-y" />
          <span className="panel-dot panel-dot-g" />
          <span className="panel-title">$ cat contact.json</span>
        </div>
        <div className="contact-info">
          <p>
            <span className="contact-key">"email"</span>
            <a href="mailto:vlee20@protonmail.com">"vlee20@protonmail.com"</a>
          </p>
          <p>
            <span className="contact-key">"phone"</span>
            <a href="tel:+16267577482">"+1 (626) 757-7482"</a>
          </p>
          <p>
            <span className="contact-key">"linkedin"</span>
            <a
              href="https://www.linkedin.com/in/vlee20"
              target="_blank"
              rel="noopener noreferrer"
            >
              "linkedin.com/in/vlee20"
            </a>
          </p>
          <p>
            <span className="contact-key">"github"</span>
            <a
              href="https://github.com/vlee20"
              target="_blank"
              rel="noopener noreferrer"
            >
              "github.com/vlee20"
            </a>
          </p>
          <p>
            <span className="contact-key">"resume"</span>
            <a
              href={process.env.PUBLIC_URL + "/resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
            >
              "download.pdf"
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
