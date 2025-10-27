import React, { useState } from "react";

export default function BMICalculator() {
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [bmi, setBmi] = useState(null);

  const calc = () => {
    if (w && h) setBmi((w / ((h / 100) ** 2)).toFixed(2));
  };

  return (
    <div>
      <h3>BMI Calculator</h3>
      <input placeholder="Weight (kg)" onChange={e => setW(e.target.value)} />
      <input placeholder="Height (cm)" onChange={e => setH(e.target.value)} />
      <button onClick={calc}>Calculate</button>
      {bmi && <p>BMI: {bmi}</p>}
    </div>
);
}