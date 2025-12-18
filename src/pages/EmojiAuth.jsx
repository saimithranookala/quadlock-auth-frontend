import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const emojis = [
  "😀","😂","😍","😎","😭","😡","🤔","🥳","😴","🤯",
  "😇","😈","🤡","💀","👻","🎃","🔥","⚡","🌈","🍀"
];

export default function EmojiAuth() {
  const [sequence, setSequence] = useState([]);
  const navigate = useNavigate();

  const selectEmoji = (e) => {
    if (sequence.length < 5) setSequence([...sequence, e]);
  };

  const submit = async () => {
    try {
      await api.post("/api/sequence/emoji", { sequence });
      navigate("/image");
    } catch {
      alert("Wrong emoji sequence");
    }
  };

  return (
    <div className="auth-box">
      <h2>Level 3: Emoji Authentication</h2>
      <div className="grid">
        {emojis.map(e => (
          <button key={e} onClick={() => selectEmoji(e)}>{e}</button>
        ))}
      </div>
      <button onClick={submit}>Verify</button>
    </div>
  );
}
