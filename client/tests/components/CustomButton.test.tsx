import { render, screen, fireEvent } from '@testing-library/react-native'
import CustomButton from '../../src/components/CustomButton'

describe('CustomButton', () => {
    test('renders with the correct title', async () => {
        const title = 'Click Me'
        await render(<CustomButton title={title} onPress={jest.fn()} />)

        expect(screen.getByText(title)).toBeTruthy()
    })

    test('calls onPress when pressed', async () => {
        const mockPress = jest.fn()

        await render(<CustomButton title="Click Me" onPress={mockPress} />)

        await fireEvent.press(screen.getByText('Click Me'))

        expect(mockPress).toHaveBeenCalledTimes(1)
    })

    test('does not call onPress when disabled', async () => {
        const mockPress = jest.fn()

        await render(<CustomButton title="Click Me" onPress={mockPress} disabled />)

        await fireEvent.press(screen.getByText('Click Me'))
        
        expect(mockPress).not.toHaveBeenCalled()
    })

    test('hides text when loading', async () => {
        await render(<CustomButton title="Click Me" onPress={jest.fn()} loading />)

        expect(screen.queryByText('Click Me')).toBeNull()
    })
})