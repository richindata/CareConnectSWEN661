import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FeatureData } from '../data/featureData';
import { useAppState } from '../state/appState';
import { AppTheme } from '../theme/appTheme';

export default function FeatureListScreen() {
  const navigation = useNavigation();
  const { enabledFeatures } = useAppState();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Accessibility Features</Text>

      <FlatList
        data={FeatureData.all}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => {
          const enabled = !!enabledFeatures[item.id];

          return (
            <TouchableOpacity
              style={styles.row}
              accessibilityLabel={`${item.title}, ${enabled ? 'enabled' : 'disabled'}`}
              onPress={() =>
                navigation.navigate('FeatureDetail', { featureId: item.id })
              }
            >
              <Text style={styles.icon}>{item.icon}</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.category}>{item.category}</Text>
              </View>

              <Text
                style={[
                  styles.status,
                  { color: enabled ? AppTheme.success : AppTheme.textSecondary },
                ]}
              >
                {enabled ? 'Enabled' : 'Disabled'}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.background,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    padding: 16,
    paddingBottom: 8,
  },
  separator: {
    height: 1,
    backgroundColor: AppTheme.border,
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  icon: {
    fontSize: 28,
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  category: {
    fontSize: 13,
    color: AppTheme.textSecondary,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
  },
});
