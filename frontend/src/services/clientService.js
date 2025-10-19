const API_URL = "http://localhost:8080/api/clients";

export async function register(client) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(client),
  });
  return await res.json();
}

export async function login(client) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(client),
  });
  return await res.json();
}

export async function getClient(email) {
  const res = await fetch(`${API_URL}/${email}`);
  return await res.json();
}
