
const API_URL = import.meta.env.VITE_API_URL;

let accessToken = null;
let refreshPromise = null;

export const setCustomerAccessToken = (token) => {
  accessToken = token;
};

export const clearCustomerAccessToken = () => {
  accessToken = null;
};

export const refreshCustomerAccessToken = async () => {
  try {
    const response = await fetch(
      `${API_URL}/api/customer-auth/refresh`,
      {
        method: "POST",
        credentials: "include"
      }
    );

    if (!response.ok) {
      clearCustomerAccessToken();
      return false;
    }

    const data = await response.json();

    setCustomerAccessToken(data.accessToken);
    return true;
  } catch (error) {
    clearCustomerAccessToken();
    return false;
  }
};

export const customerApiRequest = async (
  endpoint,
  options = {},
  retry = true
) => {
  const headers = new Headers(options.headers || {});

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: "include"
  });

  const noRefreshEndpoints = [
    "/api/customer-auth/login",
    "/api/customer-auth/register",
    "/api/customer-auth/refresh"
  ];

  if (
    response.status === 401 &&
    retry &&
    !noRefreshEndpoints.includes(endpoint)
  ) {
    if (!refreshPromise) {
      refreshPromise = refreshCustomerAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    const refreshed = await refreshPromise;

    if (refreshed) {
      return customerApiRequest(endpoint, options, false);
    }

    clearCustomerAccessToken();
  }

  return response;
};
