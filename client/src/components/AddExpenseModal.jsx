import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

function AddExpenseModal({
  open,
  onClose,
  onSuccess,
}) {

  const [trips, setTrips] = useState([]);

  const [formData, setFormData] = useState({
    trip_id: "",
    expense_type: "Fuel",
    amount: "",
    description: "",
    expense_date: "",
  });

  useEffect(() => {

    if (open) {

      api.get("/trips")
        .then((res) => {

          setTrips(res.data.data);

        });

    }

  }, [open]);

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

      await api.post(
        "/expenses",
        formData
      );

      toast.success("Expense Added Successfully");

      onSuccess();

      onClose();

      setFormData({
        trip_id: "",
        expense_type: "Fuel",
        amount: "",
        description: "",
        expense_date: "",
      });

    } catch (err) {

      console.log(err);

      toast.error("Unable to Add Expense");

    }

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-[600px] rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-5">

          Add Expense

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <select
            name="trip_id"
            value={formData.trip_id}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          >

            <option value="">

              Select Trip

            </option>

            {

              trips.map((trip) => (

                <option
                  key={trip.id}
                  value={trip.id}
                >

                  Trip #{trip.id}

                </option>

              ))

            }

          </select>

          <select
            name="expense_type"
            value={formData.expense_type}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >

            <option>Fuel</option>
            <option>Toll</option>
            <option>Repair</option>
            <option>Other</option>

          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            rows="3"
          />

          <input
            type="date"
            name="expense_date"
            value={formData.expense_date}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          />

          <div className="flex justify-end gap-3">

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
              Save Expense
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default AddExpenseModal;