
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  deliveryApiRequest,
  setDeliveryAccessToken,
  clearDeliveryAccessToken
} from "../services/deliveryApi";

const DeliveryAuthContext = createContext(null);

export const DeliveryAuthProvider = ({ children }) => {
  const [deliveryAgent, setDeliveryAgent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await deliveryApiRequest(
          "/api/delivery-auth/me"
        );

        if (!response.ok) {
          setDeliveryAgent(null);
          clearDeliveryAccessToken();
          return;
        }

        const data = await response.json();
        setDeliveryAgent(data.deliveryAgent);

      } catch (error) {
        setDeliveryAgent(null);
        clearDeliveryAccessToken();

      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Delivery Agent Login
  const login = async (email, password) => {
    const response = await deliveryApiRequest(
      "/api/delivery-auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      },
      false
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    setDeliveryAccessToken(data.accessToken);
    setDeliveryAgent(data.deliveryAgent);

    return data;
  };

  // Delivery Agent Logout
  const logout = async () => {
    try {
      await deliveryApiRequest(
        "/api/delivery-auth/logout",
        { method: "POST" },
        false
      );
    } finally {
      clearDeliveryAccessToken();
      setDeliveryAgent(null);
    }
  };

  return (
    <DeliveryAuthContext.Provider
      value={{
        deliveryAgent,
        loading,
        login,
        logout
      }}
    >
      {children}
    </DeliveryAuthContext.Provider>
  );
};

export const useDeliveryAuth = () =>
  useContext(DeliveryAuthContext);
