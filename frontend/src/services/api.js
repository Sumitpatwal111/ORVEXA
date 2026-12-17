const API_URL = (process.env.REACT_APP_API_URL || "/api").replace(/\/+$/, "");

export const apiUrl = (path = "") => {
  const normalizedPath = path.replace(/^\/+/, "").replace(/^api\/?/i, "");
  const baseUrl = API_URL.replace(/\/api$/i, "");
  return normalizedPath ? `${baseUrl}/api/${normalizedPath}` : `${baseUrl}/api`;
};
