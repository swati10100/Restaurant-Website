
import { Navigate, Outlet } from "react-router-dom";
import { useCustomerAuth } from "../context/CustomerAuthContext";

const CustomerProtectedRoute = () => {
  const { customer, loading } = useCustomerAuth();

  if (loading) {
    return <p>Checking your account...</p>;
  }

  if (!customer) {
    return <Navigate to="/account/login" replace />;
  }

  return <Outlet />;
};

export default CustomerProtectedRoute;
