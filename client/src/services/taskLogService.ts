import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function createTaskLog(
  taskId: number,
  duration: number,
  completion: number
) {
  const token = await SecureStore.getItemAsync('token');

  const response = await fetch(`${API_URL}/tasklogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      task_id: taskId,
      duration: duration,
      task_completion: completion
    })
  });

  if (!response.ok) {
    throw new Error('Failed to create task log');
  }

  return await response.json();
}