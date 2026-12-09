import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import API from "../api/api";
import {
  ChevronLeft,
  Play,
  Send,
  Terminal,
  BookOpen,
  CheckCircle2,
  XCircle,
  Loader2,
  EyeOff,
} from "lucide-react";
import { NERDLAB_THEME, defineNerdlabTheme } from "../lib/monacoTheme";

const DIFF_CLASS = { Easy: "easy", Medium: "medium", Hard: "hard" };

const fallbackTemplates = {
  python: `# Write your Python code here\nprint("Hello NerdLab")`,
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello NerdLab";\n    return 0;\n}`,
  java: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello NerdLab");\n    }\n}`,
};

export default function QuestionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [isRunning, setIsRunning] = useState(false);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(true);

  // Judge response
  const [testResults, setTestResults] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuestion();
  }, [id]);

  useEffect(() => {
    if (!question) return;

    try {
      const parsed = question.starterCode
        ? JSON.parse(question.starterCode)
        : null;

      setCode(parsed?.[language] || fallbackTemplates[language]);
    } catch (err) {
      console.error("Starter code parse error:", err);
      setCode(fallbackTemplates[language]);
    }
  }, [language, question]);

  const fetchQuestion = async () => {
    try {
      setIsLoadingQuestion(true);
      setError("");
      setTestResults(null);

      const res = await API.get(`/questions/${id}`);
      setQuestion(res.data.question);
    } catch (error) {
      console.error("Error fetching question:", error);
      setError("Failed to load question.");
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  const runCode = async () => {
    try {
      setIsRunning(true);
      setError("");
      setTestResults(null);

      const res = await API.post(`/run/${id}`, {
        code,
        language,
      });

      setTestResults(res.data);
    } catch (error) {
      console.error("Run Error:", error);

      const backendMessage =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        "Execution Failed";

      setError(backendMessage);
    } finally {
      setIsRunning(false);
    }
  };

  const submitCode = async () => {
    try {
      setIsRunning(true);
      setError("");
      setTestResults(null);

      const res = await API.post(`/submit/${id}`, {
        code,
        language,
      });

      // Only verdict info
      setTestResults({
        passed: res.data.passed,
        total: res.data.total,
        results: [],
        verdict: res.data.verdict,
      });
    } catch (error) {
      console.error("Submit Error:", error);

      const backendMessage =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        "Submission Failed";

      setError(backendMessage);
    } finally {
      setIsRunning(false);
    }
  };

  if (!question) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        {error ? (
          <>
            <XCircle size={36} style={{ color: "var(--nl-err)" }} />
            <p style={{ color: "#fda4af" }}>{error}</p>
            <button onClick={() => navigate("/questions")} className="nl-btn nl-btn-ghost nl-btn-sm">
              <ChevronLeft size={15} /> Back to problems
            </button>
          </>
        ) : (
          <>
            <Loader2 size={28} className="nl-spin" style={{ color: "var(--nl-lime)" }} />
            <p className="nl-mono text-sm nl-muted">{isLoadingQuestion ? "Loading NerdLab workspace…" : "Preparing…"}</p>
          </>
        )}
      </div>
    );
  }

  const allPassed = testResults && testResults.passed === testResults.total;

  return (
    <div className="flex h-full flex-col">
      {/* Workspace toolbar */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5"
        style={{ borderBottom: "1px solid var(--nl-line)", background: "rgba(13,15,20,.6)" }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <button onClick={() => navigate("/questions")} className="nl-icon-btn" title="All problems">
            <ChevronLeft size={18} />
          </button>
          <span className="h-5 w-px" style={{ background: "var(--nl-line-strong)" }} />
          <h1 className="nl-display truncate text-[15px] font-semibold nl-text">{question.title}</h1>
          <span className={`nl-badge hidden sm:inline-flex ${DIFF_CLASS[question.difficulty] || "medium"}`}>
            {question.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="nl-select" aria-label="Language">
            <option value="python">Python 3</option>
            <option value="cpp">C++ 17</option>
            <option value="java">Java 17</option>
          </select>

          <button onClick={runCode} disabled={isRunning} className="nl-btn nl-btn-ghost nl-btn-sm">
            {isRunning ? <Loader2 size={14} className="nl-spin" /> : <Play size={14} fill="currentColor" />}
            Run
          </button>
          <button onClick={submitCode} disabled={isRunning} className="nl-btn nl-btn-primary nl-btn-sm">
            <Send size={14} /> Submit
          </button>
        </div>
      </header>

      {/* Main workspace */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 lg:flex-row lg:overflow-hidden">
        {/* Left: description */}
        <section className="nl-card-solid flex min-h-[320px] flex-col overflow-hidden lg:min-h-0 lg:w-[42%]">
          <div className="nl-section-head" style={{ padding: "11px 18px" }}>
            <BookOpen size={14} /> Description
          </div>

          <div className="nl-scroll flex-1 overflow-y-auto p-6 md:p-7">
            <h2 className="nl-display text-2xl font-bold nl-text">{question.title}</h2>

            <div className="mt-3 mb-6 flex flex-wrap gap-2">
              <span className={`nl-badge ${DIFF_CLASS[question.difficulty] || "medium"}`}>{question.difficulty}</span>
              <span className="nl-badge cyan">{question.topic}</span>
            </div>

            <p className="whitespace-pre-wrap text-[15px] leading-relaxed" style={{ color: "#c3c7d1" }}>
              {question.description}
            </p>

            {question.examples && question.examples.length > 0 && (
              <div className="mt-8 space-y-4">
                <h3 className="nl-label">Examples</h3>

                {question.examples.map((ex, index) => (
                  <div key={ex.id} className="nl-inset p-4">
                    <p className="mb-3 text-sm font-semibold nl-text">Example {index + 1}</p>

                    <div className="mb-3">
                      <p className="nl-label mb-1.5" style={{ fontSize: 10 }}>Input</p>
                      <pre className="nl-pre" style={{ color: "#bef264" }}>{ex.input}</pre>
                    </div>

                    <div className="mb-3">
                      <p className="nl-label mb-1.5" style={{ fontSize: 10 }}>Output</p>
                      <pre className="nl-pre" style={{ color: "#7dd3fc" }}>{ex.output}</pre>
                    </div>

                    {ex.explanation && (
                      <div>
                        <p className="nl-label mb-1.5" style={{ fontSize: 10 }}>Explanation</p>
                        <p className="text-sm nl-muted">{ex.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Right: editor + console */}
        <section className="flex min-h-[560px] flex-col gap-3 lg:min-h-0 lg:flex-1">
          <div className="nl-card-solid relative flex min-h-[300px] flex-1 flex-col overflow-hidden">
            <div
              className="flex items-center justify-between px-4 py-2"
              style={{ borderBottom: "1px solid var(--nl-line)" }}
            >
              <span className="nl-mono text-xs nl-text">
                {language === "java" ? "Main.java" : language === "cpp" ? "main.cpp" : "main.py"}
              </span>
              <span className="nl-mono text-[11px] nl-dim">sandboxed · no network</span>
            </div>
            <div className="min-h-0 flex-1">
              <Editor
                height="100%"
                language={language === "cpp" ? "cpp" : language}
                theme={NERDLAB_THEME}
                beforeMount={defineNerdlabTheme}
                value={code}
                onChange={(value) => setCode(value || "")}
                options={{
                  fontSize: 14.5,
                  fontFamily: "'JetBrains Mono', Fira Code, monospace",
                  fontLigatures: true,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16 },
                  lineNumbers: "on",
                  cursorSmoothCaretAnimation: "on",
                  renderLineHighlight: "all",
                }}
              />
            </div>
          </div>

          {/* Console */}
          <div className="nl-card-solid relative flex h-[38%] min-h-[220px] flex-col overflow-hidden" style={{ background: "var(--nl-sunken)" }}>
            {isRunning && (
              <div className="absolute left-0 right-0 top-0 h-[2px] overflow-hidden">
                <div className="h-full w-1/3 nl-scanbar" />
              </div>
            )}
            <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: "1px solid var(--nl-line)" }}>
              <div className="nl-label flex items-center gap-2" style={{ color: "var(--nl-muted)" }}>
                <Terminal size={14} style={{ color: "var(--nl-lime)" }} /> Result
              </div>

              {testResults && (
                <span className={`nl-badge ${allPassed ? "ok" : "err"}`}>
                  {allPassed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  {testResults.verdict
                    ? `${testResults.verdict} (${testResults.passed}/${testResults.total})`
                    : `Passed: ${testResults.passed} / ${testResults.total}`}
                </span>
              )}
            </div>

            <div className="nl-scroll flex-1 overflow-y-auto p-4 nl-mono">
              {/* Loading */}
              {isRunning && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-sm" style={{ color: "var(--nl-lime)" }}>
                  <Loader2 size={26} className="nl-spin" />
                  Judging test cases in the sandbox…
                </div>
              )}

              {/* Error */}
              {!isRunning && error && (
                <div className="rounded-xl p-4" style={{ background: "rgba(251,113,133,.08)", border: "1px solid rgba(251,113,133,.25)" }}>
                  <div className="nl-label" style={{ color: "var(--nl-err)" }}>Runtime error</div>
                  <pre className="nl-pre mt-2" style={{ color: "#fda4af" }}>{error}</pre>
                </div>
              )}

              {/* Run mode: per-case details */}
              {!isRunning && testResults && testResults.results && testResults.results.length > 0 && (
                <div className="space-y-3">
                  {testResults.results.map((test, idx) => (
                    <div key={idx} className="nl-inset nl-fade-in overflow-hidden" style={{ animationDelay: `${idx * 70}ms` }}>
                      <div className="flex items-center justify-between px-4 py-2.5" style={{ background: "rgba(255,255,255,.02)" }}>
                        <div className="flex items-center gap-2.5">
                          {test.passed ? (
                            <CheckCircle2 size={16} style={{ color: "var(--nl-ok)" }} />
                          ) : (
                            <XCircle size={16} style={{ color: "var(--nl-err)" }} />
                          )}
                          <span className="text-sm font-semibold" style={{ color: test.passed ? "var(--nl-ok)" : "var(--nl-err)" }}>
                            Case {idx + 1}
                          </span>
                        </div>
                        {test.hidden && (
                          <span className="nl-badge"><EyeOff size={11} /> Hidden</span>
                        )}
                      </div>

                      {!test.hidden ? (
                        <div className="grid grid-cols-1 gap-3 p-4 text-[12.5px] md:grid-cols-3">
                          <div>
                            <div className="nl-label mb-1.5" style={{ fontSize: 10 }}>Input</div>
                            <pre className="nl-pre">{test.input || "n/a"}</pre>
                          </div>
                          <div>
                            <div className="nl-label mb-1.5" style={{ fontSize: 10 }}>Expected</div>
                            <pre className="nl-pre">{test.expected}</pre>
                          </div>
                          <div>
                            <div className="nl-label mb-1.5" style={{ fontSize: 10 }}>Actual</div>
                            <pre
                              className="nl-pre"
                              style={{
                                color: test.passed ? "#86efac" : "#fda4af",
                                borderColor: test.passed ? "rgba(74,222,128,.25)" : "rgba(251,113,133,.3)",
                              }}
                            >
                              {test.output}
                            </pre>
                          </div>
                        </div>
                      ) : (
                        <div className="px-4 py-3 text-xs italic nl-dim">
                          Inputs/outputs hidden to prevent hard-coding.
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Submit mode: verdict only */}
              {!isRunning && testResults && (!testResults.results || testResults.results.length === 0) && (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center nl-fade-in">
                  {allPassed ? (
                    <>
                      <CheckCircle2 size={34} style={{ color: "var(--nl-lime)" }} />
                      <div className="nl-display text-3xl font-bold nl-grad-text">Accepted</div>
                      <div className="text-sm nl-muted">All test cases passed — your profile has been updated.</div>
                    </>
                  ) : (
                    <>
                      <XCircle size={34} style={{ color: "var(--nl-err)" }} />
                      <div className="nl-display text-3xl font-bold" style={{ color: "var(--nl-err)" }}>Wrong Answer</div>
                      <div className="text-sm nl-muted">
                        {testResults.passed} of {testResults.total} test cases passed.
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Empty */}
              {!isRunning && !testResults && !error && (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-sm nl-dim">
                  <Terminal size={28} style={{ opacity: 0.35 }} />
                  <span>
                    Hit <span className="nl-text">Run</span> to test the examples, or <span style={{ color: "var(--nl-lime)" }}>Submit</span> to be judged.
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
