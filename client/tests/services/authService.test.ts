import { registerUser } from "../../src/services/authService"

globalThis.fetch = jest.fn()

const mockFetch = jest.mocked(globalThis.fetch)

beforeEach(() => {
    jest.resetAllMocks()
})

describe('authService', () => {
    it('successfully registers a user', async () => {
        const mockData = { message: 'User registered successfully', user: { id: 1, username: 'testuser' } }
        
        mockFetch.mockResolvedValueOnce({
            ok: true,
            status: 201,
            json: async () => mockData,
        } as Response)

        const result = await registerUser('testuser', 'password123')

        expect(result).toEqual(mockData)
        expect(mockFetch).toHaveBeenCalledTimes(1)
    })

    it('sends the correct registration request', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: true,
            status: 201,
            json: async () => ({ message: 'Success' }),
        } as Response)

        await registerUser('testuser', 'password123')

        expect(mockFetch).toHaveBeenCalledWith(
            `${process.env.EXPO_PUBLIC_API_URL}/auth/register`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username: 'testuser', password: 'password123' }),
            }
        )
    })
    
    it('throws an error when registration fails', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 400,
            json: async () => ({ message: 'Failed to register user' }),
        } as Response)

        await expect(registerUser('testuser', 'password123')).rejects.toThrow('Failed to register user')
    })

    it('throws an error when the server is unreachable', async () => {
        mockFetch.mockRejectedValueOnce(new Error('Network error'))

        await expect(registerUser('testuser', 'password123')).rejects.toThrow('Network error')
    })

    it('throws an error when a user with the same username already exists', async () => {
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 409,
            json: async () => ({ message: 'Username already exists' }),
        } as Response)

        await expect(registerUser('existinguser', 'password123')).rejects.toThrow('Username already exists')
    })
})



