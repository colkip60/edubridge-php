import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "", role: "donor" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const user = await login(form.username, form.password);
      if (user.role !== "admin" && user.role !== form.role) {
        logout();
        setError(`This account is registered as a ${user.role}. Choose the correct account type.`);
        return;
      }
      navigate(user.role === "beneficiary" ? "/beneficiary" : user.role === "admin" ? "/admin" : "/dashboard");
    } catch { setError("Login failed. Check your username and password."); }
    finally { setBusy(false); }
  }
  return <div className="auth-shell"><div className="auth-aside"><span className="auth-mark"><i className="bi bi-mortarboard-fill"/></span><p className="eyebrow">WELCOME TO EDUBRIDGE</p><h1>Small acts of support can open big doors.</h1><p>Connect generosity with learning opportunities and help learners move forward.</p></div><form className="panel auth-card auth-modern" onSubmit={submit}><p className="eyebrow">YOUR COMMUNITY AWAITS</p><h1>Welcome back</h1><p className="muted">Sign in to continue to your EduBridge space.</p>{error && <div className="alert error">{error}</div>}<label>Sign in as<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="donor">Donor</option><option value="beneficiary">Beneficiary</option></select></label><label>Username<input name="username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} required autoComplete="username"/></label><label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required autoComplete="current-password"/></label><button className="btn full" disabled={busy}>{busy?"Signing in…":"Sign in securely"} <i className="bi bi-arrow-right ms-2"/></button><p className="muted center">New to EduBridge? <Link to="/register">Create an account</Link></p></form></div>;
}
