import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function VehicleStatusChart({ data }) {

  const chartData = {
    labels: [
      "Available",
      "On Trip",
      "Maintenance",
    ],
    datasets: [
      {
        data: [
          data.available || 0,
          data.onTrip || 0,
          data.maintenance || 0,
        ],
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-5">
        Vehicle Status
      </h2>

      <Pie data={chartData} />
    </div>
  );
}

export default VehicleStatusChart;