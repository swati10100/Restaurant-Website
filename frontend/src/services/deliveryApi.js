
const API_URL = import.meta.env.VITE_API_URL;

let deliveryAccessToken = null;
let refreshPromise = null;

export const setDeliveryAccessToken = (token) => {
  deliveryAccessToken = token;
};

export const getDeliveryAccessToken = () => deliveryAccessToken;

export const clearDeliveryAccessToken = () => {
  deliveryAccessToken = null;
};

export const deliveryApiRequest = async (
  endpoint,
  options = {},
  retry = true
) => {
  const headers = new Headers(options.headers || {});

  if (deliveryAccessToken) {
    headers.set(
      "Authorization",
      `Bearer ${deliveryAccessToken}`
    );
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: "include"
  });

  if (
    response.status === 401 &&
    retry &&
    endpoint !== "/api/delivery-auth/refresh"
  ) {
    if (!refreshPromise) {
      refreshPromise = refreshDeliveryAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    const refreshed = await refreshPromise;

    if (refreshed) {
      return deliveryApiRequest(endpoint, options, false);
    }

    clearDeliveryAccessToken();
  }

  return response;
};

export const refreshDeliveryAccessToken = async () => {
  try {
    const response = await fetch(
      `${API_URL}/api/delivery-auth/refresh`,
      {
        method: "POST",
        credentials: "include"
      }
    );

    if (!response.ok) {
      clearDeliveryAccessToken();
      return false;
    }

    const data = await response.json();

    setDeliveryAccessToken(data.accessToken);

    return true;
  } catch (error) {
    clearDeliveryAccessToken();
    return false;
  }
};
