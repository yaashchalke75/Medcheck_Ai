import { Link } from "react-router-dom";

/* ─── Data ─── */
const navLinks = [
  { label: "Features",      id: "Features" },
  { label: "How it works",  id: "How-it-works" },
  { label: "Reviews",       id: "Reviews" },
];

const trustLogos = [
  "🏥 Mayo Clinic Compatible",
  "🔒 HIPAA Compliant",
  "🛡️ SOC 2 Certified",
  "⭐ 4.9 / 5 Rating",
  "👨‍⚕️ Doctor Reviewed",
  "🌍 50,000+ Users",
];

const features = [
  {
    icon: "🧠",
    gradient: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    title: "AI-Powered Analysis",
    desc: "Advanced ML models trained on millions of clinical records deliver diagnosis-grade symptom analysis in real time.",
    tag: "Core Feature",
  },
  {
    icon: "⚡",
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    title: "Instant Results",
    desc: "Get a full health report in under 2 seconds — no waiting rooms, no appointments, no paperwork.",
    tag: "Speed",
  },
  {
    icon: "🔒",
    gradient: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    title: "Privacy First",
    desc: "End-to-end encrypted. Your data is never sold, never shared. HIPAA-compliant architecture.",
    tag: "Security",
  },
  {
    icon: "📊",
    gradient: "from-orange-400 to-rose-500",
    bg: "bg-orange-50",
    title: "Visual Insights",
    desc: "Interactive pie & bar charts turn complex probability data into clear, actionable visuals.",
    tag: "Analytics",
  },
  {
    icon: "📜",
    gradient: "from-pink-500 to-rose-500",
    bg: "bg-rose-50",
    title: "Full History",
    desc: "Every check is stored securely. Revisit, compare and track symptom patterns over time.",
    tag: "Tracking",
  },
  {
    icon: "📱",
    gradient: "from-cyan-500 to-sky-500",
    bg: "bg-cyan-50",
    title: "Any Device",
    desc: "Pixel-perfect responsive design. Works flawlessly on phones, tablets and desktops.",
    tag: "Accessibility",
  },
];

const steps = [
  {
    n: "01",
    icon: "🩺",
    title: "Select Symptoms",
    desc: "Search or tap from 500+ symptoms. Our smart engine suggests related ones as you type.",
    color: "from-blue-500 to-indigo-600",
    glow: "shadow-blue-500/30",
  },
  {
    n: "02",
    icon: "🧠",
    title: "AI Analyzes",
    desc: "Our medical AI cross-references your symptoms against a database of 10,000+ conditions.",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/30",
  },
  {
    n: "03",
    icon: "📊",
    title: "View Results",
    desc: "Receive a detailed breakdown with confidence scores, risk levels and interactive charts.",
    color: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/30",
  },
];

const stats = [
  { value: "500+", label: "Symptoms Covered", icon: "🩺" },
  { value: "98%", label: "Accuracy Rate", icon: "🎯" },
  { value: "50k+", label: "Active Users", icon: "👥" },
  { value: "<2s", label: "Analysis Speed", icon: "⚡" },
];

const testimonials = [
  {
    stars: 5,
    text: "MediCheck AI correctly flagged my symptoms as a sinus infection two days before my doctor confirmed it. Absolutely remarkable.",
    name: "Sarah Mitchell",
    role: "Software Engineer",
    company: "Google",
    gradient: "from-blue-500 to-indigo-600",
    initials: "SM",
  },
  {
    stars: 5,
    text: "The visual charts are a game-changer. I can finally understand my health data without a medical degree.",
    name: "James Robertson",
    role: "High School Teacher",
    company: "Education",
    gradient: "from-sky-500 to-cyan-500",
    initials: "JR",
  },
  {
    stars: 5,
    text: "As a physician, I recommend this to patients for pre-consultation prep. The accuracy and UX are genuinely impressive.",
    name: "Dr. Anika Patel",
    role: "General Physician",
    company: "Mount Sinai Hospital",
    gradient: "from-emerald-500 to-teal-500",
    initials: "AP",
  },
];

const heroResults = [
  { name: "Influenza", pct: 82, color: "from-blue-500 to-indigo-500" },
  { name: "COVID-19", pct: 71, color: "from-sky-500 to-cyan-500" },
  { name: "Common Cold", pct: 55, color: "from-teal-400 to-emerald-500" },
];

/* ─── Component ─── */
export default function LandingPage() {
  return (
    <div className="overflow-x-hidden font-sans bg-white">

      {/* ════════════════ NAVBAR ════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <span className="text-[1.45rem] font-extrabold tracking-tight leading-none">
              <span className="text-blue-600">Medi</span><span className="text-slate-800">Check</span>
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent ml-0.5">AI</span>
            </span>
          </Link>

          {/* Nav links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {navLinks.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-slate-500 hover:text-blue-600 font-medium text-sm transition-colors duration-200 relative group"
                >
                  {label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blue-600 rounded-full group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-100 transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-px transition-all duration-200"
            >
              Get Started <span className="text-base">→</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ════════════════ HERO ════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-[68px] overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 hero-grid-bg opacity-60" />

        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-400/10 blur-3xl animate-orb pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-400/15 to-blue-400/10 blur-3xl animate-orb animation-delay-300 pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-gradient-to-t from-blue-50/80 to-transparent blur-2xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 w-full py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* ── Left Content ── */}
            <div className="animate-fade-up text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-7 shadow-sm">
                <span className="flex w-2 h-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                AI-Powered Healthcare Platform
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-[3.8rem] xl:text-[4.2rem] font-extrabold text-slate-900 leading-[1.08] tracking-tight mb-6">
                Know What Your<br />
                Symptoms{" "}
                <span className="relative inline-block">
                  <span className="shimmer-text">Mean</span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                    <path d="M2 6 Q50 2 100 5 Q150 8 198 4" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4"/>
                  </svg>
                </span>
                <br />Instantly with AI
              </h1>

              {/* Subtext */}
              <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-[480px] mx-auto lg:mx-0">
                Enter your symptoms and get a medically-informed analysis with probability scores, risk levels and visual charts — in under 2 seconds.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-12 justify-center lg:justify-start">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5 transition-all duration-200"
                >
                  🚀 Start Free Analysis
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white border-2 border-slate-200 text-slate-700 font-bold text-base hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                >
                  Sign In
                </Link>
              </div>

              {/* Social proof avatars */}
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["SM", "JR", "AP", "KL", "MN"].map((i, idx) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-md"
                      style={{ background: ["#2563eb","#06b6d4","#10b981","#8b5cf6","#f59e0b"][idx] }}
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-sm leading-none mb-0.5">
                    {"★★★★★"}
                  </div>
                  <div className="text-xs text-slate-500">
                    <strong className="text-slate-700">50,000+</strong> people trust MediCheck AI
                  </div>
                </div>
              </div>
            </div>

            {/* ── Right — Hero Card ── */}
            <div className="hidden lg:flex justify-center items-center animate-fade-up animation-delay-200">
              <div className="relative w-[420px] pt-10 pr-10">
                {/* Back decorative card */}
                <div className="absolute -top-6 -left-6 w-full h-full rounded-[28px] bg-gradient-to-br from-blue-500/15 to-cyan-500/10 border border-blue-200/40 rotate-[-4deg]" />
                <div className="absolute -top-3 -left-3 w-full h-full rounded-[28px] bg-gradient-to-br from-blue-500/10 to-indigo-500/8 border border-blue-200/30 rotate-[-2deg]" />

                {/* Main card */}
                <div className="relative bg-white rounded-[28px] p-7 shadow-[0_32px_64px_rgba(37,99,235,0.14)] border border-slate-100 animate-float">
                  {/* Card header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm shadow-lg shadow-blue-500/30">
                        JD
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm leading-tight">Symptom Analysis</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">AI Report · Just now</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      Complete
                    </div>
                  </div>

                  {/* Symptom chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5 pb-5 border-b border-slate-100">
                    {["Fever", "Headache", "Fatigue", "Cough"].map((s) => (
                      <span key={s} className="bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  <div className="space-y-3.5">
                    {heroResults.map((r, i) => (
                      <div key={r.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-semibold text-slate-700">{r.name}</span>
                          <span className="text-sm font-extrabold text-blue-600">{r.pct}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${r.color} rounded-full`}
                            style={{ width: `${r.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Card footer */}
                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Powered by MediCheck AI</span>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">4 conditions analyzed</span>
                    </div>
                    {/* Results Ready badge — inside card */}
                    <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3">
                      <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center text-base shrink-0">✅</div>
                      <div>
                        <div className="text-[11px] text-slate-400 leading-none mb-0.5">Analysis Complete</div>
                        <div className="text-sm font-extrabold text-emerald-600">Results Ready</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badge 2 — top right */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-3.5 py-2.5 shadow-lg border border-slate-100 flex items-center gap-2 animate-fade-up animation-delay-300">
                  <div className="text-lg">🎯</div>
                  <div>
                    <div className="text-[10px] text-slate-400">Accuracy</div>
                    <div className="text-sm font-extrabold text-slate-800">98%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 animate-bounce">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ════════════════ TRUST TICKER ════════════════ */}
      <div className="bg-slate-900 py-4 overflow-hidden border-y border-slate-800">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...trustLogos, ...trustLogos].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-slate-300 text-sm font-medium mx-10">
              {item}
              <span className="w-1 h-1 bg-slate-600 rounded-full mx-2" />
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════ STATS ════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/8 hover:-translate-y-1 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="text-4xl font-extrabold text-blue-600 mb-1">{s.value}</div>
                <div className="text-sm text-slate-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FEATURES ════════════════ */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50" id="Features">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="section-tag border border-blue-100">✨ Why MediCheck AI</div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
              Everything you need for<br />
              <span className="gradient-text">smarter health decisions</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              From instant AI analysis to beautiful visualizations — the complete toolkit for understanding your health.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group relative p-8 rounded-3xl bg-white border border-slate-100 hover:border-transparent hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-400 overflow-hidden animate-fade-up cursor-default"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Hover gradient fill */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50/0 to-blue-50/0 group-hover:from-slate-50 group-hover:to-blue-50/60 transition-all duration-400 rounded-3xl" />

                {/* Tag */}
                <div className="relative flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {f.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded-full group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                    {f.tag}
                  </span>
                </div>

                <h3 className="relative font-bold text-lg text-slate-800 mb-2.5 group-hover:text-blue-900 transition-colors">{f.title}</h3>
                <p className="relative text-slate-500 text-sm leading-relaxed">{f.desc}</p>

                {/* Arrow on hover */}
                <div className="relative mt-5 flex items-center gap-1 text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  Learn more <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ HOW IT WORKS ════════════════ */}
      <section className="py-28 relative overflow-hidden" id="How-it-works">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
        <div className="absolute inset-0 hero-grid-bg opacity-[0.06]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 text-xs font-bold px-4 py-2 rounded-full mb-5">
              ⚡ Simple Process
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              Three steps to complete<br />
              <span className="shimmer-text">health clarity</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
              No medical expertise needed. Our AI guides you from symptoms to insights in under a minute.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {/* Connector lines (desktop only) */}
            <div className="hidden lg:block absolute top-14 left-[calc(33.33%+0px)] right-[calc(33.33%+0px)] h-px bg-gradient-to-r from-blue-500/20 via-blue-400/60 to-blue-500/20" style={{ top: "3.5rem" }} />

            {steps.map((s, i) => (
              <div
                key={s.n}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                  {/* Step number */}
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-5">{s.n}</div>

                  {/* Icon circle */}
                  <div className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl mx-auto mb-7 shadow-2xl ${s.glow} group-hover:scale-110 transition-transform duration-300`}>
                    {s.icon}
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${s.color} blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10`} />
                  </div>

                  <h3 className="text-xl font-extrabold text-white mb-3">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA inside section */}
          <div className="text-center mt-14">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-base shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 hover:-translate-y-0.5 transition-all duration-200"
            >
              Try It Free Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════ TESTIMONIALS ════════════════ */}
      <section className="py-24 bg-white" id="Reviews">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-tag border border-blue-100">💬 Testimonials</div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5">
              Loved by <span className="gradient-text">50,000+ users</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-lg mx-auto">
              Real stories from real people who trust MediCheck AI with their health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="group relative p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/8 hover:-translate-y-2 transition-all duration-400 animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Quote icon */}
                <div className="text-5xl text-blue-100 font-serif leading-none mb-4 select-none">"</div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className={`text-lg ${j < t.stars ? "text-amber-400" : "text-slate-200"}`}>★</span>
                  ))}
                </div>

                {/* Text */}
                <p className="text-slate-600 text-[0.93rem] leading-relaxed mb-7 italic">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-extrabold shadow-md`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm leading-tight">{t.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{t.role} · {t.company}</div>
                  </div>
                  <div className="ml-auto">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ CTA SECTION ════════════════ */}
      <section className="py-28 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-800 animate-gradient-shift" />
        <div className="absolute inset-0 hero-grid-bg opacity-[0.08]" />
        {/* Glow orbs */}
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-bold px-4 py-2 rounded-full mb-7">
            🚀 Start in 30 seconds — No credit card needed
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            Take control of your<br />health today
          </h2>
          <p className="text-blue-100 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
            Join 50,000+ users who use MediCheck AI to understand their symptoms instantly. Free forever, no strings attached.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-2xl bg-white text-blue-700 font-extrabold text-lg shadow-2xl hover:shadow-white/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              🚀 Get Started Free
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-2xl border-2 border-white/35 text-white font-bold text-lg hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
            {["✓ Free forever", "✓ No credit card", "✓ HIPAA compliant", "✓ Cancel anytime"].map((t) => (
              <span key={t} className="font-medium">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/8 mb-8">
            {/* Brand col */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="font-extrabold text-xl tracking-tight leading-none">
                  <span className="text-blue-400">Medi</span><span className="text-white">Check</span>
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent ml-0.5">AI</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-500 max-w-[220px] mb-6">
                AI-powered symptom analysis for smarter, faster health decisions. Not a substitute for professional medical care.
              </p>
              <div className="flex gap-3">
                {["🔒 HIPAA", "🛡️ SSL", "⭐ 4.9/5"].map((b) => (
                  <span key={b} className="bg-white/6 border border-white/10 text-slate-400 text-xs px-3 py-1.5 rounded-full">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {[
              ["Product", ["Features", "How it works", "Reviews", "Pricing"]],
              ["Account", ["Sign In", "Register", "Dashboard"]],
              ["Legal", ["Privacy Policy", "Terms of Service", "Disclaimer", "Cookies"]],
            ].map(([title, links]) => (
              <div key={title}>
                <div className="text-white font-bold text-sm mb-5">{title}</div>
                <ul className="space-y-3">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-slate-500 hover:text-slate-200 transition-colors duration-200">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <span>© 2025 MediCheck AI. All rights reserved. Built with ❤️ for better health.</span>
            <div className="flex items-center gap-1 text-slate-600">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
