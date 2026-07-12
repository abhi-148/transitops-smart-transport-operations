import { useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

function AddVehicleModal({ open, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    registration_number: "",
    vehicle_name: "",
    vehicle_type: "Truck",
    load_capacity: "",
    odometer: "",
    purchase_cost: "",
    status: "Available",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/vehicles", formData);

     toast.success("Vehicle Added Successfully");

      onSuccess();

      onClose();
    } catch (err) {
      toast.error("Error adding vehicle");
      console.log(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

      <div className="bg-white w-[500px] rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5">
          Add Vehicle
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="registration_number"
            placeholder="Registration Number"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            name="vehicle_name"
            placeholder="Vehicle Name"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <select
            name="vehicle_type"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          >
            <option>Truck</option>
            <option>Mini Truck</option>
            <option>Van</option>
            <option>Pickup</option>
            <option>Container</option>
          </select>

          <input
            name="load_capacity"
            type="number"
            placeholder="Capacity"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            name="odometer"
            type="number"
            placeholder="Odometer"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            name="purchase_cost"
            type="number"
            placeholder="Purchase Cost"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <select
            name="status"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          >
            <option>Available</option>
            <option>On Trip</option>
            <option>Maintenance</option>
          </select>

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>

            <button
              className="px-5 py-2 bg-indigo-600 text-white rounded"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddVehicleModal;