import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppState } from '../state/appState';
import { FeatureData } from '../data/featureData';
import { AppTheme } from '../theme/appTheme';

export default function Home() {
  const navigation = useNavigation();
  const appState = useAppState();
  const user = appState.currentUser;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appTitle}>CareConnect</Text>

        <TouchableOpacity
          accessibilityLabel="View profile"
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.initials ?? '?'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Greeting Banner */}
      <GreetingBanner name={user?.name ?? 'there'} />

      {/* Accessibility Profile */}
      <SectionHeader title="Your Accessibility Profile" />
      <ProfileSummaryCard appState={appState} />

      {/* Quick Actions */}
      <SectionHeader title="Quick Actions" />
      <QuickActionsGrid appState={appState} navigation={navigation} />

      {/* Tip of the Day */}
      <SectionHeader title="Tip of the Day" />
      <TipCard />
    </ScrollView>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <Text style={styles.sectionHeader}>{title}</Text>
  );
}

function GreetingBanner({ name }: { name: string }) {
  const hour = new Date().getHours();
  const salutation =
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
    'Good evening';

  return (
    <View style={styles.banner}>
      <Text style={styles.bannerSub}>{salutation},</Text>
      <Text style={styles.bannerName}>{name.split(' ')[0]}</Text>
      <Text style={styles.bannerNote}>Your accessibility settings are active.</Text>
    </View>
  );
}

function ProfileSummaryCard({ appState }: any) {
  const total = FeatureData.all.length;
  const enabled = appState.enabledFeatureCount;

  return (
    <View style={styles.card}>
      <View style={styles.statRow}>
        <StatPill value={enabled} label="Active" color={AppTheme.primary} />
        <StatPill value={total - enabled} label="Available" color={AppTheme.secondary} />
        <StatPill
          value={appState.leftHandMode ? 'Left' : 'Right'}
          label="Hand Mode"
          color="orange"
        />
      </View>
    </View>
  );
}

function StatPill({ value, label, color }: any) {
  return (
    <View style={styles.statPill}>
      <View style={[styles.statCircle, { backgroundColor: color + '22' }]}>
        <Text style={[styles.statValue, { color }]}>{value}</Text>
      </View>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function QuickActionsGrid({ appState, navigation }: any) {
  return (
    <View style={styles.grid}>
      <QuickTile
        label="High Contrast"
        icon="🌓"
        active={appState.highContrast}
        onPress={() => appState.setHighContrast(!appState.highContrast)}
      />
      <QuickTile
        label="Large Targets"
        icon="🖐️"
        active={appState.largeTargets}
        onPress={() => appState.setLargeTargets(!appState.largeTargets)}
      />
      <QuickTile
        label={appState.leftHandMode ? 'Left Mode ON' : 'Right Mode'}
        icon="↔️"
        active={appState.leftHandMode}
        onPress={() => appState.setLeftHandMode(!appState.leftHandMode)}
      />
      <QuickTile
        label="All Settings"
        icon="⚙️"
        active={false}
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
}

function QuickTile({ label, icon, active, onPress }: any) {
  return (
    <TouchableOpacity
      accessibilityLabel={label}
      accessibilityState={{ checked: active }}
      style={[
        styles.tile,
        { backgroundColor: active ? AppTheme.primary : '#FFF' },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.tileIcon, { color: active ? '#FFF' : AppTheme.primary }]}>
        {icon}
      </Text>
      <Text style={[styles.tileLabel, { color: active ? '#FFF' : AppTheme.textPrimary }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function TipCard() {
  return (
    <View style={styles.tipCard}>
      <Text style={styles.tipIcon}>💡</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.tipTitle}>Left-Hand Reachability</Text>
        <Text style={styles.tipText}>
          Place your most-used actions within the lower-left 40% of the screen —
          the natural resting zone for the left thumb.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FFF' },

  appBar: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: AppTheme.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: AppTheme.primary,
    fontWeight: '700',
  },

  banner: {
    margin: 16,
    padding: 20,
    borderRadius: 18,
    backgroundColor: AppTheme.primary,
  },
  bannerSub: { color: '#FFF', fontSize: 16, opacity: 0.8 },
  bannerName: { color: '#FFF', fontSize: 26, fontWeight: '700' },
  bannerNote: { color: '#FFF', fontSize: 14, opacity: 0.8, marginTop: 8 },

  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 16,
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#FFF',
    elevation: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statPill: { alignItems: 'center' },
  statCircle: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 12, color: AppTheme.textSecondary, marginTop: 6 },

  grid: {
    marginHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tile: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  tileIcon: { fontSize: 28, marginBottom: 12 },
  tileLabel: { fontSize: 14, fontWeight: '600' },

  tipCard: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 14,
    backgroundColor: AppTheme.primaryContainer,
    flexDirection: 'row',
  },
  tipIcon: { fontSize: 26, marginRight: 12, color: AppTheme.primary },
  tipTitle: { fontWeight: '700', color: AppTheme.primary },
  tipText: { marginTop: 4, color: AppTheme.textPrimary, lineHeight: 18 },
});
