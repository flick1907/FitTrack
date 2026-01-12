import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import "../styles/layout.css";
import "../styles/pages.css";

export default function Nutrition() {
  const [weight, setWeight] = useState("");
  const [fat, setFat] = useState("");
  const [diet, setDiet] = useState("veg");
  const [result, setResult] = useState(null);

  const calculatePlan = () => {
    if (!weight || !fat) return alert("Enter all details");

    const w = parseFloat(weight);
    const bf = parseFloat(fat);


    const calories = Math.round(w * 30);
    const protein = Math.round(w * 1.8);

    let goal;
    if (bf > 25) goal = "Fat Loss Focus";
    else if (bf > 18) goal = "Recomposition";
    else goal = "Lean Muscle Gain";

    const plan =
      diet === "veg"
        ? [
            "Breakfast: Paneer bhurji + 2 roti",
            "Lunch: Dal, rice, salad",
            "Snack: Roasted chana / fruit",
            "Dinner: Soya / paneer + veggies",
          ]
        : [
            "Breakfast: 3 eggs + toast",
            "Lunch: Chicken + rice + salad",
            "Snack: Boiled eggs / fruit",
            "Dinner: Chicken / fish + veggies",
          ];

    setResult({ calories, protein, goal, plan });
  };

  return (
    <div className="layout">
      <Sidebar />
      <main>
        <Topbar title="Nutrition Planner" />

        <div className="page">
          <div className="nutrition-form card">
            <h3>Enter Your Details</h3>

            <input
              type="number"
              placeholder="Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            <input
              type="number"
              placeholder="Body Fat %"
              value={fat}
              onChange={(e) => setFat(e.target.value)}
            />

            <select value={diet} onChange={(e) => setDiet(e.target.value)}>
              <option value="veg">Vegetarian</option>
              <option value="nonveg">Non-Vegetarian</option>
            </select>

            <button className="primary" onClick={calculatePlan}>
              Generate Plan
            </button>
          </div>

          {result && (
            <div className="nutrition-result">
              <div className="card">
                <h4>🎯 Goal</h4>
                <p>{result.goal}</p>
              </div>

              <div className="card">
                <h4>🔥 Daily Calories</h4>
                <p>{result.calories} kcal</p>
              </div>

              <div className="card">
                <h4>💪 Protein Target</h4>
                <p>{result.protein} g / day</p>
              </div>

              <div className="card">
                <h4>🥗 Sample Diet Plan</h4>
                <ul>
                  {result.plan.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
