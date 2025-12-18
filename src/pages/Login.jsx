import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await api.post("/api/auth/login", { email, password });
      navigate("/otp");
    } catch {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="auth-box">
      <h2>Level 1: Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Next</button>
    </div>
  );
}
