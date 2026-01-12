import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Workouts from "./pages/Workouts.jsx";
import Nutrition from "./pages/Nutrition.jsx";
import Progress from "./pages/Progress.jsx";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem("fittrack_user");
    setUser(u);
  }, []);

  return (
    <Routes>
      <Route path="/auth" element={<Login setUser={setUser} />} />

      <Route path="/" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
      <Route path="/workouts" element={user ? <Workouts /> : <Navigate to="/auth" />} />
      <Route path="/nutrition" element={user ? <Nutrition /> : <Navigate to="/auth" />} />
      <Route path="/progress" element={user ? <Progress /> : <Navigate to="/auth" />} />
    </Routes>
  );
}
