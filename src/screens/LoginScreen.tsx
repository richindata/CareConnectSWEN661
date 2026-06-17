import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppState } from '../state/appState';
import { AppTheme } from '../theme/appTheme';

// ⭐ Navigation Types (required for Web)
type RootStackParamList = {
  OnboardingWelcome: undefined;
  OnboardingAccessibility: undefined;
  OnboardingFinish: undefined;
  Login: undefined;
  MainTabs: undefined;
  Settings: undefined;
  Notifications: undefined;
  EditProfile: undefined;
};

type LoginNav = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function LoginScreen() {
  const navigation = useNavigation<LoginNav>(); // ⭐ Typed navigation hook
  const { login } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [obscure, setObscure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onSubmit = async () => {
    setErrorMsg(null);

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    const ok = await login(email.trim(), password);

    if (!ok) {
      setLoading(false);
      setErrorMsg('Incorrect email or password. Please try again.');
      return;
    }

    // ⭐ Correct navigation for tab-based app
    navigation.replace('MainTabs');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 24 }}
    >
      {/* Brand Header */}
      <View style={styles.brandRow}>
        <View style={styles.brandIcon}>
          <Text style={styles.brandIconText}>♿</Text>
        </View>
        <Text style={styles.brandTitle}>CareConnect</Text>
      </View>

      <Text style={styles.welcome}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      {/* Email Field */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Email address</Text>
        <TextInput
          accessibilityLabel="Email address text field"
          style={styles.input}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password Field */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordRow}>
          <TextInput
            accessibilityLabel="Password text field"
            style={[styles.input, { flex: 1 }]}
            placeholder="At least 6 characters"
            secureTextEntry={obscure}
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={onSubmit}
          />

          <TouchableOpacity
            accessibilityLabel={obscure ? 'Show password' : 'Hide password'}
            onPress={() => setObscure(!obscure)}
            style={styles.eyeButton}
          >
            <Text style={{ fontSize: 16 }}>
              {obscure ? '👁️' : '🙈'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Error Message */}
      {errorMsg && (
        <View
          accessibilityLiveRegion="polite"
          style={styles.errorBox}
        >
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      )}

      {/* Sign In Button */}
      <TouchableOpacity
        accessibilityLabel="Sign in to CareConnect"
        style={styles.signInButton}
        onPress={onSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.signInText}>Sign In</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.demoNote}>
        Demo: any email + password ≥ 6 characters
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.background,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  brandIcon: {
    width: 52,
    height: 52,
    backgroundColor: AppTheme.primary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandIconText: {
    color: '#FFF',
    fontSize: 28,
  },
  brandTitle: {
    marginLeft: 12,
    fontSize: 28,
    fontWeight: '700',
    color: AppTheme.primary,
  },

  welcome: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: AppTheme.textSecondary,
    marginBottom: 32,
  },

  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: AppTheme.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },

  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  errorBox: {
    backgroundColor: '#FFEBEE',
    borderColor: '#D32F2F',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
  },

  signInButton: {
    backgroundColor: AppTheme.primary,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  signInText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },

  demoNote: {
    marginTop: 20,
    textAlign: 'center',
    color: AppTheme.textSecondary,
    fontSize: 13,
  },
});
