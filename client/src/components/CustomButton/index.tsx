import { Pressable, Text, ActivityIndicator } from "react-native"
import { globalStyles } from "../../styles/globalStyles"

type CustomButtonProps = {
    title: string
    onPress: () => void
    loading?: boolean
    disabled?: boolean
}

export default function CustomButton({ 
    title, 
    onPress,
    loading = false,
    disabled = false,
}: CustomButtonProps) {
    return (
        <Pressable
            style={globalStyles.button}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text style={globalStyles.buttonText}>{title}</Text>
            )}
        </Pressable>
    )
}   
