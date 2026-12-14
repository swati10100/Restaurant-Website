
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { CustomerAuthProvider } from "./context/CustomerAuthContext";
import { CartProvider } from "./context/CartContext";

import ProtectedRoute from "./components/ProtectedRoute";
import CustomerProtectedRoute from "./components/CustomerProtectedRoute";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminFoods from "./pages/admin/AdminFoods";
import AdminAddFood from "./pages/admin/AdminAddFood";
import AdminLogin from "./pages/admin/AdminLogin";

import CustomerLogin from "./pages/customer/CustomerLogin";
import CustomerRegister from "./pages/customer/CustomerRegister";
import CustomerProfile from "./pages/customer/CustomerProfile";
import MyOrders from "./pages/customer/MyOrders";
import AdminOrders from "./pages/admin/AdminOrders";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import FoodDetails from "./pages/FoodDetails";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CustomerAuthProvider>
          <CartProvider>
            <Navbar />

            <Routes>
              {/* Public Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/food/:id" element={<FoodDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />

              {/* Customer Authentication */}
              <Route path="/account/login" element={<CustomerLogin />} />
              <Route path="/account/register" element={<CustomerRegister />} />

              {/* Protected Customer Pages */}
              <Route element={<CustomerProtectedRoute />}>
                <Route path="/account/profile" element={<CustomerProfile />} />
                <Route path="/account/orders" element={<MyOrders />} />
              </Route>

              {/* Admin Login */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Protected Admin Pages */}
              <Route element={<ProtectedRoute />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/foods" element={<AdminFoods />} />
                <Route path="/admin/add-food" element={<AdminAddFood />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
              </Route>
            </Routes>
          </CartProvider>
        </CustomerAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
