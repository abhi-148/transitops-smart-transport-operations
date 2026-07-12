import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

function AddDocumentModal({ open, onClose, onSuccess }) {
  const [vehicles, setVehicles] = useState([]);

  const [formData, setFormData] = useState({
    vehicle_id: "",
    document_type: "",
  });

  const [file, setFile] = useState(null);

  useEffect(() => {
    if (open) {
      api.get("/vehicles").then((res) => {
        setVehicles(res.data.data);
      });
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please Select a File");
      return;
    }

    const data = new FormData();

    data.append("vehicle_id", formData.vehicle_id);
    data.append("document_type", formData.document_type);
    data.append("document", file);

    try {
      await api.post("/documents", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Document Uploaded Successfully");

      onSuccess();
      onClose();

      setFormData({
        vehicle_id: "",
        document_type: "",
      });

      setFile(null);

    } catch (err) {
      console.log(err);
      toast.error("Upload Failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-[600px] p-6">

        <h2 className="text-2xl font-bold mb-6">
          Upload Vehicle Document
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <select
            value={formData.vehicle_id}
            onChange={(e) =>
              setFormData({
                ...formData,
                vehicle_id: e.target.value,
              })
            }
            className="w-full border rounded-lg px-4 py-3"
            required
          >
            <option value="">Select Vehicle</option>

            {vehicles.map((vehicle) => (
              <option
                key={vehicle.id}
                value={vehicle.id}
              >
                {vehicle.registration_number}
              </option>
            ))}

          </select>

          <select
            value={formData.document_type}
            onChange={(e) =>
              setFormData({
                ...formData,
                document_type: e.target.value,
              })
            }
            className="w-full border rounded-lg px-4 py-3"
            required
          >
            <option value="">Document Type</option>

            <option value="RC Book">
              RC Book
            </option>

            <option value="Insurance">
              Insurance
            </option>

            <option value="PUC">
              PUC Certificate
            </option>

            <option value="Fitness">
              Fitness Certificate
            </option>

          </select>

          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-5 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
              Upload
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddDocumentModal;