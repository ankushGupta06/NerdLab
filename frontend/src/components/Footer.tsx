import { Link } from "react-router-dom";
import { Logo } from "./Landing/ui";

const links = [
  { label: "Problems", to: "/questions" },
  { label: "Leaderboard", to: "/leaderboard" },
  { label: "Log in", to: "/login" },
];

export default function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer-top">
          <div>
            <Link to="/" className="lp-brand">
              <Logo size={30} />
              NerdLab
            </Link>
            <p>A practice lab for algorithms and machine learning. Built with React, Express, Prisma, PostgreSQL and Docker.</p>
          </div>
          <nav>
            {links.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="lp-footer-bottom">
        <div className="lp-container">© {new Date().getFullYear()} NerdLab</div>
      </div>
      <div className="lp-wordmark" aria-hidden>NerdLab</div>
    </footer>
  );
}
