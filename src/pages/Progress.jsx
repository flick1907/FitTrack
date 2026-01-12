 import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import { Bar } from "react-chartjs-2";
import "../charts/chartConfig.js";
import "../styles/layout.css";
import "../styles/pages.css";

export default function Progress() {
  const data = {
    labels: ["Jan","Feb","Mar","Apr"],
    datasets: [{
      label: "Weight (kg)",
      data: [82,80,78,75],
      backgroundColor: "#22c55e"
    }]
  };

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Topbar title="Progress" />
        <div className="chart-box">
          <Bar data={data} />
        </div>
      </main>
    </div>
  );
}
