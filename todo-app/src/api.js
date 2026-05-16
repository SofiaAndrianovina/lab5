// src/api.js
const API_URL = 'http://localhost:3001';
const USER_ID = 1;

export async function fetchTodos() {
  const response = await fetch(`${API_URL}/todos?userId=${USER_ID}`);
  if (!response.ok) throw new Error('Failed to fetch todos');
  const todos = await response.json();
  return todos;
}

export async function createTodo(title) {
  const response = await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userId: USER_ID,
      title: title,
      completed: false,
    }),
  });
  if (!response.ok) throw new Error('Failed to create todo');
  return await response.json();
}

export async function updateTodoStatus(id, completed) {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) throw new Error('Failed to update todo');
  return await response.json();
}

export async function deleteTodo(id) {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete todo');
  return true;
}