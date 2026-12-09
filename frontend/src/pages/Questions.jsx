import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, LayoutGrid, Code2, BrainCircuit, NotebookPen } from "lucide-react";

const TABS = [
  { key: "DSA", label: "DSA", icon: Code2 },
  { key: "ML", label: "Machine Learning", icon: BrainCircuit },
];

const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [tab, setTab] = useState("DSA");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions(tab);
  }, [tab]);

  const fetchQuestions = async (type) => {
    try {
      setLoading(true);
      const res = await API.get("/questions", { params: { type } });
      setQuestions(res.data.questions || []);
    } catch (error) {
      console.error("Error fetching questions:", error);
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const openQuestion = (q) =>
    navigate(q.type === "ML" ? `/ml/questions/${q.id}` : `/questions/${q.id}`);

  const diffClass = (diff) => {
    const d = diff?.toLowerCase();
    if (d === "easy") return "easy";
    if (d === "hard") return "hard";
    return "medium";
  };

  const visible = questions.filter((q) =>
    q.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const counts = visible.reduce(
    (acc, q) => {
      const d = diffClass(q.difficulty);
      acc[d] += 1;
      return acc;
    },
    { easy: 0, medium: 0, hard: 0 },
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      {/* Header */}
      <div className="nl-fade-in flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="nl-eyebrow"><b>●</b>Problem set</div>
          <h1 className="nl-h1 mt-4">
            Challenge <span className="nl-grad-text">Lab</span>
          </h1>
          <p className="nl-muted mt-3 max-w-lg">
            Pick a problem, write your solution, and let the sandbox judge it.
          </p>
        </div>

        <div className="nl-field w-full md:w-80">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search by title…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="nl-input"
          />
        </div>
      </div>

      {/* Tabs + counts */}
      <div className="nl-fade-in mt-9 mb-6 flex flex-wrap items-center justify-between gap-4" style={{ animationDelay: "80ms" }}>
        <div className="nl-tabs" role="tablist">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`nl-tab ${tab === t.key ? "is-active" : ""}`}
              >
                <Icon size={16} />
                {t.label}
              </button>
            );
          })}
        </div>

        {!loading && visible.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="nl-badge">{visible.length} problems</span>
            {counts.easy > 0 && <span className="nl-badge easy">{counts.easy} easy</span>}
            {counts.medium > 0 && <span className="nl-badge medium">{counts.medium} medium</span>}
            {counts.hard > 0 && <span className="nl-badge hard">{counts.hard} hard</span>}
          </div>
        )}
      </div>

      {/* List */}
      <div className="grid gap-3">
        {loading ? (
          [...Array(5)].map((_, i) => <div key={i} className="nl-skeleton h-[84px]" />)
        ) : visible.length === 0 ? (
          <div className="nl-empty">
            <LayoutGrid size={40} />
            <p>No questions found in the lab.</p>
          </div>
        ) : (
          visible.map((q, i) => (
            <div
              key={q.id}
              onClick={() => openQuestion(q)}
              onMouseMove={spotlight}
              className="nl-card nl-card-hover nl-spot nl-fade-in group flex items-center gap-5 px-5 py-4"
              style={{
                animationDelay: `${Math.min(i, 10) * 40}ms`,
                "--spot": q.type === "ML" ? "rgba(167,139,250,.12)" : "rgba(34,211,238,.10)",
              }}
            >
              <span className="nl-mono hidden w-8 shrink-0 text-sm nl-dim sm:block">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="truncate text-[17px] font-semibold nl-text">{q.title}</h3>
                  <span className={`nl-badge ${diffClass(q.difficulty || "Medium")}`}>
                    {q.difficulty || "Medium"}
                  </span>
                  {q.type === "ML" && (
                    <span className="nl-badge violet">
                      <NotebookPen size={11} /> Notebook
                    </span>
                  )}
                  {q.topic && q.topic !== "General" && (
                    <span className="nl-badge hidden sm:inline-flex">{q.topic}</span>
                  )}
                </div>
                <p className="mt-1.5 line-clamp-1 text-sm nl-muted">{q.description}</p>
              </div>

              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:translate-x-1"
                style={{ border: "1px solid var(--nl-line-strong)", color: "var(--nl-lime)" }}
              >
                <ArrowRight size={18} />
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
