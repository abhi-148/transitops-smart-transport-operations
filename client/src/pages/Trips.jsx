import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddTripModal from "../components/AddTripModal";
import Loading from "../components/Loading";
import api from "../services/api";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await api.get("/trips");
      setTrips(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Trip Management
          </h1>
          <p className="text-gray-500">
            Manage transport trips
          </p>
        </div>

       <button
  onClick={() => setOpenModal(true)}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold"
>
  + Create Trip
</button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4 text-left">Vehicle</th>
              <th className="p-4 text-left">Driver</th>
              <th className="p-4 text-left">From</th>
              <th className="p-4 text-left">To</th>
              <th className="p-4 text-left">Cargo</th>
              <th className="p-4 text-left">Distance</th>
              <th className="p-4 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {trips.length === 0 ? (

              <tr>
                <td colSpan="7" className="text-center py-8">
                  No Trips Found
                </td>
              </tr>

            ) : (

              trips.map((trip) => (

                <tr key={trip.id} className="border-b hover:bg-gray-50">

                  <td className="p-4">
                    {trip.vehicle_name}
                  </td>

                  <td className="p-4">
                    {trip.full_name}
                  </td>

                  <td className="p-4">
                    {trip.source}
                  </td>

                  <td className="p-4">
                    {trip.destination}
                  </td>

                  <td className="p-4">
                    {trip.cargo_weight} KG
                  </td>

                  <td className="p-4">
                    {trip.distance_km} KM
                  </td>

                  <td className="p-4">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      {trip.status}
                    </span>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddTripModal
  open={openModal}
  onClose={() => setOpenModal(false)}
  onSuccess={fetchTrips}
/>

    </MainLayout>
  );
}

export default Trips;