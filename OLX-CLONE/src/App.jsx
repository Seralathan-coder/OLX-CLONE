import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Home from "./Home.jsx";
import Sell from "./Sell.jsx";

function App() {
  return (
    <BrowserRouter>

      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
      <Link to="/Login">Login</Link>
      <Link to="/sell">Sell</Link>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/sell" element={<Sell />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;