
import { Navigate, Outlet } from "react-router-dom";

import { useDeliveryAuth } from "../context/DeliveryAuthContext";
import Loader from "./Loader";

const DeliveryProtectedRoute = () => {
  const { deliveryAgent, loading } = useDeliveryAuth();

  if (loading) {
    return <Loader />;
  }

  if (!deliveryAgent) {
    return <Navigate to="/delivery/login" replace />;
  }

  return <Outlet />;
};

export default DeliveryProtectedRoute;
