const API_URL = process.env.EXPO_PUBLIC_API_URL
console.log('API_URL:', API_URL)

export async function registerUser(username: string, password: string) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    })

    const data = await response.json()

    if (!response.ok) {
    throw new Error(data.message || "Failed to register user")
}

    return data
}

export async function loginUser(username: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error( data.message || "Failed to Login")
    }

    return data
}