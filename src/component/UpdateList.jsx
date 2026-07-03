import { useEffect, useState } from "react";
import axios from "axios";

export default function UpdateExpense({
  editId,
  setPage,
  loadExpenses,
}) {

  const [expense, setExpense] = useState({
    expancename: "",
    amount: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    getExpense();
  }, []);

  const getExpense = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/get/${editId}`
      );

      setExpense(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const change = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const updateExpense = async (e) => {
    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:8080/api/update/${editId}`,
        expense
      );

      alert("Expense Updated Successfully");

      loadExpenses();

      setPage("list");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="flex justify-center mt-10">

      <div className="bg-white shadow-lg rounded-xl w-full max-w-2xl p-8">

        <h2 className="text-3xl font-bold text-center mb-8">
          Update Expense
        </h2>

        <form
          onSubmit={updateExpense}
          className="space-y-5"
        >

          <div>
            <label className="font-semibold">
              Expense Name
            </label>

            <input
              type="text"
              name="expancename"
              value={expense.expancename}
              onChange={change}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Amount
            </label>

            <input
              type="number"
              name="amount"
              value={expense.amount}
              onChange={change}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={expense.date}
              onChange={change}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Description
            </label>

            <textarea
              rows="4"
              name="description"
              value={expense.description}
              onChange={change}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          <button
            className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
          >
            Update Expense
          </button>

          <button
            type="button"
            onClick={() => setPage("list")}
            className="w-full bg-gray-500 text-white p-3 rounded-lg"
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
}