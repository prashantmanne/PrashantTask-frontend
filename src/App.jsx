import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/login";
import Register from "./component/registration";
import Home from "./component/Home";



function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;