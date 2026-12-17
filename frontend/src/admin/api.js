import { apiUrl } from "../services/api";

export const request = async (path, token, options = {}) => {
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
};

export const asList = (data, subject) => {
  if (!Array.isArray(data)) throw new Error(`Could not read ${subject}.`);
  return data;
};
