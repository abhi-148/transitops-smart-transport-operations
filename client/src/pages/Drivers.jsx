import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddDriverModal from "../components/AddDriverModal";
import Loading from "../components/Loading";
import api from "../services/api";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const res = await api.get("/drivers");
      setDrivers(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Driver Management
        </h1>

        <button
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg"
          onClick={() => setOpenModal(true)}
        >
          + Add Driver
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">License</th>
              <th className="p-4">Expiry</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Safety</th>
              <th className="p-4">Status</th>
            </tr>

          </thead>

          <tbody>

            {drivers.map((driver) => (

              <tr key={driver.id} className="border-b">

                <td className="p-4">{driver.full_name}</td>

                <td className="p-4">{driver.license_number}</td>

                <td className="p-4">{driver.license_expiry}</td>

                <td className="p-4">{driver.phone}</td>

                <td className="p-4">{driver.safety_score}</td>

                <td className="p-4">{driver.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <AddDriverModal
  open={openModal}
  onClose={() => setOpenModal(false)}
  onSuccess={fetchDrivers}
/>

    </MainLayout>
  );
}

export default Drivers;