import "./App.css";

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { CustomerAuthProvider } from "./context/CustomerAuthContext";
import { CartProvider } from "./context/CartContext";

import ProtectedRoute from "./components/ProtectedRoute";
import CustomerProtectedRoute from "./components/CustomerProtectedRoute";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";

// Pages load only when opened, and the spinner shows meanwhile
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminFoods = lazy(() => import("./pages/admin/AdminFoods"));
const AdminAddFood = lazy(() => import("./pages/admin/AdminAddFood"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));

const CustomerLogin = lazy(() => import("./pages/customer/CustomerLogin"));
const CustomerRegister = lazy(() => import("./pages/customer/CustomerRegister"));
const CustomerProfile = lazy(() => import("./pages/customer/CustomerProfile"));
const MyOrders = lazy(() => import("./pages/customer/MyOrders"));

const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const FoodDetails = lazy(() => import("./pages/FoodDetails"));
const Home = lazy(() => import("./pages/Home"));
const Menu = lazy(() => import("./pages/Menu"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CustomerAuthProvider>
          <CartProvider>
            <Navbar />

            <Suspense fallback={<Loader />}>
              <Routes>
                {/* Public Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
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
            </Suspense>
          </CartProvider>
        </CustomerAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;