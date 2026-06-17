import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';

type Props = {
  label: string;
  semanticLabel?: string;
  isLoading?: boolean;
  fullWidth?: boolean;
  variant?: 'solid' | 'outlined';
  icon?: string;
  onPress: () => void;
};

export default function AccessibleButton({
  label,
  semanticLabel,
  isLoading,
  fullWidth,
  variant = 'solid',
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      accessibilityLabel={semanticLabel ?? label}
      style={[
        styles.button,
        fullWidth && { width: '100%' },
        variant === 'outlined' && styles.outlined,
      ]}
      onPress={onPress}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <Text
          style={[
            styles.text,
            variant === 'outlined' && styles.outlinedText,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  outlined: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  text: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  outlinedText: {
    color: '#007AFF',
  },
});
