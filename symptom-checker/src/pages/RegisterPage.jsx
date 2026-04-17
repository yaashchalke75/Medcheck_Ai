import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Min. 6 characters";
    if (!form.confirm) e.confirm = "Please confirm password";
    else if (form.confirm !== form.password) e.confirm = "Passwords do not match";
    return e;
  }

  function handleChange(ev) {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register(form.name.trim(), form.email, form.password);
      toast.success("Account created! Welcome to MediCheck AI.");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-2xl">🏥</div>
            <span className="text-white font-extrabold text-xl">MediCheck AI</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">Start your health<br />journey today</h2>
          <p className="text-primary-200 text-base leading-relaxed max-w-sm mb-10">
            Create your free account and get instant access to AI-powered symptom analysis.
          </p>
          <ul className="space-y-4">
            {["Free to get started", "500+ symptoms covered", "Instant AI analysis", "No credit card needed"].map((f) => (
              <li key={f} className="flex items-center gap-3 text-white/90 text-sm">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs shrink-0">✓</div>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative text-primary-300 text-xs">© 2025 MediCheck AI</div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md animate-fade-up">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent flex items-center justify-center text-white">🏥</div>
            <span className="text-xl font-extrabold text-primary-600">MediCheck AI</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 mb-1">Create account</h1>
          <p className="text-slate-400 text-sm mb-8">Join MediCheck AI — it's free forever</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">👤</span>
                <input type="text" name="name" className={`form-input${errors.name ? " error" : ""}`} placeholder="John Doe" value={form.name} onChange={handleChange} />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1">⚠ {errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email address</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">📧</span>
                <input type="email" name="email" className={`form-input${errors.email ? " error" : ""}`} placeholder="you@example.com" value={form.email} onChange={handleChange} autoComplete="email" />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">⚠ {errors.email}</p>}
            </div>

            {/* Password row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
                  <input type="password" name="password" className={`form-input${errors.password ? " error" : ""}`} placeholder="Min. 6 chars" value={form.password} onChange={handleChange} autoComplete="new-password" />
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">⚠ {errors.password}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">🔑</span>
                  <input type="password" name="confirm" className={`form-input${errors.confirm ? " error" : ""}`} placeholder="Repeat" value={form.confirm} onChange={handleChange} autoComplete="new-password" />
                </div>
                {errors.confirm && <p className="text-red-500 text-xs mt-1">⚠ {errors.confirm}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary-600/30 disabled:opacity-60 disabled:cursor-not-allowed text-sm mt-2"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
              ) : "Create Account →"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6 text-slate-300 text-xs">
            <div className="flex-1 h-px bg-slate-200" />or<div className="flex-1 h-px bg-slate-200" />
          </div>

          <p className="text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
          </p>
          <p className="text-center text-sm text-slate-400 mt-2">
            <Link to="/" className="hover:text-slate-600">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
