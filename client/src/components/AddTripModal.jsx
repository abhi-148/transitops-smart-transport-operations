import { useEffect, useState } from "react";
import api from "../services/api";

function AddTripModal({ open, onClose, onSuccess }) {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [formData, setFormData] = useState({
    vehicle_id: "",
    driver_id: "",
    source: "",
    destination: "",
    cargo_weight: "",
    distance_km: "",
    start_date: "",
  });

  useEffect(() => {
    if (open) {
      fetchData();
    }
  }, [open]);

 const fetchData = async () => {
  try {
    const vehicleRes = await api.get("/vehicles");
    const driverRes = await api.get("/drivers");

    console.log(vehicleRes.data);
    console.log(driverRes.data);

    setVehicles(vehicleRes.data.data);
    setDrivers(driverRes.data.data);
  } catch (err) {
    console.log(err);
  }
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/trips", formData);

    toast.success("Trip Created Successfully");

      onSuccess();

      onClose();

      setFormData({
        vehicle_id: "",
        driver_id: "",
        source: "",
        destination: "",
        cargo_weight: "",
        distance_km: "",
        start_date: "",
      });

    } catch (err) {
      console.log(err);
      toast.error("Unable to create trip");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-[650px] rounded-xl p-6 shadow-xl">

        <h2 className="text-2xl font-bold mb-5">
          Create Trip
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >

          <select
            name="vehicle_id"
            value={formData.vehicle_id}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          >
            <option value="">Select Vehicle</option>

            {vehicles
              .filter(v => v.status === "Available")
              .map(vehicle => (
                <option
                  key={vehicle.id}
                  value={vehicle.id}
                >
                  {vehicle.registration_number} - {vehicle.vehicle_name}
                </option>
              ))}
          </select>

          <select
            name="driver_id"
            value={formData.driver_id}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          >
            <option value="">Select Driver</option>

            {drivers
              .filter(d => d.status === "Available")
              .map(driver => (
                <option
                  key={driver.id}
                  value={driver.id}
                >
                  {driver.full_name}
                </option>
              ))}
          </select>

          <input
            name="source"
            placeholder="Source"
            value={formData.source}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            name="destination"
            placeholder="Destination"
            value={formData.destination}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="cargo_weight"
            placeholder="Cargo Weight (KG)"
            value={formData.cargo_weight}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="distance_km"
            placeholder="Distance (KM)"
            value={formData.distance_km}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="datetime-local"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            className="border p-3 rounded col-span-2"
            required
          />

          <div className="col-span-2 flex justify-end gap-3 mt-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-5 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded"
            >
              Create Trip
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddTripModal;