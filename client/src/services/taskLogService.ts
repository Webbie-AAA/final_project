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

export async function getCategoryTaskLogs(userId: number) {

    const token = await SecureStore.getItemAsync('token');

    //console.log('User ID:', userId);
    //console.log('Token exists:', !!token);

    const response = await fetch(
        `${API_URL}/task-log/categories/${userId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log('Response status:', response.status);

    if (!response.ok) {
        const error = await response.text();
        console.log('Backend error:', error);

        throw new Error('Failed to retrieve category task logs');
    }

    return await response.json();
}

export async function getLogHistory(userId: number, taskId: number) {

    const token = await SecureStore.getItemAsync('token');

    const response = await fetch(
        `${API_URL}/task-log/${userId}/${taskId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error('Failed to retrieve task history');
    }

    return await response.json();
}

export async function getStreak() {
    const token = await SecureStore.getItemAsync('token')

    const response = await fetch(`${API_URL}/task-log/streak`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if (!response.ok) {
        throw new Error('Failed to get streak')
    }

    return await response.json()
}