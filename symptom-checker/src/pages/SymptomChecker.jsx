import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { SYMPTOMS_LIST } from "../services/mockData";
import { fetchSymptomAnalysis } from "../services/api";
import { saveHistoryEntry } from "../utils/history";
import ResultCharts from "../components/ResultCharts";
import {
  RiSearchLine, RiCloseLine, RiCheckLine, RiBrainLine,
  RiStethoscopeLine, RiArrowRightLine, RiFileListLine,
  RiRefreshLine, RiAlertLine, RiShieldCheckLine,
  RiHeartPulseLine, RiDeleteBinLine,
} from "react-icons/ri";

const STEP_SELECT = 1;
const STEP_ANALYZE = 2;
const STEP_RESULTS = 3;

function useDebounce(fn, delay) {
  const timer = useRef(null);
  return useCallback((...args) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => fn(...args), delay);
  }, [fn, delay]);
}

const riskStyle = {
  high:   { badge: "badge-high",   bar: "from-red-400 to-red-500",     icon: "text-red-500" },
  medium: { badge: "badge-medium", bar: "from-amber-400 to-amber-500", icon: "text-amber-500" },
  low:    { badge: "badge-low",    bar: "from-emerald-400 to-emerald-500", icon: "text-emerald-500" },
};

const STEP_CONFIG = [
  { n: 1, label: "Select Symptoms", icon: RiStethoscopeLine },
  { n: 2, label: "Analyzing",       icon: RiBrainLine },
  { n: 3, label: "View Results",    icon: RiShieldCheckLine },
];

export default function SymptomChecker() {
  const navigate = useNavigate();
  const [step, setStep] = useState(STEP_SELECT);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState([]);
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const doFilter = useCallback((q) => {
    if (!q.trim()) { setFiltered([]); setShowDropdown(false); return; }
    const f = SYMPTOMS_LIST
      .filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) && !selected.find((sel) => sel.id === s.id))
      .slice(0, 8);
    setFiltered(f);
    setShowDropdown(true);
  }, [selected]);

  const debouncedFilter = useDebounce(doFilter, 250);

  function handleQueryChange(e) {
    setQuery(e.target.value);
    debouncedFilter(e.target.value);
  }

  function selectSymptom(symptom) {
    if (selected.find((s) => s.id === symptom.id)) return;
    setSelected((p) => [...p, symptom]);
    setQuery(""); setFiltered([]); setShowDropdown(false);
  }

  function toggleSymptom(symptom) {
    if (selected.find((s) => s.id === symptom.id))
      setSelected((p) => p.filter((s) => s.id !== symptom.id));
    else
      setSelected((p) => [...p, symptom]);
  }

  async function handleAnalyze() {
    if (!selected.length) { toast.error("Select at least one symptom."); return; }
    setStep(STEP_ANALYZE);
    try {
      const res = await fetchSymptomAnalysis(selected.map((s) => s.id));
      setResults(res);
      saveHistoryEntry({ symptoms: selected.map((s) => s.name), symptomIds: selected.map((s) => s.id), results: res });
      setStep(STEP_RESULTS);
      toast.success("Analysis complete!");
    } catch (err) {
      toast.error(err.message || "Analysis failed.");
      setStep(STEP_SELECT);
    }
  }

  function handleReset() {
    setStep(STEP_SELECT); setSelected([]); setResults([]); setQuery("");
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Step progress */}
      <div className="flex items-center mb-8 bg-white rounded-2xl border border-slate-100 p-4">
        {STEP_CONFIG.map((cfg, i) => {
          const done = step > cfg.n;
          const active = step === cfg.n;
          const Icon = cfg.icon;
          return (
            <div key={cfg.n} className="flex items-center flex-1">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                  done   ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                  : active ? "bg-primary-600 text-white shadow-md shadow-primary-600/30 ring-4 ring-primary-100"
                  : "bg-slate-100 text-slate-400"
                }`}>
                  {done ? <RiCheckLine className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <span className={`text-xs font-semibold hidden sm:block ${active ? "text-primary-600" : done ? "text-emerald-600" : "text-slate-400"}`}>
                  {cfg.label}
                </span>
              </div>
              {i < 2 && <div className={`flex-1 h-0.5 mx-3 rounded-full transition-colors ${done ? "bg-emerald-400" : "bg-slate-100"}`} />}
            </div>
          );
        })}
      </div>

      {/* ── Step 1: Select ── */}
      {step === STEP_SELECT && (
        <div className="bg-white rounded-2xl border border-slate-100 p-7 animate-fade-up shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
              <RiStethoscopeLine className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-800">Select Your Symptoms</h2>
              <p className="text-slate-400 text-xs mt-0.5">Search or click from the list. Select all that apply.</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              className="w-full pl-11 pr-4 py-3.5 border-2 border-slate-200 rounded-xl text-sm text-slate-800 bg-slate-50 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100 transition-all placeholder-slate-400"
              placeholder="Search symptoms (e.g. headache, fever…)"
              value={query}
              onChange={handleQueryChange}
              onFocus={() => query && setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
            />
            {showDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl max-h-52 overflow-y-auto z-20 animate-fade-up">
                {filtered.length > 0 ? filtered.map((s) => (
                  <div key={s.id} onMouseDown={() => selectSymptom(s)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 cursor-pointer hover:bg-primary-50 hover:text-primary-700 transition-colors">
                    <RiHeartPulseLine className="w-4 h-4 text-slate-300" />
                    {s.name}
                  </div>
                )) : (
                  <div className="px-4 py-5 text-sm text-slate-400 text-center">No results for "{query}"</div>
                )}
              </div>
            )}
          </div>

          {/* Selected chips */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Selected Symptoms</span>
              {selected.length > 0 && (
                <button onClick={() => setSelected([])} className="flex items-center gap-1 text-xs text-red-500 font-semibold hover:underline">
                  <RiDeleteBinLine className="w-3.5 h-3.5" /> Clear all
                </button>
              )}
            </div>
            <div className="min-h-[56px] p-3 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-wrap gap-2 transition-colors">
              {selected.length === 0 && (
                <span className="text-xs text-slate-400 self-center mx-auto">No symptoms selected yet — search or click below</span>
              )}
              {selected.map((s) => (
                <span key={s.id} className="inline-flex items-center gap-1.5 bg-primary-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full animate-fade-in">
                  {s.name}
                  <button onClick={() => toggleSymptom(s)} className="text-white/70 hover:text-white ml-0.5">
                    <RiCloseLine className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* All symptoms */}
          <div className="mb-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2.5">Common Symptoms — click to add</p>
            <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto pr-1">
              {SYMPTOMS_LIST.map((s) => {
                const sel = !!selected.find((x) => x.id === s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSymptom(s)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      sel
                        ? "bg-primary-600 text-white border-primary-600 shadow-sm shadow-primary-600/20"
                        : "bg-white text-slate-500 border-slate-200 hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50"
                    }`}
                  >
                    {sel && <RiCheckLine className="w-3 h-3" />}
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <RiStethoscopeLine className="w-4 h-4" />
              <strong className="text-primary-600">{selected.length}</strong> symptom{selected.length !== 1 ? "s" : ""} selected
            </div>
            <button
              className="btn-primary"
              onClick={handleAnalyze}
              disabled={selected.length === 0}
            >
              <RiBrainLine className="w-4 h-4" />
              Analyze Symptoms
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ── Step 2: Analyzing ── */}
      {step === STEP_ANALYZE && (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 flex flex-col items-center justify-center text-center animate-fade-in shadow-sm">
          <div className="relative mb-6">
            <div className="w-20 h-20 border-4 border-slate-100 border-t-primary-600 rounded-full animate-spin-border" />
            <div className="absolute inset-0 flex items-center justify-center">
              <RiBrainLine className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          <div className="flex gap-2 mb-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2.5 h-2.5 bg-primary-600 rounded-full animate-bounce-dot" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 mb-2">AI Analyzing Your Symptoms</h3>
          <p className="text-sm text-slate-400 mb-4">Processing <strong className="text-primary-600">{selected.length}</strong> symptom{selected.length !== 1 ? "s" : ""} against medical database</p>
          <div className="flex flex-wrap gap-2 justify-center max-w-sm">
            {selected.map((s) => (
              <span key={s.id} className="bg-primary-50 border border-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">{s.name}</span>
            ))}
          </div>
        </div>
      )}

      {/* ── Step 3: Results ── */}
      {step === STEP_RESULTS && (
        <div className="bg-white rounded-2xl border border-slate-100 p-7 animate-fade-up shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <RiShieldCheckLine className="w-5 h-5 text-emerald-500" />
                <h2 className="text-xl font-extrabold text-slate-800">Analysis Complete</h2>
              </div>
              <p className="text-slate-400 text-sm">
                {selected.length} symptom{selected.length !== 1 ? "s" : ""} analyzed — {results.length} possible condition{results.length !== 1 ? "s" : ""} found
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={handleReset} className="btn-secondary text-xs px-4 py-2">
                <RiRefreshLine className="w-3.5 h-3.5" /> New Check
              </button>
              <button onClick={() => navigate("/dashboard/history")} className="btn-ghost text-xs px-4 py-2">
                <RiFileListLine className="w-3.5 h-3.5" /> History
              </button>
            </div>
          </div>

          {/* Symptom chips */}
          <div className="flex flex-wrap gap-2 mb-6 pb-5 border-b border-slate-100">
            {selected.map((s) => (
              <span key={s.id} className="bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold px-3 py-1.5 rounded-full">{s.name}</span>
            ))}
          </div>

          {/* Result cards */}
          <div className="space-y-3 mb-6">
            {results.map((r, i) => {
              const pct = Math.round(r.probability * 100);
              const risk = r.risk_level?.toLowerCase();
              const style = riskStyle[risk] || riskStyle.low;
              return (
                <div key={r.id} className="border border-slate-100 rounded-2xl p-5 hover:shadow-md hover:border-slate-200 hover:-translate-y-0.5 transition-all duration-200 animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 mt-0.5`}>
                        <RiHeartPulseLine className={`w-4 h-4 ${style.icon}`} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{r.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{r.common_name}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className={style.badge}>{r.risk_level} Risk</span>
                      <span className="text-lg font-extrabold text-primary-600">{pct}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${style.bar} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <ResultCharts results={results} />

          {/* Disclaimer */}
          <div className="mt-6 flex gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4">
            <RiAlertLine className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 leading-relaxed">
              <strong>Medical Disclaimer:</strong> This analysis is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
