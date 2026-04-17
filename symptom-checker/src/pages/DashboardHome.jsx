import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getHistory } from "../utils/history";
import {
  RiHeartLine, RiFileListLine, RiUser3Line,
  RiHeartPulseLine, RiAlertLine, RiCalendarLine,
  RiArrowRightLine, RiBarChartLine, RiSparklingLine,
  RiStethoscopeLine, RiTimeLine,
} from "react-icons/ri";

export default function DashboardHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const history = getHistory();
  const firstName = user?.name?.split(" ")[0] || "there";

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const stats = [
    {
      icon: RiHeartLine,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      val: history.length,
      label: "Total Checks",
      trend: "+2 this week",
      trendColor: "text-emerald-600",
    },
    {
      icon: RiBarChartLine,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      val: history.reduce((a, h) => a + (h.results?.length || 0), 0),
      label: "Conditions Found",
      trend: "Across all checks",
      trendColor: "text-slate-400",
    },
    {
      icon: RiAlertLine,
      iconBg: "bg-red-50",
      iconColor: "text-red-500",
      val: history.reduce((a, h) => a + (h.results?.filter((r) => r.risk_level === "High").length || 0), 0),
      label: "High Risk Flags",
      trend: "Needs attention",
      trendColor: "text-red-500",
    },
    {
      icon: RiCalendarLine,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      val: history[0] ? new Date(history[0].date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—",
      label: "Last Check",
      trend: history[0] ? "View details →" : "No checks yet",
      trendColor: history[0] ? "text-primary-600 cursor-pointer" : "text-slate-400",
    },
  ];

  const quickActions = [
    {
      icon: RiHeartLine,
      gradient: "from-blue-500 to-primary-600",
      glow: "shadow-blue-500/25",
      title: "New Symptom Check",
      desc: "AI-powered analysis in seconds",
      action: () => navigate("/dashboard/checker"),
    },
    {
      icon: RiFileListLine,
      gradient: "from-emerald-500 to-teal-600",
      glow: "shadow-emerald-500/25",
      title: "View History",
      desc: "Review all past analyses",
      action: () => navigate("/dashboard/history"),
    },
    {
      icon: RiUser3Line,
      gradient: "from-violet-500 to-purple-600",
      glow: "shadow-violet-500/25",
      title: "My Profile",
      desc: "Manage account settings",
      action: () => navigate("/dashboard/profile"),
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Welcome hero */}
      <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 rounded-3xl p-7 lg:p-9 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-10 pointer-events-none hidden lg:block">
          <RiHeartPulseLine className="w-40 h-40" />
        </div>
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <RiSparklingLine className="w-3.5 h-3.5" />
              AI Ready
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold mb-2">{greeting}, {firstName}! 👋</h1>
            <p className="text-primary-200 text-sm mb-6 max-w-md leading-relaxed">
              Your AI health companion is ready. Describe your symptoms and get instant, intelligent analysis.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/dashboard/checker")}
                className="flex items-center gap-2 bg-white text-primary-700 font-bold px-5 py-2.5 rounded-xl text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/20"
              >
                <RiStethoscopeLine className="w-4 h-4" />
                Start Symptom Check
              </button>
              <button
                onClick={() => navigate("/dashboard/history")}
                className="flex items-center gap-2 bg-white/15 backdrop-blur text-white border border-white/20 font-semibold px-5 py-2.5 rounded-xl text-sm transition-all hover:bg-white/25"
              >
                <RiFileListLine className="w-4 h-4" />
                View History
              </button>
            </div>
          </div>
          {history.length > 0 && (
            <div className="hidden lg:flex flex-col gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-5 shrink-0 min-w-[180px]">
              <div className="text-xs text-primary-200 font-semibold uppercase tracking-wide">Last Session</div>
              <div className="text-lg font-bold">{history[0]?.symptoms?.slice(0, 2).join(", ")}</div>
              <div className="text-xs text-primary-300">{new Date(history[0]?.date).toLocaleDateString()}</div>
              <button
                onClick={() => navigate("/dashboard/history")}
                className="mt-1 flex items-center gap-1 text-xs text-white/80 hover:text-white font-semibold"
              >
                View details <RiArrowRightLine className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5 transition-all duration-200 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className={`w-10 h-10 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <div className="text-2xl font-extrabold text-slate-800 mb-0.5">{s.val}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
              <div className={`text-[11px] font-semibold mt-2 ${s.trendColor}`}>{s.trend}</div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-base font-bold text-slate-800">Quick Actions</h2>
          <div className="flex-1 h-px bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((qa, i) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.title}
                onClick={qa.action}
                className="group bg-white rounded-2xl border border-slate-100 p-5 text-left flex items-center gap-4 hover:shadow-lg hover:shadow-slate-200/60 hover:border-primary-100 hover:-translate-y-0.5 transition-all duration-200 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${qa.gradient} rounded-xl flex items-center justify-center shadow-lg ${qa.glow} group-hover:scale-110 transition-transform shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-slate-800 text-sm">{qa.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{qa.desc}</div>
                </div>
                <RiArrowRightLine className="w-4 h-4 text-slate-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent activity */}
      {history.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-800">Recent Activity</h2>
              <span className="bg-primary-50 text-primary-600 text-xs font-bold px-2 py-0.5 rounded-full">{history.length}</span>
            </div>
            <button onClick={() => navigate("/dashboard/history")} className="flex items-center gap-1 text-xs text-primary-600 font-semibold hover:underline">
              View all <RiArrowRightLine className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            {history.slice(0, 4).map((entry, i) => (
              <div
                key={entry.id}
                className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 animate-fade-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary-50 to-blue-100 rounded-xl flex items-center justify-center shrink-0">
                  <RiStethoscopeLine className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-700 truncate">
                    {entry.symptoms?.slice(0, 3).join(", ")}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <RiTimeLine className="w-3 h-3 text-slate-300" />
                    <span className="text-xs text-slate-400">{new Date(entry.date).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs bg-primary-50 text-primary-600 font-semibold px-2.5 py-1 rounded-full">
                    {entry.results?.length} found
                  </span>
                  <RiArrowRightLine className="w-4 h-4 text-slate-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state CTA */}
      {history.length === 0 && (
        <div className="bg-gradient-to-br from-slate-50 to-primary-50 rounded-2xl border border-primary-100 p-8 text-center animate-fade-up">
          <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <RiStethoscopeLine className="w-7 h-7 text-primary-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Start your first check</h3>
          <p className="text-slate-400 text-sm mb-5 max-w-xs mx-auto">
            Get AI-powered insights on your symptoms in under 2 minutes.
          </p>
          <button onClick={() => navigate("/dashboard/checker")} className="btn-primary">
            <RiHeartLine className="w-4 h-4" /> Analyze Symptoms
          </button>
        </div>
      )}
    </div>
  );
}
