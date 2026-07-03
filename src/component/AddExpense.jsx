import { useState } from "react";
import axios from "axios";

export default function AddExpense({ setPage, loadExpenses }) {
  const [expense, setExpense] = useState({
    expancename: "",
    amount: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const saveExpense = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        "/api/addExpense",
        expense
      );

      alert("Expense Added Successfully");

      setExpense({
        expancename: "",
        amount: "",
        date: "",
        description: "",
      });

      loadExpenses();
      setPage("list");
    } catch (err) {
      console.log(err);
      alert("Failed to Add Expense");
    }
  };

  return (
    <div className="flex justify-center mt-10">

      <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center text-gray-700 mb-8">
          Add New Expense
        </h2>

        <form onSubmit={saveExpense} className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Expense Name
            </label>

            <input
              type="text"
              name="expancename"
              value={expense.expancename}
              onChange={handleChange}
              placeholder="Expense Name"
              className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Amount
            </label>

            <input
              type="number"
              name="amount"
              value={expense.amount}
              onChange={handleChange}
              placeholder="Amount"
              className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={expense.date}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Description
            </label>

            <textarea
              rows="4"
              name="description"
              value={expense.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-semibold transition"
          >
            Add Expense
          </button>

          <button
            type="button"
            onClick={() => setPage("home")}
            className="w-full bg-green-500 hover:bg-gray-600 text-white py-3 rounded-md"
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
}