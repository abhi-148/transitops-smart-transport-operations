import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import api from "../services/api";

function Reports() {

  const [data, setData] = useState({});

  useEffect(() => {

    api.get("/reports")
      .then((res) => {

        setData(res.data.data);

      });

  }, []);

  return (

    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">

        Reports Dashboard

      </h1>

      <div className="grid grid-cols-3 gap-6">

        <DashboardCard
          title="Vehicles"
          value={data.totalVehicles}
        />

        <DashboardCard
          title="Drivers"
          value={data.totalDrivers}
        />

        <DashboardCard
          title="Trips"
          value={data.activeTrips}
        />

        <DashboardCard
          title="Maintenance"
          value={data.maintenanceVehicles}
        />

        <DashboardCard
          title="Expenses"
          value={`₹${data.totalExpense}`}
        />

        <DashboardCard
          title="Fuel Logs"
          value={data.fuelLogs}
        />

      </div>

    </MainLayout>

  );

}

export default Reports;