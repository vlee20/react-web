import "../styles/Intro.css";
import { motion } from "motion/react";
import "bootstrap-icons/font/bootstrap-icons.css";
import avatar from "../img/pp.JPG";

const focusTags = ["Python", "Automation", "ERPNext", "Motion Capture", "Shopify"];

const metaRows = [
  { label: "Status", value: "Open to opportunities" },
  { label: "Based", value: "Los Angeles, CA" },
  { label: "Focus", value: "Automation, ERP & Robotics" },
];

export default function Intro() {
  return (
    <section id="Intro" className="hero">
      <div className="hero-scene" aria-hidden="true">
        <span className="hero-sun" />
        <span className="hero-cloud hero-cloud-1" />
        <span className="hero-cloud hero-cloud-2" />
        <span className="hero-cloud hero-cloud-3" />
        <span className="hero-palm hero-palm-l" />
        <span className="hero-palm hero-palm-r" />
      </div>

      <div className="hero-masthead">
        <span className="hero-kana" aria-hidden="true">
          ヴィンセント・リー
        </span>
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
          <p className="hero-bio">
            <span className="hero-dropcap">I</span> work at the intersection
            of automation, data, and systems. Right now I operate and
            troubleshoot motion-capture equipment that collects training data
            for Tesla&rsquo;s Optimus robot, and on my own time I build
            automation tooling, from Python scripts to a self-hosted
            ERPNext stack with a Shopify integration. I also bring e-commerce
            operations, software engineering, and IT support experience across
            the stack.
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
