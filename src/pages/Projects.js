import "../styles/Projects.css";
import "../styles/styles.css";
import mealpickr from "../img/mealpickr.png";
import dashboard from "../img/finance-dashboard.png";
import { motion } from "motion/react";
import "bootstrap-icons/font/bootstrap-icons.css";

const featured = {
  title: "Overstock FPL API",
  label: "Production System",
  description:
    "Deployed and maintained a production server environment on GCP Linux VMs for a high-volume order and inventory system, with full end-to-end ownership of network configuration, SSL certificates, DNS records, and web server setup.",
  infra:
    "Designed relational SQL schemas and backend validation scripts, then authored the architecture overviews, API references, and SOPs the team still runs on.",
  tags: ["Python", "Django", "MySQL", "GCP", "Nginx", "Linux"],
  spec: [
    { label: "Role", value: "Backend & Infrastructure" },
    { label: "Scope", value: "Architecture → Deployment" },
    { label: "Team", value: "Cross-functional, WMS integration" },
  ],
};

const projects = [
  {
    title: "Newgrange Memorial",
    description:
      "Production web app that digitizes cemeteries, replacing the manual process of tracing plots over drone imagery in QGIS. Co-built with two partners and live in production: staff manage multiple cemeteries with search, spreadsheet import, and full audit trails, while a Leaflet-based Plot Mapper calibrates aerial photos to lay out burial plots. Claude-powered intake reads scanned records and headstone photos to pull names and dates and suggest the matching plot, all on Supabase with database-level row security and the API key kept server-side.",
    link: "https://newgrangememorial.com",
    linkLabel: "Visit Site",
    linkIcon: "bi-box-arrow-up-right",
    tags: [
      "JavaScript",
      "Leaflet",
      "Supabase",
      "PostgreSQL",
      "Claude API",
      "Cloudflare",
    ],
  },
  {
    title: "Self-Hosted Homelab",
    description:
      "A headless Lenovo ThinkCentre running Ubuntu Server, managed over SSH, where every service is its own Docker Compose stack, reachable only over a private Tailscale network with nothing exposed to the internet. Runs a custom Homepage dashboard with live stats (Glances/Netdata), Portainer, Datasette, and a self-hosted 11-container ERPNext stack. Includes an in-progress Shopify to ERPNext integration: an 800-line Python/FastAPI service that verifies webhook HMAC signatures, dedupes orders, and creates Sales Orders through ERPNext's REST API, covered by 27 pytest tests.",
    tags: [
      "Ubuntu Server",
      "Docker",
      "Tailscale",
      "ERPNext",
      "Python / FastAPI",
      "Self-Hosting",
    ],
  },
  {
    title: "Finance Tracker Dashboard",
    description:
      "Full-stack interactive dashboard that parses, stores, and visualizes financial data with cloud persistence, in an intuitive, accessible UI with dynamic filters and a responsive layout across devices.",
    image: dashboard,
    link: "https://github.com/vlee20/dashboard",
    tags: ["React", "Vite", "Firebase", "Tailwind CSS", "Radix UI"],
  },
  {
    title: "MealPickr",
    description:
      "Android app that ends the \"where do we eat\" debate by randomly picking a nearby restaurant from your location and distance range, with filters for cuisine, meal type, and open hours.",
    image: mealpickr,
    link: "https://github.com/CSUF-CPSC411-2021F/group-project-team-hypervisor",
    tags: ["Android", "Geolocation", "Filters"],
  },
];

export default function Projects() {
  return (
    <section id="Projects" className="projects-section">
      <span className="section-eyebrow">Selected Work</span>
      <h1 className="section-heading">Projects</h1>
      <p className="section-sub">
        Production systems I&rsquo;ve shipped at work and things I&rsquo;ve
        built on my own time.
      </p>

      {/* Featured production project */}
      <motion.div
        className="panel project-featured"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
        viewport={{ once: true, margin: "-80px" }}
      >
        <div className="project-featured-visual">
          <span className="project-featured-visual-kicker">At a Glance</span>
          <dl className="project-spec">
            {featured.spec.map((row) => (
              <div className="project-spec-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="project-featured-content">
          <span className="tag tag-accent project-featured-label">
            {featured.label}
          </span>
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
          <p>{featured.infra}</p>
          <div className="project-tags">
            {featured.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <motion.div
            className="panel project-card"
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, delay: idx * 0.08 },
            }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, margin: "-60px" }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="project-img"
              />
            ) : (
              <div className="project-placeholder" aria-hidden="true" />
            )}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.tags && (
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {project.link && (
                <a
                  href={project.link}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`bi ${project.linkIcon || "bi-github"}`} />{" "}
                  {project.linkLabel || "View on GitHub"} &rarr;
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
