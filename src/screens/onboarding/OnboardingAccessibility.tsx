import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toggle from '../../components/Toggle';

export default function OnboardingAccessibility() {
  const navigation = useNavigation();

  const [leftHandMode, setLeftHandMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [largeTargets, setLargeTargets] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Accessibility Preferences</Text>
      <Text style={styles.subtitle}>
        Choose options to make CareConnect more comfortable for you.
      </Text>

      <View style={styles.section}>
        <Toggle
          label="Left-hand mode"
          value={leftHandMode}
          onChange={setLeftHandMode}
        />
        <Toggle
          label="High contrast mode"
          value={highContrast}
          onChange={setHighContrast}
        />
        <Toggle
          label="Large touch targets"
          value={largeTargets}
          onChange={setLargeTargets}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('OnboardingFinish', {
            leftHandMode,
            highContrast,
            largeTargets,
          })
        }
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.secondaryButtonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 32,
  },
  section: {
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#EEE',
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 16,
    textAlign: 'center',
  },
});
