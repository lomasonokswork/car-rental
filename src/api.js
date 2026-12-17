const API_URL = import.meta.env.VITE_API_URL;

async function get(path) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Servera kļūda: ${response.status}`);
  }
  const json = await response.json();
  return json.data;
}

export function getCars(params = {}) {
  const query = new URLSearchParams(params).toString();
  return get(`/cars${query ? `?${query}` : ''}`);
}

export const getCar = (id) => get(`/cars/${id}`);
export const getCategories = () => get('/categories');