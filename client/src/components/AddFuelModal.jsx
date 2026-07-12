import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function AddFuelModal({ open, onClose, onSuccess }) {

  const [trips, setTrips] = useState([]);

  const [formData, setFormData] = useState({
    trip_id: "",
    liters: "",
    cost: "",
    fuel_date: ""
  });

  useEffect(() => {

    if (open) {

      api.get("/trips")
        .then((res) => {

          const completedTrips = res.data.data.filter(
            (trip) => trip.status === "Completed"
          );

          setTrips(completedTrips);

        });

    }

  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/fuel", formData);

      toast.success("Fuel Log Added Successfully");

      onSuccess();
      onClose();

      setFormData({
        trip_id: "",
        liters: "",
        cost: "",
        fuel_date: ""
      });

    } catch (err) {

      console.log(err);

      toast.error("Unable to Add Fuel Log");

    }

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-[600px] p-6 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          Add Fuel Log
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <select
            name="trip_id"
            value={formData.trip_id}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          >

            <option value="">
              Select Completed Trip
            </option>

            {trips.map((trip) => (

              <option
                key={trip.id}
                value={trip.id}
              >

                {trip.registration_number}
                {" - "}
                {trip.source}
                →
                {trip.destination}

              </option>

            ))}

          </select>

          <input
            type="number"
            name="liters"
            placeholder="Fuel Liters"
            value={formData.liters}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="number"
            name="cost"
            placeholder="Fuel Cost"
            value={formData.cost}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="date"
            name="fuel_date"
            value={formData.fuel_date}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-5 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}

export default AddFuelModal;