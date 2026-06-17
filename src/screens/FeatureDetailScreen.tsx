import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useAppState } from '../state/appState';
import { FeatureData } from '../data/featureData';
import { AppTheme } from '../theme/appTheme';

export default function FeatureDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { featureId } = route.params;

  const feature = FeatureData.all.find((f) => f.id === featureId);

  if (!feature) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFound}>Feature not found.</Text>
      </View>
    );
  }

  return <FeatureDetailBody feature={feature} navigation={navigation} />;
}

function FeatureDetailBody({ feature, navigation }: any) {
  const { isFeatureEnabled, toggleFeature } = useAppState();
  const enabled = isFeatureEnabled(feature.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      {/* ── Hero Section ───────────────────────────── */}
      <View style={styles.heroRow}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: enabled
                ? AppTheme.primary + '22'
                : '#CCCCCC22',
            },
          ]}
        >
          <Text style={[styles.icon, { color: enabled ? AppTheme.primary : '#999' }]}>
            {feature.icon}
          </Text>
        </View>

        <View style={{ marginLeft: 16 }}>
          <CategoryBadge label={feature.category} />

          <Text
            accessibilityLabel={enabled ? 'Feature is enabled' : 'Feature is disabled'}
            style={[
              styles.statusText,
              { color: enabled ? 'green' : AppTheme.textSecondary },
            ]}
          >
            {enabled ? '● Enabled' : '○ Disabled'}
          </Text>
        </View>
      </View>

      {/* ── Toggle Button ───────────────────────────── */}
      <TouchableOpacity
        accessibilityLabel={
          enabled ? `Disable ${feature.title}` : `Enable ${feature.title}`
        }
        style={[
          styles.toggleButton,
          { backgroundColor: enabled ? '#C62828' : AppTheme.primary },
        ]}
        onPress={() => toggleFeature(feature.id)}
      >
        <Text style={styles.toggleButtonText}>
          {enabled ? 'Disable Feature' : 'Enable Feature'}
        </Text>
      </TouchableOpacity>

      {/* ── About Section ───────────────────────────── */}
      <Text style={styles.sectionHeader}>About</Text>
      <Text style={styles.description}>{feature.fullDescription}</Text>

      {/* ── Steps Section ───────────────────────────── */}
      <Text style={styles.sectionHeader}>How to use</Text>

      {feature.steps.map((step: string, index: number) => (
        <StepRow key={index} number={index + 1} text={step} />
      ))}
    </ScrollView>
  );
}

function CategoryBadge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

function StepRow({ number, text }: { number: number; text: string }) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepCircle}>
        <Text style={styles.stepNumber}>{number}</Text>
      </View>

      <View style={{ flex: 1, paddingLeft: 12 }}>
        <Text
          accessibilityLabel={`Step ${number}: ${text}`}
          style={styles.stepText}
        >
          {text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFF' },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    color: AppTheme.textSecondary,
    fontSize: 16,
  },

  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 32 },

  statusText: {
    marginTop: 6,
    fontWeight: '600',
    fontSize: 14,
  },

  toggleButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 24,
    alignItems: 'center',
  },
  toggleButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },

  sectionHeader: {
    marginTop: 28,
    marginBottom: 8,
    fontSize: 20,
    fontWeight: '700',
  },
  description: {
    color: AppTheme.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },

  badge: {
    backgroundColor: AppTheme.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  badgeText: {
    color: AppTheme.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  stepRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: AppTheme.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumber: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  stepText: {
    fontSize: 14,
    color: AppTheme.textPrimary,
    lineHeight: 20,
  },
});
