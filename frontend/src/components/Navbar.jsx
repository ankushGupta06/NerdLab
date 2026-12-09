import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, ListChecks, Trophy, ArrowRight } from "lucide-react";
import BrandMark from "./BrandMark";

const links = [
  { to: "/questions", label: "Problems", icon: ListChecks, match: ["/questions", "/ml"] },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy, match: ["/leaderboard"] },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const isLoggedIn = !!token;

  const isActive = (paths) => paths.some((p) => location.pathname.startsWith(p));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <nav className="nl-nav">
      <div className="flex items-center gap-6">
        <Link to="/" className="nl-brand" title="NerdLab home">
          <BrandMark />
          NerdLab
        </Link>

        <div className="nl-nav-links">
          {links.map(({ to, label, icon: Icon, match }) => (
            <Link key={to} to={to} className={`nl-nav-link ${isActive(match) ? "is-active" : ""}`}>
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* compact links for small screens */}
        <div className="flex md:hidden items-center">
          {links.map(({ to, label, icon: Icon, match }) => (
            <Link key={to} to={to} title={label} className={`nl-icon-btn ${isActive(match) ? "nl-text" : ""}`}>
              <Icon size={17} />
            </Link>
          ))}
        </div>

        {isLoggedIn ? (
          <>
            <button onClick={() => navigate(`/profile/${username}`)} className="nl-user" title="Your profile">
              <span className="nl-avatar">{(username || "?")[0].toUpperCase()}</span>
              <span className="hidden sm:inline">{username}</span>
            </button>
            <button onClick={handleLogout} className="nl-icon-btn danger" title="Log out">
              <LogOut size={16} />
              <span className="hidden sm:inline text-sm">Log out</span>
            </button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")} className="nl-btn nl-btn-ghost nl-btn-sm hidden sm:inline-flex">
              Log in
            </button>
            <button onClick={() => navigate("/login")} className="nl-btn nl-btn-primary nl-btn-sm">
              Get started <ArrowRight size={15} />
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
