import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppState } from '../state/appState';
import { AppTheme } from '../theme/appTheme';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { currentUser } = useAppState();

  if (!currentUser) {
    return (
      <View style={styles.centered}>
        <Text style={styles.missing}>Not logged in.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Your Profile</Text>

      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{currentUser.initials}</Text>
      </View>

      {/* Name */}
      <Text style={styles.name}>{currentUser.name}</Text>

      {/* Email (placeholder since login is demo) */}
      <Text style={styles.email}>{currentUser.name}@example.com</Text>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('EditProfile' as never)}
      >
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Notifications' as never)}
      >
        <Text style={styles.buttonText}>Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={() => navigation.navigate('Login' as never)}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.background,
    padding: 24,
    alignItems: 'center',
  },

  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  missing: {
    fontSize: 16,
    color: AppTheme.textSecondary,
  },

  header: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: AppTheme.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: AppTheme.primary,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },

  email: {
    fontSize: 15,
    color: AppTheme.textSecondary,
    marginBottom: 32,
  },

  button: {
    width: '100%',
    paddingVertical: 14,
    backgroundColor: AppTheme.primary,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },

  logoutButton: {
    backgroundColor: '#C62828',
  },

  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
