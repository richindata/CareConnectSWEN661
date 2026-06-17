import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { useAppState } from '../state/appState';
import AccessibleButton from '../components/AccessibleButton';
import { AppTheme } from '../theme/appTheme';

type FormValues = {
  name: string;
  email: string;
};

export default function EditProfileScreen() {
  const navigation = useNavigation();
  const { currentUser, updateProfile } = useAppState();

  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: currentUser?.name ?? '',
      email: currentUser?.email ?? '',
    },
  });

  const onSave = async (data: FormValues) => {
    setSaving(true);

    // simulate save delay
    await new Promise((res) => setTimeout(res, 500));

    updateProfile(data.name.trim(), data.email.trim());
    setSaving(false);

    Alert.alert('Success', 'Profile updated successfully.');

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Profile</Text>

      <Text style={styles.description}>
        Update your details below.
      </Text>

      {/* ── Name Field ───────────────────────────── */}
      <Text style={styles.label}>Full Name</Text>
      <Controller
        control={control}
        name="name"
        rules={{
          required: 'Name cannot be empty.',
          minLength: {
            value: 2,
            message: 'Name must be at least 2 characters.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            accessibilityLabel="Full name text field"
            style={styles.input}
            value={value}
            onChangeText={onChange}
            autoCapitalize="words"
          />
        )}
      />
      {errors.name && (
        <Text style={styles.error}>{errors.name.message}</Text>
      )}

      {/* ── Email Field ───────────────────────────── */}
      <Text style={styles.label}>Email Address</Text>
      <Controller
        control={control}
        name="email"
        rules={{
          required: 'Email cannot be empty.',
          validate: (v) =>
            v.includes('@') && v.includes('.')
              ? true
              : 'Please enter a valid email address.',
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            accessibilityLabel="Email address text field"
            style={styles.input}
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        )}
      />
      {errors.email && (
        <Text style={styles.error}>{errors.email.message}</Text>
      )}

      {/* ── Buttons ───────────────────────────── */}
      <AccessibleButton
        label="Save Changes"
        semanticLabel="Save profile changes"
        isLoading={saving}
        fullWidth
        icon="save"
        onPress={handleSubmit(onSave)}
      />

      <AccessibleButton
        label="Cancel"
        variant="outlined"
        fullWidth
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFF',
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: AppTheme.textSecondary,
    marginBottom: 28,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 6,
  },
  error: {
    color: 'red',
    marginBottom: 12,
  },
});
