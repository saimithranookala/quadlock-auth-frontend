import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const verifyOtp = async () => {
    try {
      await api.post("/api/otp/verify", { otp });
      navigate("/emoji");
    } catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="auth-box">
      <h2>Level 2: OTP Verification</h2>
      <input placeholder="Enter OTP" onChange={e => setOtp(e.target.value)} />
      <button onClick={verifyOtp}>Verify</button>
    </div>
  );
}
