import "../styles/Intro.css";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import "bootstrap-icons/font/bootstrap-icons.css";
import avatar from "../img/pp.JPG";

const focusTags = ["Shopify", "Python", "Automation", "Excel/Sheets", "CCNA"];

const roles = [
  "E-commerce & Automation",
  "Software Engineer",
  "CCNA Candidate",
];

const metaRows = [
  { label: "Status", value: "Available for hire" },
  { label: "Based", value: "Los Angeles, CA" },
  { label: "Focus", value: "E-commerce & Automation" },
];

function RotatingRole({ words }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 2200;
    if (deleting && text === "") delay = 350;

    const timeout = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIdx((wordIdx + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words]);

  return <span className="hero-role-type">{text}</span>;
}

export default function Intro() {
  return (
    <section id="Intro" className="hero">
      <div className="hero-masthead">
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
          viewport={{ once: true }}
        >
          Automating the busywork so the real work gets done.
        </motion.p>
        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.08 },
          }}
          viewport={{ once: true }}
        >
          Vincent Lee
        </motion.h1>
      </div>

      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.16 },
          }}
          viewport={{ once: true }}
        >
          <span className="hero-role-badge">
            <RotatingRole words={roles} />
          </span>

          <p className="hero-bio">
            <span className="hero-dropcap">I</span> run e-commerce
            operations and build the automation behind them &mdash;
            managing Shopify platforms, SKU-level product data, and
            order/return tracking, while writing Python scripts and
            cloud-integrated tooling that cut out manual work. I also bring
            software engineering and IT support experience, and I&rsquo;m
            currently pursuing the Cisco CCNA.
          </p>

          <div className="hero-actions">
            <a href="#Projects" className="btn btn-primary">
              View My Work
            </a>
            <a
              href={process.env.PUBLIC_URL + "/resume.pdf"}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-meta">
            {metaRows.map((row) => (
              <div className="hero-meta-row" key={row.label}>
                <span className="hero-meta-label">{row.label}</span>
                <span className="hero-meta-value">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/vlee20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="bi bi-github" />
            </a>
            <a
              href="https://www.linkedin.com/in/vlee20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin" />
            </a>
            <a href="#Contact" aria-label="Email">
              <i className="bi bi-envelope-fill" />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: 0.22 },
          }}
          viewport={{ once: true }}
        >
          <div className="hero-frame">
            <span className="hero-badge-dot">Available</span>
            <img src={avatar} alt="Vincent Lee" className="hero-avatar" />
          </div>
          <p className="hero-caption">Vincent Lee &middot; Los Angeles, CA</p>
          <div className="hero-tags">
            {focusTags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
