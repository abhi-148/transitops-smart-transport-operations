import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import api from "../services/api";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalVehicles: 0,
    totalDrivers: 0,
    activeTrips: 0,
    maintenanceVehicles: 0,
    fuelLogs: 0,
    totalExpenses: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/dashboard/stats");

        if (response.data.success) {
          setDashboardData(response.data.data);
        }
      } catch (error) {
        console.error("Dashboard Error:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        🚛 TransitOps Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Vehicles"
          value={dashboardData.totalVehicles}
        />

        <DashboardCard
          title="Total Drivers"
          value={dashboardData.totalDrivers}
        />

        <DashboardCard
          title="Active Trips"
          value={dashboardData.activeTrips}
        />

        <DashboardCard
          title="Maintenance"
          value={dashboardData.maintenanceVehicles}
        />

        <DashboardCard
          title="Fuel Logs"
          value={dashboardData.fuelLogs}
        />

        <DashboardCard
          title="Expenses"
          value={`₹${dashboardData.totalExpenses}`}
        />
      </div>
    </MainLayout>
  );
}

export default Dashboard;