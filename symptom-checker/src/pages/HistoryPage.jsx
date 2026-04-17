import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHistory, clearHistory } from "../utils/history";
import ResultCharts from "../components/ResultCharts";
import toast from "react-hot-toast";
import {
  RiCalendarLine, RiHeartLine, RiFileListLine,
  RiDeleteBinLine, RiCloseLine, RiHeartPulseLine,
  RiTimeLine, RiArrowRightLine, RiShieldCheckLine,
  RiStethoscopeLine, RiBarChartLine,
} from "react-icons/ri";

const riskStyle = {
  high:   "badge-high",
  medium: "badge-medium",
  low:    "badge-low",
};

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState(getHistory);
  const [selected, setSelected] = useState(null);

  function handleClear() {
    if (!window.confirm("Clear all history? This cannot be undone.")) return;
    clearHistory(); setHistory([]);
    toast.success("History cleared.");
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-9 h-9 bg-primary-50 rounded-xl flex items-center justify-center">
              <RiFileListLine className="w-5 h-5 text-primary-600" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-800">Analysis History</h1>
          </div>
          <p className="text-slate-400 text-sm pl-0.5">{history.length} check{history.length !== 1 ? "s" : ""} recorded</p>
        </div>
        <div className="flex gap-2">
          {history.length > 0 && (
            <button onClick={handleClear} className="btn-danger text-xs px-4 py-2 flex items-center gap-1.5">
              <RiDeleteBinLine className="w-3.5 h-3.5" /> Clear All
            </button>
          )}
          <button onClick={() => navigate("/dashboard/checker")} className="btn-primary text-xs px-4 py-2 flex items-center gap-1.5">
            <RiHeartLine className="w-3.5 h-3.5" /> New Check
          </button>
        </div>
      </div>

      {/* Empty state */}
      {history.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center animate-fade-up shadow-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <RiFileListLine className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">No history yet</h3>
          <p className="text-slate-400 text-sm mb-6 max-w-xs mx-auto">Your symptom check history will appear here after your first analysis.</p>
          <button onClick={() => navigate("/dashboard/checker")} className="btn-primary">
            <RiStethoscopeLine className="w-4 h-4" /> Start First Check
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((entry, i) => (
            <div
              key={entry.id}
              onClick={() => setSelected(entry)}
              className="bg-white rounded-2xl border border-slate-100 p-5 cursor-pointer hover:shadow-lg hover:shadow-slate-200/60 hover:border-primary-100 hover:-translate-y-0.5 transition-all duration-200 animate-fade-up group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <RiCalendarLine className="w-3.5 h-3.5" />
                  {new Date(entry.date).toLocaleString()}
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-primary-50 text-primary-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    {entry.results?.length} conditions
                  </span>
                  <RiArrowRightLine className="w-4 h-4 text-slate-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Symptoms</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {entry.symptoms?.map((s) => (
                  <span key={s} className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full font-medium">{s}</span>
                ))}
              </div>

              {entry.results?.[0] && (
                <div className="flex items-center gap-4 bg-gradient-to-r from-slate-50 to-primary-50 border border-primary-100/50 rounded-xl px-4 py-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                    <RiHeartPulseLine className="w-4 h-4 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Top Match</div>
                    <div className="text-sm font-bold text-slate-800 truncate mt-0.5">{entry.results[0].name}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-lg font-extrabold text-primary-600">{Math.round(entry.results[0].probability * 100)}%</span>
                    <span className={riskStyle[entry.results[0].risk_level?.toLowerCase()]}>{entry.results[0].risk_level}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            {/* Modal header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100 sticky top-0 bg-white/95 backdrop-blur z-10 rounded-t-3xl">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary-50 rounded-xl flex items-center justify-center">
                  <RiBarChartLine className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <div className="font-extrabold text-slate-800">Analysis Detail</div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                    <RiTimeLine className="w-3 h-3" />
                    {new Date(selected.date).toLocaleString()}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors">
                <RiCloseLine className="w-4 h-4" />
              </button>
            </div>

            <div className="p-7">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <RiStethoscopeLine className="w-3.5 h-3.5" /> Symptoms Analyzed
              </p>
              <div className="flex flex-wrap gap-2 mb-7">
                {selected.symptoms?.map((s) => (
                  <span key={s} className="bg-primary-50 border border-primary-200 text-primary-700 text-xs font-semibold px-3 py-1.5 rounded-full">{s}</span>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <RiShieldCheckLine className="w-4 h-4 text-emerald-500" />
                <p className="font-bold text-slate-800">Possible Conditions</p>
              </div>
              <div className="space-y-3 mb-6">
                {selected.results?.map((r) => (
                  <div key={r.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex justify-between items-start mb-2.5">
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 bg-white rounded-lg border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                          <RiHeartPulseLine className="w-3.5 h-3.5 text-primary-500" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-slate-800">{r.name}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{r.common_name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        <span className={riskStyle[r.risk_level?.toLowerCase()]}>{r.risk_level}</span>
                        <span className="font-extrabold text-primary-600 text-sm">{Math.round(r.probability * 100)}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary-500 to-accent rounded-full transition-all duration-700" style={{ width: `${Math.round(r.probability * 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <ResultCharts results={selected.results} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
