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
        >
          [ <i className="bi bi-github" /> GH ]
        </a>
        <a
          href="https://www.linkedin.com/in/vlee20/"
          target="_blank"
          rel="noopener noreferrer"
        >
          [ <i className="bi bi-linkedin" /> LI ]
        </a>
      </div>
      <div className="center-horizontal footer-line">
        © 2026 vincent.lee &mdash; built with react, deployed via github
        actions
      </div>
    </footer>
  );
}
