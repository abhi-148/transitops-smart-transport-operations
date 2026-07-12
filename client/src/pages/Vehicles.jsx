import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddVehicleModal from "../components/AddVehicleModal";
import Loading from "../components/Loading";
import api from "../services/api";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
 const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data.data);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Vehicle Management
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your fleet vehicles
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-col md:flex-row gap-4">

  <input
    type="text"
    placeholder="Search Registration..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg px-4 py-2 flex-1"
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="border rounded-lg px-4 py-2 w-52"
  >
    <option value="All">All Status</option>
    <option value="Available">Available</option>
    <option value="On Trip">On Trip</option>
    <option value="Maintenance">Maintenance</option>
  </select>

</div>

       <button
  onClick={() => setOpenModal(true)}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold shadow"
>
  + Add Vehicle
</button>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4 text-left">Registration</th>
              <th className="p-4 text-left">Vehicle</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Capacity</th>
              <th className="p-4 text-left">Odometer</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="7" className="text-center py-10">
                  <Loading />
                </td>
              </tr>

            ) : vehicles.length === 0 ? (

              <tr>
                <td colSpan="7" className="text-center py-10">
                  No Vehicles Found
                </td>
              </tr>

            ) : (

             vehicles
  .filter((vehicle) => {

    const searchMatch =
      vehicle.registration_number
        .toLowerCase()
        .includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All"
        ? true
        : vehicle.status === statusFilter;

    return searchMatch && statusMatch;

  })
  .map((vehicle) => (

                <tr
                  key={vehicle.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4">
                    {vehicle.registration_number}
                  </td>

                  <td className="p-4">
                    {vehicle.vehicle_name}
                  </td>

                  <td className="p-4">
                    {vehicle.vehicle_type}
                  </td>

                  <td className="p-4">
                    {vehicle.load_capacity} KG
                  </td>

                  <td className="p-4">
                    {vehicle.odometer} KM
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                        vehicle.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : vehicle.status === "On Trip"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {vehicle.status}
                    </span>

                  </td>

                  <td className="p-4 text-center space-x-3">

                    <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddVehicleModal
  open={openModal}
  onClose={() => setOpenModal(false)}
  onSuccess={fetchVehicles}
/>

      
    </MainLayout>
  );
}

export default Vehicles;