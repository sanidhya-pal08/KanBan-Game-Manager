import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterCommander.css";

export default function RegisterCommander() {
  const [showPassword, setShowPassword] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  async function handleRegister() {
    if (!email || !password) return alert('Enter all fields');
    const res = await fetch('http://127.0.0.1:8000/users/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: email, password: password })
    });
    if (res.ok) {
      navigate('/');
    } else {
      const data = await res.json();
      alert(data.detail);
    }
  }

  return (
    <div className="nexus-bg">
      <div className="grid-overlay" />
      <div className="noise-overlay" />

      <div className="nexus-wrapper">
        <div className="nexus-card">
          <span className="card-id">ID: JE29-TX-AL914</span>

          <div className="field-group">
            <label className="field-label">COMMANDER EMAIL</label>
            <div className="input-wrapper">
              <input
                className="nexus-input"
                type="email"
                placeholder="NEURAL_UPLINK@NEXUS.SYS"
                spellCheck={false}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <span className="input-icon">@</span>
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">SECURITY KEY</label>
            <div className="input-wrapper">
              <input
                className="nexus-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button
                className="input-icon icon-btn"
                onClick={() => setShowPassword((p) => !p)}
                aria-label="Toggle visibility"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showPassword ? (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </>
                  ) : (
                    <>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          <button className={`register-btn${glitch ? " glitch" : ""}`} onClick={handleRegister}>
            <span className="btn-icon">⊙</span>
            REGISTER_COMMANDER
          </button>

          <div className="card-footer">
            <div className="status-dots">
              <span className="dot dot-pink" />
              <span className="dot dot-blue" />
            </div>
            <span className="footer-protocol">PROTOCOL: OMEGA_SIGNUP</span>
          </div>
        </div>

        <div className="below-card">
          <p className="enlist-text">
            ALREADY ENLISTED?{" "}
            <a href="#" className="login-link" onClick={() => navigate('/')}>LOG_IN_HERE</a>
          </p>

          <div className="status-bar">
            <span className="status-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              ENCRYPTION_ACTIVE
            </span>
            <span className="status-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              NEURAL_SYNC: 98%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}