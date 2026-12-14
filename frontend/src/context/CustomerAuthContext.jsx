
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  customerApiRequest,
  setCustomerAccessToken,
  clearCustomerAccessToken
} from "../services/customerApi";

const CustomerAuthContext = createContext(null);

export const CustomerAuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore customer session
  useEffect(() => {
    const checkCustomerAuth = async () => {
      try {
        const response = await customerApiRequest(
          "/api/customer-auth/me"
        );

        if (!response.ok) {
          setCustomer(null);
          clearCustomerAccessToken();
          return;
        }

        const data = await response.json();
        setCustomer(data.customer);
      } catch (error) {
        setCustomer(null);
        clearCustomerAccessToken();
      } finally {
        setLoading(false);
      }
    };

    checkCustomerAuth();
  }, []);

  // Register customer
  const register = async (customerData) => {
    const response = await customerApiRequest(
      "/api/customer-auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(customerData)
      },
      false
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  };

  // Customer login
  const login = async (email, password) => {
    const response = await customerApiRequest(
      "/api/customer-auth/login",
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

    setCustomerAccessToken(data.accessToken);
    setCustomer(data.customer);

    return data;
  };

  // Customer logout
  const logout = async () => {
    try {
      await customerApiRequest(
        "/api/customer-auth/logout",
        { method: "POST" },
        false
      );
    } finally {
      clearCustomerAccessToken();
      setCustomer(null);
    }
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        loading,
        register,
        login,
        logout
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
};

export const useCustomerAuth = () => {
  const context = useContext(CustomerAuthContext);

  if (!context) {
    throw new Error(
      "useCustomerAuth must be used inside CustomerAuthProvider"
    );
  }

  return context;
};
