import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Onboarding
import OnboardingWelcome from '../screens/onboarding/OnboardingWelcome';
import OnboardingAccessibility from '../screens/onboarding/OnboardingAccessibility';
import OnboardingFinish from '../screens/onboarding/OnboardingFinish';

// Auth
import LoginScreen from '../screens/LoginScreen';

// Tabs
import MainTabs from './MainTabs';

// Profile
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';

// Other Screens
import SettingsScreen from '../screens/SettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* ─────────────────────────────── */}
        {/* Onboarding Flow                */}
        {/* ─────────────────────────────── */}
        <Stack.Screen name="OnboardingWelcome" component={OnboardingWelcome} />
        <Stack.Screen name="OnboardingAccessibility" component={OnboardingAccessibility} />
        <Stack.Screen name="OnboardingFinish" component={OnboardingFinish} />

        {/* ─────────────────────────────── */}
        {/* Authentication                  */}
        {/* ─────────────────────────────── */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* ─────────────────────────────── */}
        {/* Main App (Tabs)                */}
        {/* ─────────────────────────────── */}
        <Stack.Screen name="MainTabs" component={MainTabs} />

        {/* ─────────────────────────────── */}
        {/* Profile Screens                */}
        {/* ─────────────────────────────── */}
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />

        {/* ─────────────────────────────── */}
        {/* Additional Screens             */}
        {/* ─────────────────────────────── */}
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
