import "../styles/Intro.css";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import "bootstrap-icons/font/bootstrap-icons.css";
import avatar from "../img/pp.JPG";
import jpHarbor from "../img/jp-harbor.jpg";
import jpTorii from "../img/jp-torii.jpg";
import jpGachapon from "../img/jp-gachapon.jpg";
import jpSakura from "../img/jp-sakura.jpg";
import jpCity from "../img/jp-city.jpg";
import jpForest from "../img/jp-forest.jpg";

const collage = [jpHarbor, jpTorii, jpGachapon, jpSakura, jpCity, jpForest];

const nameWords = ["Vincent", "Lee"];

const nameContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const nameWord = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const focusTags = ["Python", "Automation", "ERPNext", "Motion Capture", "Shopify"];

const metaRows = [
  { label: "Status", value: "Open to opportunities" },
  { label: "Based", value: "Los Angeles, CA" },
  { label: "Focus", value: "Automation, ERP & Robotics" },
];

export default function Intro() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const collageY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const collageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section id="Intro" className="hero" ref={heroRef}>
      <div className="hero-masthead">
        <motion.div
          className="hero-collage"
          style={{ y: collageY, scale: collageScale }}
          aria-hidden="true"
        >
          {collage.map((src, i) => (
            <img key={i} src={src} alt="" className="hero-collage-img" />
          ))}
        </motion.div>
        <motion.h1
          className="hero-name"
          variants={nameContainer}
          initial="hidden"
          animate="show"
        >
          {nameWords.map((w, i) => (
            <span className="hero-name-word" key={i}>
              <motion.span className="hero-name-inner" variants={nameWord}>
                {w}
              </motion.span>
            </span>
          ))}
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
            I work at the intersection of automation, data, and systems.
            Right now I operate and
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
