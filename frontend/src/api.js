const API_URL = "http://localhost:3001/api/todos";

async function handleResponse(response) {
  const body = await response.json();
  if (!response.ok) {
    throw new Error(body.error || "Ocurrió un error inesperado");
  }
  return body.data;
}

export async function getTodos(status, search) {
  let url = API_URL + "?";
  if (status && status !== "all") url += `status=${status}&`;
  if (search) url += `search=${encodeURIComponent(search)}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function createTodo(title, description) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return handleResponse(response);
}

export async function updateTodo(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  return handleResponse(response);
}

export async function deleteTodo(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
