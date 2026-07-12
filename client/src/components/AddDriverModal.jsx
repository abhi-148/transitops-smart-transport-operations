import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function AddDriverModal({ open, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    full_name: "",
    license_number: "",
    license_expiry: "",
    phone: "",
    safety_score: 100,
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
      await api.post("/drivers", formData);

      toast.success("Driver Added Successfully");

      setFormData({
        full_name: "",
        license_number: "",
        license_expiry: "",
        phone: "",
        safety_score: 100,
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.log(err);
      toast.error("Unable to Add Driver");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-[600px] p-6">

        <h2 className="text-2xl font-bold mb-6">
          Add Driver
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="full_name"
            placeholder="Driver Name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="text"
            name="license_number"
            placeholder="License Number"
            value={formData.license_number}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="date"
            name="license_expiry"
            value={formData.license_expiry}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="number"
            name="safety_score"
            placeholder="Safety Score"
            value={formData.safety_score}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          />

          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 px-5 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
            >
              Save Driver
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddDriverModal;