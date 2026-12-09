import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Crown, Trophy, Medal } from "lucide-react";
import API from "../api/api";

const PODIUM = {
  1: { grad: "linear-gradient(135deg,#fde68a,#f59e0b)", ring: "rgba(251,191,36,.45)", label: "1st", height: 150 },
  2: { grad: "linear-gradient(135deg,#f1f5f9,#94a3b8)", ring: "rgba(203,213,225,.35)", label: "2nd", height: 120 },
  3: { grad: "linear-gradient(135deg,#fdba74,#c2410c)", ring: "rgba(251,146,60,.4)", label: "3rd", height: 100 },
};

const AVATAR_GRADS = [
  "linear-gradient(135deg,#c8f23d,#22d3ee)",
  "linear-gradient(135deg,#a78bfa,#f472b6)",
  "linear-gradient(135deg,#22d3ee,#a78bfa)",
  "linear-gradient(135deg,#fbbf24,#fb7185)",
  "linear-gradient(135deg,#2dd4bf,#c8f23d)",
];

const nameOf = (u) => u.user?.username || "Anonymous";

function Avatar({ name, size = 36, i = 0 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold"
      style={{ width: size, height: size, fontSize: size * 0.38, color: "#0a0a0a", background: AVATAR_GRADS[i % AVATAR_GRADS.length] }}
    >
      {name[0]?.toUpperCase()}
    </span>
  );
}

function Header() {
  return (
    <div className="nl-fade-in flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="nl-eyebrow"><b>●</b>Ranking</div>
        <h1 className="nl-h1 mt-4">
          Global <span className="nl-grad-text">Leaderboard</span>
        </h1>
        <p className="nl-muted mt-3">Points for every unique solve. Recalculated every 10 minutes.</p>
      </div>
      <div className="flex gap-2">
        <span className="nl-badge easy">Easy · 10</span>
        <span className="nl-badge medium">Medium · 30</span>
        <span className="nl-badge hard">Hard · 50</span>
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await API.get("/leaderboard");
      setLeaderboard(res.data.data);
    } catch (err) {
      console.error("Error fetching leaderboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const me = localStorage.getItem("username");

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        <Header />
        <div className="mt-10 grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => <div key={i} className="nl-skeleton h-48" />)}
        </div>
        <div className="nl-skeleton mt-6 h-72" />
      </div>
    );
  }

  if (!leaderboard?.length) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        <Header />
        <div className="nl-empty mt-10">
          <Trophy size={40} />
          <p className="nl-muted">No leaderboard data available yet.</p>
          <Link to="/questions" className="nl-btn nl-btn-primary nl-btn-sm mt-2">Solve a problem</Link>
        </div>
      </div>
    );
  }

  const top = leaderboard.filter((u) => u.rank <= 3);
  // Keep 1st in the middle even when fewer than three users have scores.
  const podiumOrder = [2, 1, 3].map((r) => top.find((u) => u.rank === r) || { rank: r, empty: true });

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
      <Header />

      {/* Podium */}
      {top.length > 0 && (
        <div className="nl-fade-in mt-10 grid grid-cols-3 items-end gap-3 md:gap-5" style={{ animationDelay: "80ms" }}>
          {podiumOrder.map((u) => {
            const p = PODIUM[u.rank];
            if (u.empty) {
              return (
                <div key={`empty-${u.rank}`} className="flex flex-col items-center">
                  <div
                    className="mt-3 flex w-full items-start justify-center rounded-t-[20px] pt-4 nl-dim"
                    style={{ height: p.height, border: "1.5px dashed var(--nl-line-strong)", borderBottom: "none" }}
                  >
                    <span className="nl-display text-2xl font-bold">{p.label}</span>
                  </div>
                </div>
              );
            }
            const name = nameOf(u);
            return (
              <div key={u.userId} className="flex flex-col items-center text-center">
                <div className="relative mb-3">
                  {u.rank === 1 && (
                    <Crown size={24} className="absolute -top-7 left-1/2 -translate-x-1/2" style={{ color: "#fbbf24" }} />
                  )}
                  <span
                    className="inline-flex items-center justify-center rounded-full font-bold"
                    style={{
                      width: u.rank === 1 ? 72 : 60,
                      height: u.rank === 1 ? 72 : 60,
                      fontSize: u.rank === 1 ? 26 : 22,
                      color: "#0a0a0a",
                      background: p.grad,
                      boxShadow: `0 0 0 4px var(--nl-bg), 0 0 0 5px ${p.ring}, 0 12px 40px -8px ${p.ring}`,
                    }}
                  >
                    {name[0]?.toUpperCase()}
                  </span>
                </div>
                <div className="max-w-full truncate px-1 font-semibold nl-text">{name}</div>
                <div className="nl-mono text-sm" style={{ color: "var(--nl-lime)" }}>{u.score} pts</div>
                <div
                  className="nl-card mt-3 flex w-full items-start justify-center pt-4"
                  style={{ height: p.height, borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderColor: p.ring }}
                >
                  <span className="nl-display text-3xl font-bold" style={{ background: p.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                    {p.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full table */}
      <div className="nl-card nl-fade-in mt-6" style={{ animationDelay: "160ms" }}>
        <div className="nl-section-head">
          <Medal size={14} /> All rankings
          <span className="ml-auto flex items-center gap-2 normal-case tracking-normal nl-dim" style={{ color: "var(--nl-lime)" }}>
            <span className="nl-pulse-dot" /> live
          </span>
        </div>
        <div className="grid grid-cols-[64px_1fr_auto] gap-4 px-5 py-3 nl-label" style={{ borderBottom: "1px solid var(--nl-line)" }}>
          <span>Rank</span>
          <span>User</span>
          <span>Score</span>
        </div>
        {leaderboard.map((u, i) => {
          const name = nameOf(u);
          const isMe = me && name === me;
          return (
            <Link
              key={u.userId}
              to={`/profile/${name}`}
              className="grid grid-cols-[64px_1fr_auto] items-center gap-4 px-5 py-3 transition-colors hover:bg-white/[0.03]"
              style={{
                borderBottom: i === leaderboard.length - 1 ? "none" : "1px solid var(--nl-line)",
                background: isMe ? "linear-gradient(90deg, rgba(200,242,61,.12), transparent)" : undefined,
              }}
            >
              <span className="nl-mono text-sm" style={{ color: u.rank <= 3 ? "var(--nl-lime)" : "var(--nl-dim)" }}>
                {String(u.rank).padStart(2, "0")}
              </span>
              <span className="flex min-w-0 items-center gap-3">
                <Avatar name={name} i={i} size={32} />
                <span className="truncate font-medium nl-text">{name}</span>
                {isMe && <span className="nl-badge lime">you</span>}
              </span>
              <span className="nl-mono text-sm font-semibold nl-text">{u.score}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
