import "../styles/styles.css";
import "../styles/Footer.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Footer() {
  return (
    <footer>
      <div className="center-horizontal footer-links">
        <a
          href="https://github.com/vlee20"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <i className="bi bi-github" />
        </a>
        <a
          href="https://www.linkedin.com/in/vlee20/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i className="bi bi-linkedin" />
        </a>
      </div>
      <div className="center-horizontal footer-line">
        &copy; 2026 Vincent Lee &mdash; Built with React, deployed via
        GitHub Actions
      </div>
    </footer>
  );
}
