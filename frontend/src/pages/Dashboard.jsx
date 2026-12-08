import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  if (user?.is_admin) {
    return <section className="container"><div className="page-heading"><p className="eyebrow">ADMINISTRATION</p><h1>Welcome, {user.username}</h1><p className="muted">Manage donations and monitor the platform.</p></div><Link className="btn" to="/admin">Open administration dashboard</Link></section>;
  }
  return (
    <section className="container">
      <div className="hero panel">
        <div><p className="eyebrow">SCHOOL SUPPLIES DONATION SYSTEM</p><h1>Welcome, {user?.username}.</h1><p>Every contribution can help provide learners with the materials they need to participate in school.</p><div className="hero-actions"><Link className="btn" to="/checkout">Make a donation</Link><Link className="btn btn-outline" to="/donations">View my donations</Link></div></div>
        <div className="hero-symbol" aria-hidden="true">📚</div>
      </div>
      <div className="info-grid">
        <article className="panel info-card"><span>01</span><h3>Choose supplies</h3><p>Enter the school items and quantities you wish to contribute.</p></article>
        <article className="panel info-card"><span>02</span><h3>Submit details</h3><p>Your donation offer is recorded for administrator review.</p></article>
        <article className="panel info-card"><span>03</span><h3>Track progress</h3><p>Check your donation list for status updates.</p></article>
      </div>
    </section>
  );
}
