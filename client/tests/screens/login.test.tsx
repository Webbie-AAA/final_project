
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native'
import Login from '../../src/app/login'
import { Alert, Appearance } from 'react-native'
import { router } from 'expo-router'

const mockLogin = jest.fn()

jest.mock('../../src/contexts/UserContext', () => ({
    UserContext: require('react').createContext({
        login: (...args: any[]) => mockLogin(...args),
    }),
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

describe('Login Screen', () => {
    it('renders correctly', async () => {
        await render(<Login />)

        expect(screen.getByText('Login')).toBeTruthy()
        expect(screen.getByText('Welcome back to Time Tide')).toBeTruthy()
        expect(screen.getByPlaceholderText('Username')).toBeTruthy()
        expect(screen.getByPlaceholderText('Password')).toBeTruthy()
        expect(screen.getByText('Log In')).toBeTruthy()
        expect(screen.getByText("Don't have an account?")).toBeTruthy()
        expect(screen.getByText('Register')).toBeTruthy()
    })

    it('allows users to enter a username', async () => {
        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        await fireEvent.changeText(usernameInput, 'testuser')

        expect(screen.getByDisplayValue('testuser')).toBeTruthy()
    })

    it('allows users to enter a password', async () => {
        await render(<Login />)

        const passwordInput = screen.getByPlaceholderText('Password')
        await fireEvent.changeText(passwordInput, 'password123')

        expect(screen.getByDisplayValue('password123')).toBeTruthy()
    })

    it('hides password characters by default', async () => {
        await render(<Login />)

        const passwordInput = screen.getByPlaceholderText('Password')

        expect(passwordInput.props.secureTextEntry).toBe(true)
    })

    it('allows users to show their password', async () => {
        await render(<Login />)

        const showPasswordButton = screen.getByLabelText('Show password')
        await fireEvent.press(showPasswordButton)

        const passwordInput = screen.getByPlaceholderText('Password')

        expect(passwordInput.props.secureTextEntry).toBe(false)
        expect(screen.getByLabelText('Hide password')).toBeTruthy()
    })

    it('allows users to hide their password again', async () => {
        await render(<Login />)

        const showPasswordButton = screen.getByLabelText('Show password')
        await fireEvent.press(showPasswordButton)

        const hidePasswordButton = screen.getByLabelText('Hide password')
        await fireEvent.press(hidePasswordButton)

        const passwordInput = screen.getByPlaceholderText('Password')

        expect(passwordInput.props.secureTextEntry).toBe(true)
        expect(screen.getByLabelText('Show password')).toBeTruthy()
    })

    it('displays the correct password length', async () => {
        await render(<Login />)

        expect(screen.getByText('Password length: 0')).toBeTruthy()

        const passwordInput = screen.getByPlaceholderText('Password')
        await fireEvent.changeText(passwordInput, 'password123')

        expect(screen.getByText('Password length: 11')).toBeTruthy()
    })

    it('does not allow login when fields are empty', async () => {
        await render(<Login />)

        const loginButton = screen.getByText('Log In')
        await fireEvent.press(loginButton)

        expect(mockLogin).not.toHaveBeenCalled()
    })

    it('does not allow login when username is empty', async () => {
        await render(<Login />)

        const passwordInput = screen.getByPlaceholderText('Password')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.press(loginButton)

        expect(mockLogin).not.toHaveBeenCalled()
    })

    it('does not allow login when password is empty', async () => {
        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.press(loginButton)

        expect(mockLogin).not.toHaveBeenCalled()
    })

    it('does not allow login when username only contains spaces', async () => {
        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(usernameInput, '   ')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.press(loginButton)

        expect(mockLogin).not.toHaveBeenCalled()
    })

    it('logs in user successfully with valid credentials', async () => {
        mockLogin.mockResolvedValueOnce(undefined)

        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.press(loginButton)

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith('testuser', 'password123')
            expect(router.replace).toHaveBeenCalledWith('./Tabs/Home')
        })
    })

    it('shows an error when login fails', async () => {
        mockLogin.mockRejectedValueOnce(new Error('Failed to login user'))

        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.press(loginButton)

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Error', 'Failed to login user')
            expect(mockLogin).toHaveBeenCalledWith('testuser', 'password123')
            expect(router.replace).not.toHaveBeenCalled()
        })
    })

    it('shows a default error when login fails without an Error object', async () => {
        mockLogin.mockRejectedValueOnce('Unknown error')

        await render(<Login />)

        const usernameInput = screen.getByPlaceholderText('Username')
        const passwordInput = screen.getByPlaceholderText('Password')
        const loginButton = screen.getByText('Log In')

        await fireEvent.changeText(usernameInput, 'testuser')
        await fireEvent.changeText(passwordInput, 'password123')
        await fireEvent.press(loginButton)

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith('Error', 'Failed to login user')
            expect(router.replace).not.toHaveBeenCalled()
        })
    })

    it('navigates to register screen', async () => {
        await render(<Login />)

        const registerButton = screen.getByText('Register')
        await fireEvent.press(registerButton)

        expect(router.push).toHaveBeenCalledWith('/register')
    })

    it('allows users to switch to dark mode', async () => {
        const setColorScheme = jest.spyOn(Appearance, 'setColorScheme')
            .mockImplementation(() => {})

        await render(<Login />)

        const themeSwitch = screen.getByRole('switch')
        await fireEvent(themeSwitch, 'valueChange', true)

        expect(setColorScheme).toHaveBeenCalledWith('dark')
        expect(screen.getByRole('switch').props.value).toBe(true)
    })

    it('allows users to switch to light mode', async () => {
        const setColorScheme = jest.spyOn(Appearance, 'setColorScheme')
            .mockImplementation(() => {})

        await render(<Login />)

        const themeSwitch = screen.getByRole('switch')
        await fireEvent(themeSwitch, 'valueChange', false)

        expect(setColorScheme).toHaveBeenCalledWith('light')
        expect(screen.getByRole('switch').props.value).toBe(false)
    })
})
