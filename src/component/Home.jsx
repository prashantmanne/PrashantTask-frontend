import { useState } from "react";
import axios from "axios";

import AddExpense from "./AddExpense";
import ExpenseList from "./ExpenseList";
import UpdateExpense from "./UpdateList";

export default function Home() {

  const [page, setPage] = useState("home");

  const [expenses, setExpenses] = useState([]);

  const [editId, setEditId] = useState(null);

  const loadExpenses = async () => {

    const res = await api.get(
      "/api/fetchAll"
    );

    setExpenses(res.data);

  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      {page === "home" && (

        <div className="bg-white w-[700px] rounded-xl shadow-xl p-10">

          <h1 className="text-4xl font-bold text-center mb-8">
            Welcome to Expense Tracker
          </h1>

          <div className="flex justify-center gap-10">

            <button
              onClick={() => setPage("add")}
              className="text-green-600 font-semibold hover:underline"
            >
              Add Expense
            </button>

            <button
              onClick={() => {
                loadExpenses();
                setPage("list");
              }}
              className="text-green-600 font-semibold hover:underline"
            >
              Expense List
            </button>

          </div>

          <p className="text-center mt-8 text-gray-500">
            Track and manage your expenses efficiently.
          </p>

        </div>

      )}

      {page === "add" && (

        <AddExpense
          setPage={setPage}
          loadExpenses={loadExpenses}
        />

      )}

      {page === "list" && (

        <ExpenseList
          expenses={expenses}
          setExpenses={setExpenses}
          setEditId={setEditId}
          setPage={setPage}
        />

      )}

      {page === "update" && (

        <UpdateExpense
          editId={editId}
          setPage={setPage}
          loadExpenses={loadExpenses}
        />

      )}

    </div>

  );
}