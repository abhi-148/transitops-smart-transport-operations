import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function ExpenseChart({ data }) {

  const chartData = {
    labels: [
      "Fuel",
      "Maintenance",
      "Other",
    ],
    datasets: [
      {
        label: "Expenses",
        data: [
          data.fuel || 0,
          data.maintenance || 0,
          data.other || 0,
        ],
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <h2 className="text-xl font-bold mb-5">
        Expense Analytics
      </h2>

      <Bar data={chartData} />

    </div>
  );
}

export default ExpenseChart;