import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddMaintenanceModal from "../components/AddMaintenanceModal";
import Loading from "../components/Loading";
import api from "../services/api";

function Maintenance() {
  const [maintenance, setMaintenance] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchMaintenance();
  }, []);

  const fetchMaintenance = async () => {
    try {
      const res = await api.get("/maintenance");
      setMaintenance(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">
            Maintenance Management
          </h1>

          <p className="text-gray-500">
            Vehicle maintenance workflow
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
        >
          + Add Maintenance
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

          <tr>
  <th className="p-4 text-left">Vehicle</th>
  <th className="p-4 text-left">Type</th>
  <th className="p-4 text-left">Description</th>
  <th className="p-4 text-left">Cost</th>
  <th className="p-4 text-left">Date</th>
  <th className="p-4 text-left">Status</th>
  <th className="p-4 text-center">Action</th>
</tr>

          </thead>

          <tbody>

            {maintenance.length === 0 ? (

              <tr>
                <td colSpan="7" className="text-center py-8">
                  No Maintenance Records
                </td>
              </tr>

            ) : (

              maintenance.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {item.registration_number}
                  </td>

                  <td className="p-4">
                    {item.maintenance_type}
                  </td>

                  <td className="p-4">
                    {item.description}
                  </td>

                  <td className="p-4">
                    ₹{item.cost}
                  </td>

                  <td className="p-4">
                    {item.maintenance_date?.substring(0,10)}
                  </td>

                  <td className="p-4">

                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                      {item.status}
                    </span>

                  </td>

                  <td className="p-4 text-center">

  {item.status === "In Progress" && (

    <button
      onClick={async () => {

        try {

          await api.put(`/maintenance/${item.id}/complete`);

          alert("Maintenance Completed");

          fetchMaintenance();

        } catch (err) {

          console.log(err);

        }

      }}

      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"

    >

      Complete

    </button>

  )}

</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddMaintenanceModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchMaintenance}
      />

    </MainLayout>
  );
}

export default Maintenance;