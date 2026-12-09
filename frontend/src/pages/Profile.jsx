import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/api";
import {
  Code2,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Award,
  Clock,
  Target,
  Zap,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────────────────────── */
const StatCard = ({ label, value, color, icon: Icon, delay }) => (
  <div className="nl-card nl-fade-in p-5" style={{ animationDelay: `${delay}ms` }}>
    <div className="nl-glow" style={{ width: 140, height: 140, top: -70, right: -50, background: color, opacity: 0.18 }} />
    <span
      className="relative flex h-10 w-10 items-center justify-center rounded-xl"
      style={{ background: `${color}1f`, color }}
    >
      <Icon size={19} />
    </span>
    <p className="nl-display relative mt-5 text-4xl font-bold nl-text">{value}</p>
    <p className="nl-label relative mt-1">{label}</p>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   DIFFICULTY BADGE
───────────────────────────────────────────────────────────── */
const DiffBadge = ({ difficulty }) => {
  const cls = { Easy: "easy", Medium: "medium", Hard: "hard" }[difficulty] || "medium";
  return <span className={`nl-badge ${cls}`}>{difficulty}</span>;
};

/* ─────────────────────────────────────────────────────────────
   SUBMISSION ROW
───────────────────────────────────────────────────────────── */
const SubmissionRow = ({ sub, last }) => {
  const accepted = sub.status === "Accepted";
  return (
    <div
      className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.025]"
      style={{ borderBottom: last ? "none" : "1px solid var(--nl-line)" }}
    >
      <div className="flex min-w-0 items-center gap-3">
        {accepted ? (
          <CheckCircle2 size={18} className="shrink-0" style={{ color: "var(--nl-ok)" }} />
        ) : (
          <XCircle size={18} className="shrink-0" style={{ color: "var(--nl-err)" }} />
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold nl-text">{sub.question?.title || "Unknown Problem"}</p>
          <div className="mt-1 flex items-center gap-2">
            {sub.question?.difficulty && <DiffBadge difficulty={sub.question.difficulty} />}
            <span className="nl-mono text-[11px] nl-dim">{sub.language}</span>
          </div>
        </div>
      </div>
      <span className={`nl-badge shrink-0 ${accepted ? "ok" : "err"}`}>{sub.status}</span>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   SOLVED PROGRESS BAR
───────────────────────────────────────────────────────────── */
const SolvedBar = ({ label, count, total, color }) => {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="nl-mono text-xs" style={{ color }}>{label}</span>
        <span className="text-sm font-semibold nl-text">
          {count} <span className="nl-dim text-xs font-normal">· {pct}%</span>
        </span>
      </div>
      <div className="nl-bar">
        <i style={{ width: `${pct}%`, background: color, boxShadow: `0 0 12px ${color}` }} />
      </div>
    </div>
  );
};

/* Acceptance-rate ring */
const Ring = ({ value }) => {
  const v = Math.max(0, Math.min(100, Number(value) || 0));
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="nl-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c8f23d" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r} fill="none" stroke="url(#nl-ring)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (v / 100) * c}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="nl-display text-2xl font-bold nl-text">{value ?? 0}%</span>
        <span className="nl-label" style={{ fontSize: 9 }}>accept</span>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   LOADING SKELETON
───────────────────────────────────────────────────────────── */
const Skeleton = () => (
  <div className="mx-auto max-w-5xl space-y-5 px-5 py-10 md:px-8 md:py-14">
    <div className="nl-skeleton h-44" />
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {[...Array(4)].map((_, i) => <div key={i} className="nl-skeleton h-36" />)}
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      <div className="nl-skeleton h-56" />
      <div className="nl-skeleton h-56 md:col-span-2" />
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   ERROR STATE
───────────────────────────────────────────────────────────── */
const ErrorState = ({ message }) => (
  <div className="mx-auto max-w-xl px-5 py-20">
    <div className="nl-empty">
      <AlertCircle size={44} style={{ color: "var(--nl-err)" }} />
      <p className="nl-display text-xl font-semibold nl-text">Oops! Something went wrong</p>
      <p style={{ color: "#fda4af" }}>{message}</p>
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   MAIN PROFILE PAGE
───────────────────────────────────────────────────────────── */
const Profile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await API.get(`/profile/${username}`);
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err?.response?.status === 404 ? "User not found" : "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchProfile();
  }, [username]);

  if (loading) return <Skeleton />;
  if (error) return <ErrorState message={error} />;
  if (!profile) return <ErrorState message="No profile data found" />;

  const totalProblems = (profile.easy ?? 0) + (profile.medium ?? 0) + (profile.hard ?? 0);

  const stats = [
    { label: "Total solved", value: profile.totalSolved ?? 0, icon: Target, color: "#c8f23d" },
    { label: "Easy solved", value: profile.easy ?? 0, icon: Zap, color: "#2dd4bf" },
    { label: "Medium solved", value: profile.medium ?? 0, icon: TrendingUp, color: "#fbbf24" },
    { label: "Hard solved", value: profile.hard ?? 0, icon: Award, color: "#fb7185" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-5 py-10 md:px-8 md:py-14">
      {/* Hero */}
      <div className="nl-card nl-fade-in flex flex-col gap-6 p-7 sm:flex-row sm:items-center md:p-8">
        <div className="nl-glow" style={{ width: 360, height: 360, top: -200, left: -120, background: "#a78bfa", opacity: 0.18 }} />
        <div className="nl-glow" style={{ width: 300, height: 300, bottom: -200, right: 40, background: "#c8f23d", opacity: 0.12 }} />

        <div className="relative shrink-0">
          <span
            className="nl-display flex h-24 w-24 items-center justify-center rounded-3xl text-5xl font-bold"
            style={{ color: "#0a0a0a", background: "linear-gradient(135deg,#c8f23d,#7ef0c4 55%,#22d3ee)", boxShadow: "0 16px 40px -12px rgba(200,242,61,.6)" }}
          >
            {profile.username?.[0]?.toUpperCase()}
          </span>
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="nl-eyebrow"><b>●</b>Developer profile</div>
          <h1 className="nl-h1 mt-2 truncate">{profile.username}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="nl-badge"><Code2 size={12} /> NerdLab member</span>
          </div>
        </div>

        <div className="relative">
          <Ring value={profile.acceptanceRate ?? 0} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => <StatCard key={s.label} {...s} delay={80 + i * 60} />)}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* Breakdown */}
        <div className="nl-card nl-fade-in" style={{ animationDelay: "320ms" }}>
          <div className="nl-section-head"><Target size={14} /> Breakdown</div>
          <div className="p-5">
            {totalProblems === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm nl-dim">No problems solved yet</p>
                <Link to="/questions" className="nl-btn nl-btn-primary nl-btn-sm mt-4">
                  Start solving <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                <SolvedBar label="Easy" count={profile.easy ?? 0} total={totalProblems} color="#2dd4bf" />
                <SolvedBar label="Medium" count={profile.medium ?? 0} total={totalProblems} color="#fbbf24" />
                <SolvedBar label="Hard" count={profile.hard ?? 0} total={totalProblems} color="#fb7185" />
              </div>
            )}
          </div>
        </div>

        {/* Recent submissions */}
        <div className="nl-card nl-fade-in md:col-span-2" style={{ animationDelay: "380ms" }}>
          <div className="nl-section-head"><Clock size={14} /> Recent submissions</div>
          {!profile.recentSubmissions || profile.recentSubmissions.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 nl-dim">
              <Code2 size={30} />
              <p className="text-sm">No submissions yet</p>
            </div>
          ) : (
            <div>
              {profile.recentSubmissions.map((sub, i) => (
                <SubmissionRow key={sub.id} sub={sub} last={i === profile.recentSubmissions.length - 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
