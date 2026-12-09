import { useState } from "react";
import API from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  User,
  Loader2,
  Container,
  Trophy,
  FlaskConical,
} from "lucide-react";
import BrandMark from "../components/BrandMark";

const perks = [
  { icon: Container, color: "#22d3ee", title: "Sandboxed judge", text: "Python, C++ and Java run in isolated Docker containers." },
  { icon: FlaskConical, color: "#a78bfa", title: "ML notebooks", text: "Train models and get scored on a hidden test set." },
  { icon: Trophy, color: "#c8f23d", title: "Leaderboard", text: "Earn 10 / 30 / 50 points for Easy / Medium / Hard." },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  const [notification, setNotification] = useState({ message: "", type: "" });

  const navigate = useNavigate();

  const showToast = (msg, type) => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification({ message: "", type: "" }), 4000);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";
      const res = await API.post(endpoint, {
        email,
        password,
        ...(isSignup && { username }), // only send on signup
      });

      if (!isSignup) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", res.data.username);
        navigate("/questions");
      } else {
        showToast("Account created successfully! Please login.", "success");
        setIsSignup(false);
        setPassword("");
        setUsername("");
      }
    } catch (err) {
      const errorMsg = err?.response?.data?.error || "Authentication failed";
      showToast(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    setNotification({ message: "", type: "" });
    setUsername("");
  };

  return (
    <div className="nl-auth">
      {/* Toast */}
      {notification.message && (
        <div className={`nl-toast ${notification.type === "error" ? "err" : "ok"}`} role="status">
          {notification.type === "error" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          {notification.message}
        </div>
      )}

      {/* Left: brand panel */}
      <aside className="nl-auth-art">
        <div className="nl-ambient" style={{ position: "absolute" }} aria-hidden>
          <div className="grid" />
          <div className="glow g1" />
          <div className="glow g2" />
        </div>

        <Link to="/" className="nl-brand">
          <BrandMark size={34} />
          NerdLab
        </Link>

        <div className="my-auto py-16 max-w-xl">
          <div className="nl-eyebrow"><b>●</b>{isSignup ? "Join the lab" : "Welcome back"}</div>
          <h1 className="nl-display mt-5" style={{ fontSize: "clamp(44px, 4.6vw, 64px)", fontWeight: 700, lineHeight: 0.98 }}>
            Write it. Run it.
            <br />
            <span className="nl-grad-text">Rank it.</span>
          </h1>
          <p className="nl-muted mt-6 text-lg leading-relaxed max-w-md">
            Practice data structures, algorithms and machine learning — judged in a real sandbox.
          </p>

          <div className="mt-10 grid gap-3">
            {perks.map(({ icon: Icon, color, title, text }) => (
              <div key={title} className="nl-card flex items-center gap-4 p-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${color}1f`, color }}
                >
                  <Icon size={19} />
                </span>
                <div>
                  <div className="font-semibold nl-text">{title}</div>
                  <div className="text-sm nl-muted">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="nl-mono text-xs nl-dim">$ docker run --rm --network none nerdlab/you</p>
      </aside>

      {/* Right: form */}
      <main className="nl-auth-form">
        <div className="nl-ambient lg:hidden" style={{ position: "absolute" }} aria-hidden>
          <div className="glow g1" />
          <div className="glow g2" />
        </div>

        <div className="w-full max-w-md nl-fade-in" key={isSignup ? "signup" : "login"}>
          <Link to="/" className="nl-brand lg:hidden mb-10">
            <BrandMark size={32} />
            NerdLab
          </Link>

          <h2 className="nl-display text-4xl font-bold nl-text">
            {isSignup ? "Create your account" : "Log in to NerdLab"}
          </h2>
          <p className="nl-muted mt-3">
            {isSignup ? "Start solving in less than a minute." : "Pick up right where you left off."}
          </p>

          <form className="mt-9 space-y-5" onSubmit={handleAuth}>
            {isSignup && (
              <div>
                <label className="nl-label block mb-2" htmlFor="username">Username</label>
                <div className="nl-field">
                  <User size={18} />
                  <input
                    id="username"
                    type="text"
                    required={isSignup}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="nl-input"
                    placeholder="codenerd123"
                    autoComplete="username"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="nl-label block mb-2" htmlFor="email">Email</label>
              <div className="nl-field">
                <Mail size={18} />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="nl-input"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label className="nl-label block mb-2" htmlFor="password">Password</label>
              <div className="nl-field">
                <Lock size={18} />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="nl-input"
                  placeholder="••••••••"
                  autoComplete={isSignup ? "new-password" : "current-password"}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="nl-btn nl-btn-primary nl-btn-block" style={{ height: 52 }}>
              {loading ? (
                <>
                  <Loader2 size={18} className="nl-spin" /> Processing…
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Log in"} <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 text-center text-sm nl-muted" style={{ borderTop: "1px solid var(--nl-line)" }}>
            {isSignup ? "Already have an account?" : "New to NerdLab?"}{" "}
            <button onClick={toggleMode} className="font-semibold" style={{ color: "var(--nl-lime)" }}>
              {isSignup ? "Log in" : "Create an account"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
