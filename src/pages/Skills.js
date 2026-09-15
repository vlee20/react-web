import "../styles/styles.css";
import "../styles/Skills.css";
import { motion } from "motion/react";

const skillGroups = [
  {
    title: "ecommerce_ops",
    items: [
      "Shopify",
      "Order Processing",
      "SKU / Inventory Mgmt",
      "Multi-channel Platforms",
      "Customer Support",
      "Excel & Google Sheets",
    ],
  },
  {
    title: "it_support",
    items: [
      "Hardware Troubleshooting",
      "OS Configuration (Win/Linux)",
      "Networking",
      "Device Setup",
      "End-User Support",
    ],
  },
  {
    title: "networking",
    badge: "CCNA in progress",
    items: ["DNS", "SSL/TLS", "TCP/IP", "Server Configuration", "Nginx"],
  },
  {
    title: "programming",
    items: ["Python", "JavaScript", "SQL", "HTML/CSS", "C++", "Go"],
  },
  {
    title: "systems_cloud",
    items: [
      "Linux (Ubuntu)",
      "GCP Compute Engine",
      "Firebase",
      "CI/CD Pipelines",
      "GitHub",
    ],
  },
  {
    title: "databases",
    items: ["MySQL", "MSSQL", "MongoDB", "Firestore"],
  },
  {
    title: "frontend_ui",
    items: ["React", "Radix UI", "Bootstrap", "Vite", "Responsive Design"],
  },
  {
    title: "productivity",
    items: [
      "Microsoft Office 365",
      "Google Workspace",
      "Visual Studio Code",
      "Postman",
    ],
  },
];

export default function Skills() {
  return (
    <section id="Skills" className="skills-section">
      <span className="section-eyebrow">toolbox</span>
      <h1 className="section-heading">Skills</h1>
      <p className="section-sub">
        The languages, platforms, and protocols I work with &mdash; from
        application code down to the network layer.
      </p>
      <div className="skills-grid">
        {skillGroups.map((group, idx) => (
          <motion.div
            className="panel skill-group"
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, delay: idx * 0.06 },
            }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="panel-bar skill-group-bar">
              <span className="panel-title skill-group-path">
                $ skills --cat={group.title}
              </span>
              {group.badge && (
                <span className="tag tag-amber skill-group-badge">
                  {group.badge}
                </span>
              )}
            </div>
            <div className="skill-pills">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
