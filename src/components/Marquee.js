import "../styles/Marquee.css";

const ITEMS = [
  "Python",
  "Automation",
  "ERPNext",
  "Robotics Data",
  "FastAPI",
  "Django",
  "GCP",
  "Shopify",
  "Linux",
  "React",
  "Self-Hosting",
  "ETL Pipelines",
];

export default function Marquee({ reverse = false }) {
  // Duplicate the list so the track can loop seamlessly.
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track ${reverse ? "is-reverse" : ""}`}>
        {row.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
