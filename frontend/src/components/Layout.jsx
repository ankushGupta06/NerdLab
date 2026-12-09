import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="nl-app">
      {/* ambient grid + colour glows, same language as the landing page */}
      <div className="nl-ambient" aria-hidden>
        <div className="grid" />
        <div className="glow g1" />
        <div className="glow g2" />
      </div>
      <Navbar />
      {/* Outlet renders the child routes defined in App.jsx */}
      <main className="nl-main">
        <Outlet />
      </main>
    </div>
  );
}
