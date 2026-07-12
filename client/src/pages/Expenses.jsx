import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AddExpenseModal from "../components/AddExpenseModal";
import Loading from "../components/Loading";
import api from "../services/api";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">
            Expense Management
          </h1>

          <p className="text-gray-500">
            Manage trip expenses
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >
          + Add Expense
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">Trip</th>
              <th className="p-4">Type</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Description</th>
              <th className="p-4">Date</th>
            </tr>

          </thead>

          <tbody>

            {expenses.length === 0 ? (

              <tr>
                <td colSpan="5" className="text-center py-8">
                  No Expenses Found
                </td>
              </tr>

            ) : (

              expenses.map((expense) => (

                <tr
                  key={expense.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    #{expense.trip_id}
                  </td>

                  <td className="p-4">
                    {expense.expense_type}
                  </td>

                  <td className="p-4">
                    ₹{expense.amount}
                  </td>

                  <td className="p-4">
                    {expense.description}
                  </td>

                  <td className="p-4">
                    {expense.expense_date?.substring(0,10)}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <AddExpenseModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchExpenses}
      />

    </MainLayout>
  );
}

export default Expenses;