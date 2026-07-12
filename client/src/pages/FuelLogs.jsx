import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddFuelModal from "../components/AddFuelModal";
import api from "../services/api";

function FuelLogs() {

  const [fuelLogs, setFuelLogs] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchFuelLogs();
  }, []);

  const fetchFuelLogs = async () => {
    try {
      const res = await api.get("/fuel");
      setFuelLogs(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MainLayout>

      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold">
            Fuel Logs
          </h1>

          <p className="text-gray-500">
            Fuel Consumption Management
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
        >
          + Add Fuel
        </button>

      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4 text-left">Trip</th>
              <th className="p-4 text-left">Vehicle</th>
              <th className="p-4 text-left">Driver</th>
              <th className="p-4 text-left">Liters</th>
              <th className="p-4 text-left">Cost</th>
              <th className="p-4 text-left">Date</th>
            </tr>

          </thead>

          <tbody>

            {fuelLogs.length === 0 ? (

              <tr>
                <td colSpan="6" className="text-center py-8">
                  No Fuel Logs Found
                </td>
              </tr>

            ) : (

              fuelLogs.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {item.source} → {item.destination}
                  </td>

                  <td className="p-4">
                    {item.registration_number}
                  </td>

                  <td className="p-4">
                    {item.full_name}
                  </td>

                  <td className="p-4">
                    {item.liters} L
                  </td>

                  <td className="p-4">
                    ₹{item.cost}
                  </td>

                  <td className="p-4">
                    {item.fuel_date?.substring(0,10)}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddFuelModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchFuelLogs}
      />

    </MainLayout>
  );
}

export default FuelLogs;