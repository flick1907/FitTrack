import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>FitTrack</h2>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/workouts">Workouts</NavLink>
        <NavLink to="/nutrition">Nutrition</NavLink>
        <NavLink to="/progress">Progress</NavLink>
      </nav>
    </aside>
  );
}
