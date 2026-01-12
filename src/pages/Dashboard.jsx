import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import StatCard from "../components/StatCard.jsx";
import { Line } from "react-chartjs-2";
import "../charts/chartConfig.js";
import "../styles/layout.css";
import "../styles/pages.css";

export default function Dashboard() {
  const data = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [{
      label: "Calories",
      data: [300,450,500,650,700,850,780],
      borderColor: "#5b8cff",
      backgroundColor: "rgba(91,140,255,0.2)",
      tension: 0.4
    }]
  };

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Topbar title="Dashboard" />
        <div className="page">
          <div className="grid">
            <StatCard label="Calories" value="2450" />
            <StatCard label="Workouts" value="18" />
            <StatCard label="Sleep" value="7.6h" />
          </div>
          <div className="chart-box">
            <Line data={data} />
          </div>
        </div>
      </main>
    </div>
  );
}
