import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import "../styles/layout.css";
import "../styles/pages.css";

export default function Workouts() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fittrack_workouts")) || [];
    setList(saved);
  }, []);

  const addWorkout = () => {
    if (!input) return;
    const updated = [...list, input];
    setList(updated);
    localStorage.setItem("fittrack_workouts", JSON.stringify(updated));
    setInput("");
  };

  const removeWorkout = (i) => {
    const updated = list.filter((_, idx) => idx !== i);
    setList(updated);
    localStorage.setItem("fittrack_workouts", JSON.stringify(updated));
  };

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Topbar title="Workouts" />
        <div className="page">
          <div className="workout-form">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Eg: Push Day - Chest & Triceps"
            />
            <button className="primary" onClick={addWorkout}>Add</button>
          </div>

          {list.map((w, i) => (
            <div key={i} className="card workout-card">
              <span>{w}</span>
              <button onClick={() => removeWorkout(i)}>✖</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
