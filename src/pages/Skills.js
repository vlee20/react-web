import "../styles/styles.css";
import "../styles/Skills.css";
import { motion } from "motion/react";

const skillGroups = [
  {
    title: "E-commerce Ops",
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
    title: "IT Support",
    items: [
      "Hardware Troubleshooting",
      "OS Configuration (Win/Linux)",
      "Networking",
      "Device Setup",
      "End-User Support",
    ],
  },
  {
    title: "Networking",
    badge: "CCNA in progress",
    items: ["DNS", "SSL/TLS", "TCP/IP", "Server Configuration", "Nginx"],
  },
  {
    title: "Programming",
    items: ["Python", "JavaScript", "SQL", "HTML/CSS", "C++", "Go"],
  },
  {
    title: "Systems & Cloud",
    items: [
      "Linux (Ubuntu)",
      "GCP Compute Engine",
      "Firebase",
      "CI/CD Pipelines",
      "GitHub",
    ],
  },
  {
    title: "Databases",
    items: ["MySQL", "MSSQL", "MongoDB", "Firestore"],
  },
  {
    title: "Frontend & UI",
    items: ["React", "Radix UI", "Bootstrap", "Vite", "Responsive Design"],
  },
  {
    title: "Productivity",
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
      <span className="section-eyebrow">Toolbox</span>
      <h1 className="section-heading">Skills</h1>
      <p className="section-sub">
        The platforms, languages, and protocols I work with &mdash; from
        storefront operations to the network layer.
      </p>
      <div className="skills-grid">
        {skillGroups.map((group, idx) => (
          <motion.div
            className="skill-group"
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, delay: idx * 0.05 },
            }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="skill-group-head">
              <h3 className="skill-group-title">{group.title}</h3>
              {group.badge && (
                <span className="tag tag-green skill-group-badge">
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
