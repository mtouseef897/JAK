"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        window.location.href = "/admin";
        return;
      }
      const data = await response.json().catch(() => ({}));
      setError(data.error || "Sign-in failed");
    } catch {
      setError("Couldn't reach the server");
    }
    setBusy(false);
  }

  return (
    <main className="adm-login">
      <form className="adm-login-card" onSubmit={submit}>
        <img src="/images/jak-logo-400.webp" alt="JAK" className="adm-login-logo" />
        <h1>Website admin</h1>
        <p className="adm-muted">Sign in to edit the content of the JAK website.</p>
        <label className="adm-field">
          <span className="adm-label">Password</span>
          <input
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error ? <p className="adm-error" role="alert">{error}</p> : null}
        <button type="submit" className="adm-btn adm-btn-primary adm-btn-block" disabled={busy || !password}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
