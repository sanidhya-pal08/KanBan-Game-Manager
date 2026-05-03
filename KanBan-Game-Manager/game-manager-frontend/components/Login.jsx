import { useState } from "react";
import { useNavigate } from 'react-router-dom';


import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate();


async function handleLogin() {
  const response = await fetch('http://127.0.0.1:8000/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email_address: email, password: password })
  });
  if (!response.ok) return alert('Invalid credentials');
  const token = await response.json();
  localStorage.setItem('token', token);
  navigate('/dashboard');
}

  return (
    <div className="login-page">
      <div className="login-card">
        <span className="ref-id">REF: GN-7784-X</span>

        <div className="header-row">
          <div className="header-icon">▣</div>
          <h1 className="login-title">AUTHENTICATION</h1>
        </div>

        <div className="field-group">
          <div className="label-row">
            <span className="field-label">COMMANDER EMAIL</span>
            <span className="field-hint">AWAITING_INPUT...</span>
          </div>
          <input
            className="login-input"
            type="email"
            placeholder="USER_ID_001"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field-group">
          <div className="label-row">
            <span className="field-label">ACCESS KEY</span>
            <span className="field-hint">ENCRYPTED_FIELD</span>
          </div>
          <input
            className="login-input"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        

        <button className="login-btn" onClick={handleLogin}>
          ⏻ INITIATE SESSION
        </button>

        <span className="register-link" onClick={() => navigate('/register')} style={{cursor: 'pointer'}}>
  NEW USER? CLICK TO REGISTER
</span>

        <div className="bottom-bar">
          <div className="dot dot-active"></div>
          <div className="dot"></div>
        </div>
        <span className="bottom-right">SEC_LEVEL: ALPHA</span>
      </div>
    </div>
  );
};

export default Login;