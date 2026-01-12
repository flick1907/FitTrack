import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login({ setUser }) {
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleAuth = () => {
    if (!email || !password) return alert("Fill all fields");

    const users = JSON.parse(localStorage.getItem("fittrack_users")) || {};

    if (signup) {
      if (users[email]) return alert("User already exists");
      users[email] = password;
      localStorage.setItem("fittrack_users", JSON.stringify(users));
      alert("Account created. Login now.");
      setSignup(false);
      return;
    }

    if (users[email] !== password) return alert("Invalid credentials");

    localStorage.setItem("fittrack_user", email);
    setUser(email);                 
    nav("/");
  };

  return (
    <div className="auth">
      <div className="auth-card">
        <h2>FitTrack</h2>
        <p>{signup ? "Create account" : "Login to continue"}</p>

        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button className="primary" onClick={handleAuth}>
          {signup ? "Sign Up" : "Login"}
        </button>

        <span onClick={() => setSignup(!signup)}>
          {signup ? "Already have account? Login" : "New user? Create account"}
        </span>
      </div>
    </div>
  );
}
