import "../styles/Experience.css";
import "../styles/styles.css";
import { motion } from "motion/react";

const timeline = [
  {
    role: "Data Collection Operator (SI Engineer)",
    company: "Tesla",
    location: "Los Angeles, CA",
    period: "Nov 2025 - Present",
    current: true,
    points: [
      "Operate motion-capture equipment and wiring to collect movement data for Tesla's Optimus humanoid robot program.",
      "Troubleshoot capture hardware and wiring issues to keep data-collection sessions running reliably.",
    ],
    tags: [
      "Motion Capture",
      "Data Collection",
      "Optimus Program",
      "Hardware Troubleshooting",
      "Robotics",
    ],
  },
  {
    role: "E-commerce & Automation Assistant",
    company: "Aurora World",
    location: "Pico Rivera, CA",
    period: "Aug 2025 - Nov 2025",
    current: false,
    points: [
      "Developed Python automation scripts to parse PDF documents and populate return-form data, eliminating manual entry errors and improving processing efficiency.",
      "Managed day-to-day Shopify platform operations: order processing, product listing maintenance, inventory updates, and platform compliance across multiple sales channels.",
      "Maintained accurate SKU-level product data (titles, descriptions, pricing, variants, inventory levels), reviewing listings regularly to keep content correct and current.",
      "Tracked order and return data in Excel and Google Sheets, flagging discrepancies and escalating listing, inventory, and checkout issues across integrated platforms until fully resolved.",
      "Assisted with promotional setups, discount processing, and seasonal order surges, coordinating with internal teams for accurate, timely fulfillment.",
      "Responded to customer inquiries pre- and post-sale via storefront channels while maintaining CMS records and cross-departmental communication with Sales, Marketing, and Operations.",
    ],
    tags: [
      "Shopify",
      "Python Automation",
      "SKU / Inventory",
      "Excel & Sheets",
      "Customer Support",
      "CMS",
    ],
  },
  {
    role: "Software Engineer",
    company: "Furniture of America E-commerce",
    location: "City of Industry, CA",
    period: "Oct 2022 - Apr 2024",
    current: false,
    points: [
      "Provided Level 1 and Level 2 IT support for internal staff, diagnosing and resolving hardware malfunctions, networking issues, software errors, and OS/application configuration problems.",
      "Communicated technical issues and resolutions clearly to non-technical employees, walking users through troubleshooting steps and ensuring minimal workflow disruption.",
      "Provisioned and managed Linux-based server environments on GCP, including network configuration, SSL certificates, DNS setup, and web server optimization.",
      "Developed and maintained automated monitoring and alerting scripts to proactively detect system issues and notify relevant departments in real time.",
      "Built and maintained ETL pipelines and CI/CD processes to ensure reliable, accurate data flow across integrated business systems.",
      "Documented system configurations, troubleshooting procedures, and operational workflows to support team knowledge and consistency.",
    ],
    tags: [
      "IT Support",
      "Linux",
      "GCP",
      "Networking",
      "ETL Pipelines",
      "CI/CD",
      "Documentation",
    ],
  },
  {
    role: "B.S. in Computer Science",
    company: "California State University, Fullerton",
    location: "Fullerton, CA",
    period: "Jan 2022",
    current: false,
    education: true,
    points: [
      "Graduated with a Bachelor of Science in Computer Science, building a strong foundation in software design, algorithms, and full-stack development.",
    ],
    tags: ["Computer Science", "Software Design"],
  },
];

export default function Experience() {
  return (
    <section id="Experience" className="experience-section page-background">
      <span className="section-eyebrow">Career Path</span>
      <h1 className="section-heading">Experience</h1>
      <p className="section-sub">
        Where I&rsquo;ve built, automated, troubleshot, and shipped.
      </p>

      <div className="timeline">
        {timeline.map((item, idx) => (
          <motion.div
            className={`timeline-item ${item.education ? "is-education" : ""} ${
              item.current ? "is-current" : ""
            }`}
            key={item.role + item.company}
            initial={{ opacity: 0, x: -48 }}
            whileInView={{
              opacity: 1,
              x: 0,
              transition: {
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="timeline-gutter" aria-hidden="true">
              <span className="timeline-index">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="timeline-rule" />
            </div>
            <div className="panel timeline-card">
              <div className="panel-bar timeline-card-bar">
                <span className="panel-title">
                  {item.education ? "Education" : "Role"}
                </span>
                <span
                  className={`tag timeline-period ${
                    item.current ? "tag-accent" : ""
                  }`}
                >
                  {item.period}
                </span>
              </div>
              <div className="timeline-card-body">
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">
                  {item.company}
                  <span className="timeline-location">
                    {" "}
                    &middot; {item.location}
                  </span>
                </p>
                <ul className="timeline-points">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                {item.tags && (
                  <div className="timeline-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
