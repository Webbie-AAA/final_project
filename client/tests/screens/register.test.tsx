import { render, fireEvent, waitFor, screen } from '@testing-library/react-native'
import Register from '../../src/app/register'
import { Alert } from 'react-native'
import { registerUser } from '../../src/services/authService'

jest.mock('../../src/services/authService', () => ({
    registerUser: jest.fn(),
}))
    
jest.mock('expo-router', () => ({
    router: {
        replace: jest.fn(),
        push: jest.fn(),
    },
}))

beforeEach(() => {
    jest.clearAllMocks()
    jest.spyOn(Alert, 'alert').mockImplementation(() => {})
})

afterEach(() => {
    jest.restoreAllMocks()
})

describe('Register Screen', () => {
    it('renders correctly', async () => {
        await render(<Register />)

        expect(screen.getByText('Create an account')).toBeTruthy()
        expect(screen.getByText('Start managing your time with Time Tide!')).toBeTruthy()
        expect(screen.getByPlaceholderText('Username')).toBeTruthy()
        expect(screen.getByPlaceholderText('Password')).toBeTruthy()
        expect(screen.getByPlaceholderText('Confirm Password')).toBeTruthy()
        expect(screen.getByText('Sign Up')).toBeTruthy()
    })

    it('allows users to enter a username', async () => {
        await render(<Register />)

        const usernameInput = screen.getByPlaceholderText('Username')
        await fireEvent.changeText(usernameInput, 'testuser')

        expect(screen.getByDisplayValue('testuser')).toBeTruthy()
    })

    it('allows users to enter a password', async () => {
        await render(<Register />)

        const passwordInput = screen.getByPlaceholderText('Password')
        await fireEvent.changeText(passwordInput, 'password123')

        expect(screen.getByDisplayValue('password123')).toBeTruthy()
    })

    it('allows users to enter a confirm password', async () => {
        await render(<Register />)

        const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password')
        await fireEvent.changeText(confirmPasswordInput, 'password123')

        expect(screen.getByDisplayValue('password123')).toBeTruthy()
    })

    it('hides password characters', async () => {
        await render(<Register />)

        const passwordInput = screen.getByPlaceholderText('Password')
        const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password')

        expect(passwordInput.props.secureTextEntry).toBe(true)
        expect(confirmPasswordInput.props.secureTextEntry).toBe(true)
    })

    it('shows an error when fields are empty and user tries to register', async () => {
        await render(<Register />)

        const signUpButton = screen.getByText('Sign Up')
        await fireEvent.press(signUpButton)

        expect(Alert.alert).toHaveBeenCalledWith('Error', 'Please fill in all fields')

        expect(registerUser).not.toHaveBeenCalled()
    })

    it('shows an error when passwords do not match', async () => {
        await render(<Register />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password')
        const signUpButton = screen.getByText('Sign Up')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.changeText(confirmPasswordInput, 'password456')
        await fireEvent.press(signUpButton)

        expect(Alert.alert).toHaveBeenCalledWith('Error', 'Passwords do not match')

        expect(registerUser).not.toHaveBeenCalled()
    })

    it('registers user successfully with valid credentials', async () => {
        (registerUser as jest.Mock).mockResolvedValueOnce({ message: 'User registered successfully' })
        await render(<Register />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password')
        const signUpButton = screen.getByText('Sign Up')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.changeText(confirmPasswordInput, 'password123')

        await fireEvent.press(signUpButton)

        await waitFor(() => {
            expect(registerUser).toHaveBeenCalledWith('testuser', 'password123')
            expect(Alert.alert).toHaveBeenCalledWith('Success', 'User registered successfully')
        })
    })

    it('shows an error when registration fails', async () => {
        jest.mocked(registerUser).mockRejectedValueOnce(new Error('Failed to register user'))
        await render(<Register />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password')
        const signUpButton = screen.getByText('Sign Up')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.changeText(confirmPasswordInput, 'password123')
        await fireEvent.press(signUpButton)
        
        expect(Alert.alert).toHaveBeenCalledWith('Error', 'Failed to register user')

        expect(registerUser).toHaveBeenCalledWith('testuser', 'password123')
    })
})