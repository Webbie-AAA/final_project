
import { useState } from "react";
import { View, TextInput, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "react-native-paper";
import { useGlobalStyles } from "../../styles/globalStyles";

type Props = {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    autoComplete?: "current-password" | "new-password" | "password";
    accessibilityLabel?: string;
    showEye?: boolean;
};

export default function PasswordInput({
    value,
    onChangeText,
    placeholder = "Password",
    autoComplete = "current-password",
    accessibilityLabel = placeholder,
    showEye = true,
}: Props) {

    const [visible, setVisibility] = useState(false);
    const theme = useTheme().colors;
    const globalStyles = useGlobalStyles();

    return (
        <View style={globalStyles.passwordWrapper}>

            <TextInput
                style={[
                    globalStyles.input,
                    globalStyles.passwordInput,
                ]}
                placeholder={placeholder}
                placeholderTextColor={theme.onSurfaceVariant}
                selectionColor={theme.primary}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={!showEye || !visible}
                autoComplete={autoComplete}
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel={accessibilityLabel}
            />

            {showEye && (
                <Pressable
                    style={globalStyles.eyeButton}
                    onPress={() => setVisibility(prev => !prev)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                        visible
                            ? `Hide ${accessibilityLabel.toLowerCase()}`
                            : `Show ${accessibilityLabel.toLowerCase()}`
                    }
                >
                    <MaterialIcons
                        name={visible ? "visibility-off" : "visibility"}
                        style={globalStyles.eyeIcon}
                    />
                </Pressable>
            )}

        </View>
    );
}
