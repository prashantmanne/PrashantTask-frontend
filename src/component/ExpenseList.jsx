import axios from "axios";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function ExpenseList({
  setPage,
  setEditId,
  expenses,
  setExpenses,
}) {

  const loadExpenses = async () => {
    try {
      const res = await api.get(
        "/api/fetch"
      );

      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const deleteExpense = async (id) => {

    if (!window.confirm("Delete Expense ?")) return;

    try {

      await api.delete(
        `/api/delete/${id}`
      );

      loadExpenses();

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <div className="max-w-5xl mx-auto mt-10">

      <div className="bg-white shadow-lg rounded-lg p-8">

        <h2 className="text-3xl font-bold text-center mb-8 text-gray-700">
          Expense List
        </h2>

        {
          expenses.length === 0 ? (

            <p className="text-center text-gray-500">
              No Expenses Found
            </p>

          ) : (

            expenses.map((item) => (

              <div
                key={item.id}
                className="border rounded-lg p-5 mb-5 hover:shadow-lg transition"
              >

                <h3 className="text-xl font-bold text-green-600">
                  {item.expancename}
                </h3>

                <p className="mt-2">
                  <span className="font-semibold">
                    Amount :
                  </span>{" "}
                  ₹ {item.amount}
                </p>

                <p>
                  <span className="font-semibold">
                    Date :
                  </span>{" "}
                  {item.date}
                </p>

                <p className="mt-2 text-gray-600">
                  {item.description}
                </p>

                <div className="flex gap-3 mt-5">

                  <button
                    onClick={() => {
                      setEditId(item.id);
                      setPage("update");
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(item.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          )
        }

        <button
          onClick={() => setPage("home")}
          className="mt-5 bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded"
        >
          Back
        </button>

      </div>

    </div>

  );
}