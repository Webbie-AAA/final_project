const API_URL = process.env.EXPO_PUBLIC_API_URL

export async function getTasks(subcategoryId: string) {
    const response = await fetch(`${API_URL}/tasks/${subcategoryId}`)

    if (!response.ok) {
        throw new Error('Failed to get tasks')
    }

    return await response.json()
}