import "../styles/Projects.css";
import "../styles/styles.css";
import routefinder from "../img/route_finder.png";
import mealpickr from "../img/mealpickr.png";
import snake from "../img/snake.png";
import dashboard from "../img/finance-dashboard.png";
import { motion } from "motion/react";
import "bootstrap-icons/font/bootstrap-icons.css";

const featured = {
  title: "Overstock FPL API",
  label: "production_system",
  description:
    "Deployed and maintained a production server environment on GCP Linux VMs for a high-volume order and inventory system — full end-to-end ownership of network configuration, SSL certificates, DNS records, and web server setup.",
  infra:
    "Designed relational SQL schemas and backend validation scripts, then authored the architecture overviews, API references, and SOPs the team still runs on.",
  tags: ["Python", "Django", "MySQL", "GCP", "Nginx", "Linux"],
};

const projects = [
  {
    title: "Finance Tracker Dashboard",
    path: "~/projects/finance-tracker",
    description:
      "Full-stack interactive dashboard that parses, stores, and visualizes financial data with cloud persistence — an intuitive, accessible UI with dynamic filters and a responsive layout across devices.",
    image: dashboard,
    link: "https://github.com/vlee20/dashboard",
    tags: ["React", "Vite", "Firebase", "Tailwind CSS", "Radix UI"],
  },
  {
    title: "RouteFinder",
    path: "~/projects/route-finder",
    description:
      "iOS app that plots running and biking routes between two points, with random distance ranges for when you can't decide where to go. Built on the MapKit API with all data stored locally.",
    image: routefinder,
    link: "https://github.com/vlee20/route_finder-master",
    tags: ["iOS", "MapKit", "Local Storage"],
  },
  {
    title: "MealPickr",
    path: "~/projects/mealpickr",
    description:
      "Android app that ends the \"where do we eat\" debate by randomly picking a nearby restaurant from your location and distance range, with filters for cuisine, meal type, and open hours.",
    image: mealpickr,
    link: "https://github.com/CSUF-CPSC411-2021F/group-project-team-hypervisor",
    tags: ["Android", "Geolocation", "Filters"],
  },
  {
    title: "Snake",
    path: "~/projects/snake",
    description:
      "Classic Snake in Python and Pygame with object-oriented design — keyboard, mouse, and joystick controls, tunnels, a point system, and persistent high scores.",
    image: snake,
    link: "https://github.com/vlee20/snake_game",
    tags: ["Python", "Pygame", "OOP"],
  },
];

const apiLog = [
  { method: "POST", path: "/api/orders/sync", code: "201 Created" },
  { method: "GET", path: "/api/inventory/verify", code: "200 OK" },
  { method: "POST", path: "/api/alerts/duplicate-order", code: "200 OK" },
  { method: "GET", path: "/api/shipments?status=live", code: "200 OK" },
];

export default function Projects() {
  return (
    <section id="Projects" className="projects-section">
      <span className="section-eyebrow">selected_work</span>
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
        <div className="project-featured-visual" aria-hidden="true">
          <div className="panel api-log">
            <div className="panel-bar">
              <span className="panel-dot panel-dot-r" />
              <span className="panel-dot panel-dot-y" />
              <span className="panel-dot panel-dot-g" />
              <span className="panel-title">gunicorn &mdash; access.log</span>
            </div>
            <div className="api-log-body">
              {apiLog.map((line, i) => (
                <motion.p
                  key={line.path}
                  className="api-log-line"
                  initial={{ opacity: 0 }}
                  whileInView={{
                    opacity: 1,
                    transition: { duration: 0.25, delay: 0.3 + i * 0.18 },
                  }}
                  viewport={{ once: true }}
                >
                  <span className="api-method">{line.method}</span>
                  <span className="api-path">{line.path}</span>
                  <span className="api-code">{line.code}</span>
                </motion.p>
              ))}
            </div>
          </div>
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, delay: idx * 0.08 },
            }}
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
            <div className="panel-bar project-card-bar">
              <span className="panel-title">{project.path}</span>
            </div>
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
                  <i className="bi bi-github" /> View on GitHub &rarr;
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
