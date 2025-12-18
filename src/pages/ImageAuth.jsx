import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const images = ["1","2","3","4","5","6","7","8","9","10"];

export default function ImageAuth() {
  const [sequence, setSequence] = useState([]);
  const navigate = useNavigate();

  const selectImage = (img) => {
    if (sequence.length < 5) setSequence([...sequence, img]);
  };

  const submit = async () => {
    try {
      await api.post("/api/sequence/image", { sequence });
      navigate("/dashboard");
    } catch {
      alert("Wrong image sequence");
    }
  };

  return (
    <div className="auth-box">
      <h2>Level 4: Image Authentication</h2>
      <div className="grid">
        {images.map(img => (
          <button key={img} onClick={() => selectImage(img)}>
            Image {img}
          </button>
        ))}
      </div>
      <button onClick={submit}>Finish</button>
    </div>
  );
}
