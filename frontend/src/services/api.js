
const API_URL = (
  process.env.REACT_APP_API_URL ||
  "https://orvexa-0ulh.onrender.com"
).replace(/\/+$/, "");

export const apiUrl = (path = "") => {
  const normalizedPath = path
    .replace(/^\/+/, "")
    .replace(/^api\/?/i, "");

  return normalizedPath
    ? `${API_URL}/api/${normalizedPath}`
    : `${API_URL}/api`;
};
