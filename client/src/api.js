// Base address of the backend server. On the live site this comes from
// the VITE_API_URL setting; on this computer it falls back to localhost.
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// One function that every page uses to talk to the backend.
// path   : the API address, e.g. "/api/projects"
// method : GET, POST, PUT or DELETE
// body   : the data to send (for POST and PUT)
// token  : the sign-in token, sent so the backend knows who is asking
export async function apiRequest(path, method = "GET", body = null, token = null) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}