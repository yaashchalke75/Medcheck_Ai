import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getHistory, clearHistory } from "../utils/history";
import toast from "react-hot-toast";
import {
  RiUser3Line, RiMailLine, RiShieldCheckLine, RiHeartLine,
  RiFileListLine, RiDeleteBinLine, RiLogoutBoxLine, RiHeartPulseLine,
  RiBarChartLine, RiCalendarLine, RiArrowRightLine, RiStarLine,
  RiAlertLine,
} from "react-icons/ri";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const history = getHistory();
  const [historyCleared, setHistoryCleared] = useState(false);

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "U";

  const totalChecks = historyCleared ? 0 : history.length;
  const totalSymptoms = historyCleared ? 0 : history.reduce((a, h) => a + (h.symptoms?.length || 0), 0);
  const highRisk = historyCleared ? 0 : history.reduce((a, h) => a + (h.results?.filter((r) => r.risk_level === "High").length || 0), 0);

  const stats = [
    { icon: RiHeartPulseLine, color: "text-blue-600", bg: "bg-blue-50", label: "Total Checks", value: totalChecks },
    { icon: RiBarChartLine,   color: "text-violet-600", bg: "bg-violet-50", label: "Symptoms Analyzed", value: totalSymptoms },
    { icon: RiCalendarLine,   color: "text-emerald-600", bg: "bg-emerald-50", label: "Member Since",
      value: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }) },
  ];

  function handleClearHistory() {
    if (!window.confirm("Clear all analysis history?")) return;
    clearHistory(); setHistoryCleared(true);
    toast.success("History cleared.");
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-up">
      {/* Profile hero card */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute top-1/2 right-8 -translate-y-1/2 opacity-10 pointer-events-none hidden sm:block">
            <RiUser3Line className="w-28 h-28 text-white" />
          </div>
          <div className="relative flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white font-extrabold text-3xl border-2 border-white/30 shadow-xl shadow-black/20 shrink-0">
              {initials}
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">{user?.name}</h2>
              <p className="text-primary-200 text-sm mt-1 flex items-center gap-1.5">
                <RiMailLine className="w-3.5 h-3.5" /> {user?.email}
              </p>
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Active Account
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  <RiStarLine className="w-3 h-3 text-amber-400" /> Free Plan
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 divide-x divide-slate-100">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="py-5 text-center px-2">
                <div className={`w-8 h-8 ${s.bg} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <div className="text-xl font-extrabold text-slate-800">{s.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Information */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <RiShieldCheckLine className="w-4 h-4 text-emerald-500" />
          <h3 className="font-bold text-slate-800">Account Information</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: "Full Name",     value: user?.name,    icon: RiUser3Line,      color: "text-blue-500",   bg: "bg-blue-50" },
            { label: "Email Address", value: user?.email,   icon: RiMailLine,       color: "text-violet-500", bg: "bg-violet-50" },
            { label: "Account Type",  value: "Free Plan",   icon: RiStarLine,       color: "text-amber-500",  bg: "bg-amber-50" },
            { label: "High Risk Flags", value: highRisk,    icon: RiAlertLine,      color: "text-red-500",    bg: "bg-red-50" },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.label} className="flex items-center gap-4 bg-slate-50 px-4 py-3.5 rounded-xl border border-slate-100 hover:border-primary-100 transition-colors">
                <div className={`w-9 h-9 ${f.bg} rounded-lg flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4 h-4 ${f.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-400 font-medium">{f.label}</div>
                  <div className="text-sm font-semibold text-slate-800 truncate">{f.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <RiArrowRightLine className="w-4 h-4 text-primary-500" />
          <h3 className="font-bold text-slate-800">Quick Navigation</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: RiHeartLine, label: "Symptom Checker", desc: "Start a new check", gradient: "from-blue-500 to-primary-600", action: () => navigate("/dashboard/checker") },
            { icon: RiFileListLine,    label: "History",          desc: "Review past checks", gradient: "from-emerald-500 to-teal-600", action: () => navigate("/dashboard/history") },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className="group flex items-center gap-3 bg-slate-50 hover:bg-primary-50 border border-slate-100 hover:border-primary-200 px-4 py-4 rounded-xl text-left transition-all hover:-translate-y-0.5"
              >
                <div className={`w-9 h-9 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center shadow-sm shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-700">{item.label}</div>
                  <div className="text-xs text-slate-400">{item.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border border-red-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <RiAlertLine className="w-4 h-4 text-red-500" />
          <h3 className="font-bold text-red-600">Danger Zone</h3>
        </div>
        <p className="text-xs text-slate-400 mb-5 leading-relaxed">These actions are permanent and cannot be undone. Proceed with caution.</p>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleClearHistory} className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
            <RiDeleteBinLine className="w-4 h-4" /> Clear History
          </button>
          <button
            onClick={() => { logout(); toast.success("Signed out."); }}
            className="flex items-center gap-2 bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            <RiLogoutBoxLine className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
