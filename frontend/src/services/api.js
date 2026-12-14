
const API_URL = import.meta.env.VITE_API_URL;

let accessToken = null;
let refreshPromise = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

export const clearAccessToken = () => {
  accessToken = null;
};

export const apiRequest = async (endpoint, options = {}, retry = true) => {
  const headers = new Headers(options.headers || {});

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: "include"
  });

  if (response.status === 401 && retry && endpoint !== "/api/auth/refresh") {
    if (!refreshPromise) {
      refreshPromise = refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    const refreshed = await refreshPromise;

    if (refreshed) {
      return apiRequest(endpoint, options, false);
    }

    clearAccessToken();
  }

  return response;
};

export const refreshAccessToken = async () => {
  try {
    const response = await fetch(`${API_URL}/api/auth/refresh`, {
      method: "POST",
      credentials: "include"
    });

    if (!response.ok) {
      clearAccessToken();
      return false;
    }

    const data = await response.json();

    setAccessToken(data.accessToken);

    return true;
  } catch (error) {
    clearAccessToken();
    return false;
  }
};
