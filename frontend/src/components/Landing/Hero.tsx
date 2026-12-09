import { useRef, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Trophy, Zap } from "lucide-react";
import CodeDemo from "./CodeDemo";

const langs = [
  { name: "Python 3.11", color: "#facc15" },
  { name: "C++ · GCC 12", color: "#60a5fa" },
  { name: "Java 17", color: "#fb923c" },
];

export default function Hero() {
  const navigate = useNavigate();
  const tiltRef = useRef<HTMLDivElement | null>(null);

  // Subtle 3D tilt that follows the cursor.
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  return (
    <section className="lp-hero">
      <div className="lp-aurora a1" />
      <div className="lp-aurora a2" />
      <div className="lp-aurora a3" />
      <div className="lp-hero-grid" />
      <div className="lp-hero-fade" />

      <div className="lp-container lp-hero-layout">
        <div>
          <button className="lp-pill lp-in" onClick={() => navigate("/questions")}>
            <span className="lp-pill-tag">NEW</span>
            <span>ML problems with notebooks &amp; hidden-test scoring</span>
          </button>

          <h1 className="lp-h1 lp-in" style={{ animationDelay: "90ms" }}>
            <span className="row">Write it.</span>
            <span className="row">Run it.</span>
            <span className="row">
              <span className="accent lp-grad-text">
                Rank it.
                <svg viewBox="0 0 300 14" fill="none" preserveAspectRatio="none" aria-hidden>
                  <path d="M3 10C70 3 160 2 297 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          <p className="lp-lead lp-in" style={{ animationDelay: "180ms" }}>
            NerdLab is a practice lab for <b>data structures, algorithms</b> and <b>machine learning</b>.
            Solve problems in your language, get judged inside an isolated Docker sandbox,
            and earn your spot on the leaderboard.
          </p>

          <div className="lp-hero-ctas lp-in" style={{ animationDelay: "270ms" }}>
            <button className="lp-btn lp-btn-primary" onClick={() => navigate("/login")}>
              Start solving — free <ArrowRight size={18} />
            </button>
            <button className="lp-btn lp-btn-ghost" onClick={() => navigate("/questions")}>
              Browse problems
            </button>
          </div>

          <div className="lp-langs lp-in" style={{ animationDelay: "360ms" }}>
            <span className="lp-langs-label">Runs</span>
            {langs.map((l) => (
              <span key={l.name} className="lp-lang">
                <i style={{ background: l.color, boxShadow: `0 0 10px ${l.color}` }} />
                {l.name}
              </span>
            ))}
          </div>
        </div>

        <div className="lp-in" style={{ animationDelay: "320ms" }}>
          <div className="lp-editor-wrap" onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className="lp-editor-glow" />
            <div ref={tiltRef} className="lp-editor-tilt">
              <CodeDemo />
            </div>

            <div className="lp-chip c1">
              <span className="ico" style={{ background: "rgba(34,211,238,.15)", color: "#22d3ee" }}>
                <Zap size={16} />
              </span>
              <span>
                <span className="k">sandbox</span>
                isolated · no network
              </span>
            </div>
            <div className="lp-chip c2">
              <span className="ico" style={{ background: "rgba(200,242,61,.15)", color: "#c8f23d" }}>
                <Trophy size={16} />
              </span>
              <span>
                <span className="k">leaderboard</span>
                +50 pts for a Hard
              </span>
            </div>
          </div>
          <p className="lp-try">↑ try it — switch languages, hit Run, then Submit</p>
        </div>
      </div>
    </section>
  );
}
