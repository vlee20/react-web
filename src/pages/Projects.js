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
  label: "Production System",
  description:
    "Deployed and maintained a production server environment on GCP Linux VMs for a high-volume order and inventory system — full end-to-end ownership of network configuration, SSL certificates, DNS records, and web server setup.",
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
    title: "Finance Tracker Dashboard",
    description:
      "Full-stack interactive dashboard that parses, stores, and visualizes financial data with cloud persistence — an intuitive, accessible UI with dynamic filters and a responsive layout across devices.",
    image: dashboard,
    link: "https://github.com/vlee20/dashboard",
    tags: ["React", "Vite", "Firebase", "Tailwind CSS", "Radix UI"],
  },
  {
    title: "RouteFinder",
    description:
      "iOS app that plots running and biking routes between two points, with random distance ranges for when you can't decide where to go. Built on the MapKit API with all data stored locally.",
    image: routefinder,
    link: "https://github.com/vlee20/route_finder-master",
    tags: ["iOS", "MapKit", "Local Storage"],
  },
  {
    title: "MealPickr",
    description:
      "Android app that ends the \"where do we eat\" debate by randomly picking a nearby restaurant from your location and distance range, with filters for cuisine, meal type, and open hours.",
    image: mealpickr,
    link: "https://github.com/CSUF-CPSC411-2021F/group-project-team-hypervisor",
    tags: ["Android", "Geolocation", "Filters"],
  },
  {
    title: "Snake",
    description:
      "Classic Snake in Python and Pygame with object-oriented design — keyboard, mouse, and joystick controls, tunnels, a point system, and persistent high scores.",
    image: snake,
    link: "https://github.com/vlee20/snake_game",
    tags: ["Python", "Pygame", "OOP"],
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
