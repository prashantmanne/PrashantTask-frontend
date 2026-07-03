import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/login", login);

      alert(res.data);

     
        navigate("/home");
    
    } catch (err) {
      alert("Login Failed");
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white w-[420px] p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-green-300 mb-8">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 outline-none "
          />

          <button className="w-full bg-green-300 text-white py-3 rounded-lg">
            Login
          </button>

        </form>

        <p className="text-center mt-5">
          Don't have an account?

          <span
            className="text-blue-600 ml-2 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register
          </span>

        </p>

      </div>

    </div>
  );
};

export default Login;