import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import VehicleStatusChart from "../components/charts/VehicleStatusChart";
import ExpenseChart from "../components/charts/ExpenseChart";
import FleetUtilization from "../components/charts/FleetUtilization";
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

  const [chartData, setChartData] = useState({
  available: 0,
  onTrip: 0,
  maintenance: 0,
  fuel: 0,
  maintenanceExpense: 0,
  other: 0,
});

  useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/dashboard/stats");

      if (response.data.success) {
        setDashboardData(response.data.data);
      }

      const chartRes = await api.get("/reports/charts");

      if (chartRes.data.success) {
        setChartData(chartRes.data.data);
      }

    } catch (error) {
      console.error(error);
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
  icon="🚚"
  title="Available Vehicles"
  value={dashboardData.availableVehicles}
/>

<DashboardCard
  icon="👨"
  title="Drivers On Duty"
  value={dashboardData.driversOnDuty}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

  <VehicleStatusChart
    data={chartData}
  />

  <FleetUtilization
    data={chartData}
  />

</div>

<div className="mt-8">

  <ExpenseChart
    data={chartData}
  />

</div> 


    </MainLayout>
  );
}

export default Dashboard;