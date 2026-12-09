
import { StyleSheet } from 'react-native'
import { Button, useTheme } from 'react-native-paper'

type TimerButtonProps = {
  title: string;
  variant?: 'filled' | 'tonal' | 'outlined';
  icon?: string;
  onPress?: () => void;
  disabled?: boolean;
}

const TimerButton = ({
  title,
  variant = 'filled',
  icon,
  onPress,
  disabled = false,
}: TimerButtonProps) => {

  const theme = useTheme()

  const variants = {
    filled: {
      mode: 'contained' as const,
      background: theme.colors.primary,
      color: theme.colors.onPrimary,
    },
    tonal: {
      mode: 'contained-tonal' as const,
      background: theme.colors.primaryContainer,
      color: theme.colors.onPrimaryContainer,
    },
    outlined: {
      mode: 'outlined' as const,
      background: 'transparent',
      color: theme.colors.primary,
    },
  }

  const selected = variants[variant]

  return (
    <Button
      mode={selected.mode}
      icon={icon}
      onPress={onPress}
      disabled={disabled}
      buttonColor={selected.background}
      textColor={selected.color}
      style={styles.button}
      contentStyle={styles.content}
      labelStyle={styles.label}
    >
      {title}
    </Button>
  )
}

export default TimerButton

const styles = StyleSheet.create({
  button: {
    flex: 1,
    borderRadius: 16,
  },
  content: {
    minHeight: 56,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
})
