import "../styles/Certifications.css";
import "../styles/styles.css";
import { motion } from "motion/react";

const ccnaTopics = [
  "Routing & Switching",
  "Subnetting",
  "VLANs & Trunking",
  "OSPF",
  "ACLs & NAT",
  "Network Security",
];

export default function Certifications() {
  return (
    <section id="Certifications" className="certs-section">
      <span className="section-eyebrow">Always Learning</span>
      <h1 className="section-heading">Certifications &amp; Studies</h1>
      <p className="section-sub">
        Building on production cloud experience with formal networking
        fundamentals &mdash; currently preparing for the Cisco CCNA.
      </p>

      <div className="certs-inner">
        <motion.div
          className="panel cert-card cert-card-featured"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45 } }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="panel-bar cert-card-bar">
            <span className="panel-title">Certification</span>
            <span className="tag tag-accent">In Progress</span>
          </div>
          <div className="cert-card-body">
            <div className="cert-progress-figure">
              <motion.span
                className="cert-progress-number"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { duration: 0.5, delay: 0.15 } }}
                viewport={{ once: true }}
              >
                62%
              </motion.span>
              <span className="cert-progress-caption">study progress</span>
            </div>
            <h3 className="cert-name">Cisco CCNA (200-301)</h3>
            <p className="cert-org">Cisco Certified Network Associate</p>
            <p className="cert-desc">
              Self-paced study and hands-on labs in Packet Tracer &mdash;
              routing protocols, VLAN design, subnetting, and network
              security fundamentals.
            </p>
            <div className="cert-progress" aria-hidden="true">
              <motion.span
                className="cert-progress-fill"
                initial={{ width: 0 }}
                whileInView={{
                  width: "62%",
                  transition: { duration: 0.9, delay: 0.2, ease: "easeOut" },
                }}
                viewport={{ once: true }}
              />
            </div>
            <div className="cert-topics">
              {ccnaTopics.map((topic) => (
                <span key={topic} className="tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="panel cert-card"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay: 0.1 },
          }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="panel-bar cert-card-bar">
            <span className="panel-title">Education</span>
            <span className="tag tag-green">Completed</span>
          </div>
          <div className="cert-card-body">
            <h3 className="cert-name">B.S. Computer Science</h3>
            <p className="cert-org">
              California State University, Fullerton &middot; 2022
            </p>
            <p className="cert-desc">
              Foundation in algorithms, data structures, software design,
              and full-stack development.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
