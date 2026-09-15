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

  return (
    <span className="hero-role-type">
      {text}
      <span className="hero-cursor" aria-hidden="true" />
    </span>
  );
}

export default function Intro() {
  return (
    <section id="Intro" className="hero">
      <div className="hero-inner">
        {/* Left: boot-sequence terminal */}
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
          viewport={{ once: true }}
        >
          <div className="panel hero-terminal">
            <div className="panel-bar">
              <span className="panel-dot panel-dot-r" />
              <span className="panel-dot panel-dot-y" />
              <span className="panel-dot panel-dot-g" />
              <span className="panel-title">vincent@lee:~$</span>
            </div>
            <div className="hero-terminal-body">
              <p className="hero-line">
                <span className="hero-prompt">$</span> whoami
              </p>
              <p className="hero-out hero-name">Vincent Lee</p>

              <p className="hero-line">
                <span className="hero-prompt">$</span> cat role.txt
              </p>
              <p className="hero-out hero-role">
                <RotatingRole words={roles} />
              </p>

              <p className="hero-line">
                <span className="hero-prompt">$</span> cat status.txt
              </p>
              <p className="hero-out">
                <span className="hero-status-dot" />
                [ONLINE] available for new opportunities
              </p>
            </div>
          </div>

          <p className="hero-bio">
            I run e-commerce operations and build the automation behind
            them &mdash; managing Shopify platforms, SKU-level product data,
            and order/return tracking, while writing Python scripts and
            cloud-integrated tooling that cut out manual work. I also bring
            software engineering and IT support experience, and I&rsquo;m
            currently pursuing the Cisco CCNA.
          </p>

          <div className="hero-actions">
            <a href="#Projects" className="btn btn-primary">
              [ View Work ]
            </a>
            <a
              href={process.env.PUBLIC_URL + "/resume.pdf"}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              [ &darr; Resume ]
            </a>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/vlee20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              [ <i className="bi bi-github" /> GH ]
            </a>
            <a
              href="https://www.linkedin.com/in/vlee20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              [ <i className="bi bi-linkedin" /> LI ]
            </a>
            <a href="#Contact" aria-label="Email">
              [ <i className="bi bi-envelope-fill" /> MAIL ]
            </a>
          </div>
        </motion.div>

        {/* Right: HUD-framed portrait */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }}
          viewport={{ once: true }}
        >
          <div className="hero-frame">
            <span className="hero-frame-corner tl" aria-hidden="true" />
            <span className="hero-frame-corner tr" aria-hidden="true" />
            <span className="hero-frame-corner bl" aria-hidden="true" />
            <span className="hero-frame-corner br" aria-hidden="true" />
            <div className="hero-frame-label">
              <span className="hero-status-dot" /> cam_01 // profile.jpg
            </div>
            <img src={avatar} alt="Vincent Lee" className="hero-avatar" />
          </div>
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
