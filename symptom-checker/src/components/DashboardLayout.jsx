import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  RiDashboardLine, RiHeartLine, RiFileListLine,
  RiMenuLine, RiCloseLine, RiUser3Line, RiSettings4Line,
  RiLogoutBoxLine, RiHeartPulseLine, RiArrowDownSLine,
  RiShieldCheckLine, RiNotification3Line,
} from "react-icons/ri";

const navItems = [
  { to: "/dashboard",         icon: RiDashboardLine,   label: "Dashboard",       end: true },
  { to: "/dashboard/checker", icon: RiHeartLine, label: "Symptom Checker" },
  { to: "/dashboard/history", icon: RiFileListLine,    label: "History" },
];

function ProfileDropdown({ user, logout, onClose }) {
  const navigate = useNavigate();
  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "U";

  return (
    <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-scale-in">
      <div className="p-4 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold text-lg border-2 border-white/30">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold truncate">{user?.name}</div>
            <div className="text-primary-200 text-xs truncate">{user?.email}</div>
            <div className="flex items-center gap-1 mt-1">
              <RiShieldCheckLine className="w-3 h-3 text-emerald-400" />
              <span className="text-[10px] text-emerald-300 font-semibold">Verified Account</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-2">
        <button
          onClick={() => { navigate("/dashboard/profile"); onClose(); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors text-left"
        >
          <RiUser3Line className="w-4 h-4 text-slate-400" /> My Profile
        </button>
        <button
          onClick={() => { navigate("/dashboard"); onClose(); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors text-left"
        >
          <RiSettings4Line className="w-4 h-4 text-slate-400" /> Settings
        </button>
        <div className="my-1 border-t border-slate-100" />
        <button
          onClick={() => { logout(); toast.success("Signed out."); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 font-medium rounded-xl hover:bg-red-50 transition-colors text-left"
        >
          <RiLogoutBoxLine className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "U";

  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden animate-fade-in backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`fixed top-0 left-0 h-full w-[260px] bg-white border-r border-slate-100 flex flex-col z-50 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 shadow-xl lg:shadow-none`}>
        {/* Logo */}
        <div className="px-5 h-16 flex items-center gap-3 border-b border-slate-100 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent flex items-center justify-center shadow-md shadow-primary-600/30">
            <RiHeartPulseLine className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-extrabold gradient-text tracking-tight">MediCheck AI</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 overflow-y-auto">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">Main Menu</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 mb-1 group ${
                    isActive
                      ? "bg-primary-50 text-primary-700 font-semibold border border-primary-100"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ${isActive ? "bg-primary-100" : "group-hover:bg-slate-100"}`}>
                      <Icon className={`w-4 h-4 ${isActive ? "text-primary-600" : "text-slate-400 group-hover:text-slate-600"}`} />
                    </div>
                    <span className="flex-1">{item.label}</span>
                    {isActive && <div className="w-1.5 h-1.5 bg-primary-600 rounded-full" />}
                  </>
                )}
              </NavLink>
            );
          })}

          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">Account</p>
            <button
              onClick={() => { navigate("/dashboard/profile"); setSidebarOpen(false); }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all w-full group mb-1"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:bg-slate-100 shrink-0">
                <RiUser3Line className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
              </div>
              My Profile
            </button>
            <button
              onClick={() => { logout(); toast.success("Signed out."); }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 hover:text-red-600 transition-all w-full group"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:bg-red-50 shrink-0">
                <RiLogoutBoxLine className="w-4 h-4" />
              </div>
              Sign Out
            </button>
          </div>
        </nav>

        {/* Sidebar bottom user card */}
        <div className="p-3 border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-slate-50 to-primary-50 border border-primary-100/50">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-slate-800 truncate">{user?.name}</div>
              <div className="text-xs text-primary-500 font-medium">Free Plan</div>
            </div>
            <RiShieldCheckLine className="w-4 h-4 text-emerald-500 shrink-0" />
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-[260px]">
        {/* Topbar */}
        <header className="h-16 bg-white/95 backdrop-blur border-b border-slate-100 flex items-center justify-between px-5 lg:px-7 sticky top-0 z-30 shadow-sm">
          <button
            className="lg:hidden text-slate-500 hover:text-slate-800 transition-colors p-2 rounded-xl hover:bg-slate-100"
            onClick={() => setSidebarOpen((v) => !v)}
          >
            {sidebarOpen ? <RiCloseLine className="w-6 h-6" /> : <RiMenuLine className="w-6 h-6" />}
          </button>
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-xs text-slate-400">Welcome back,</span>
            <span className="text-xs font-bold text-slate-700">{user?.name?.split(" ")[0]} 👋</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors">
              <RiNotification3Line className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary-600 rounded-full animate-pulse" />
            </button>
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {initials}
                </div>
                <span className="hidden sm:block text-sm font-semibold text-slate-700">{user?.name?.split(" ")[0]}</span>
                <RiArrowDownSLine className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
              </button>
              {profileOpen && <ProfileDropdown user={user} logout={logout} onClose={() => setProfileOpen(false)} />}
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 p-5 lg:p-8 animate-fade-up">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
