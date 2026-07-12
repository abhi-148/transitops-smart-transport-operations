import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import api from "../services/api";

function Reports() {

  const [data, setData] = useState({});

  const sendReminder = async () => {
  try {
    const res = await api.get("/email/license-reminder");

    toast.success(res.data.message);

  } catch (err) {

    toast.error("Unable to Send Emails");

  }
};

  useEffect(() => {

    api.get("/reports")
      .then((res) => {

        setData(res.data.data);

      });

  }, []);

  return (

    <MainLayout>

   <div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold">
    Reports Dashboard
  </h1>

  <div className="flex gap-3">

    <button
      onClick={() => {
        const csv =
`Vehicles,Drivers,Trips,Maintenance,Expenses,Fuel Logs
${data.totalVehicles},
${data.totalDrivers},
${data.activeTrips},
${data.maintenanceVehicles},
${data.totalExpense},
${data.fuelLogs}`;

        const blob = new Blob([csv], {
          type: "text/csv",
        });

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;
        a.download = "TransitOps_Report.csv";

        a.click();
      }}
      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
    >
      Export CSV
    </button>

    <button
      onClick={sendReminder}
      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
    >
      📧 Send Reminder
    </button>

  </div>

</div>

      <div className="grid grid-cols-3 gap-6">

       <DashboardCard
  icon="🚚"
  title="Vehicles"
  value={data.totalVehicles}
/>

        <DashboardCard
          icon="👨‍💼"
          title="Drivers"
          value={data.totalDrivers}
        />

        <DashboardCard
          icon="🚗"
          title="Trips"
          value={data.activeTrips}
        />

        <DashboardCard
          icon="🔧"
          title="Maintenance"
          value={data.maintenanceVehicles}
        />

        <DashboardCard
          icon="💰"
          title="Expenses"
          value={`₹${data.totalExpense}`}
        />

        <DashboardCard
          icon="⛽"
          title="Fuel Logs"
          value={data.fuelLogs}
        />

      </div>

    </MainLayout>

  );

}

export default Reports;