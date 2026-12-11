
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminFoods from "./pages/admin/AdminFoods";
import AdminAddFood from "./pages/admin/AdminAddFood";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />}
        />
        <Route path="/admin/foods" element={<AdminFoods />} />
        <Route path="/admin/add-food" element={<AdminAddFood />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
