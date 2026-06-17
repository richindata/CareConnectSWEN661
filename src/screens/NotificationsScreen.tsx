import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppState } from '../state/appState';
import { AppTheme } from '../theme/appTheme';

export default function NotificationsScreen() {
  const { notifications, unreadCount, markRead, markAllRead } = useAppState();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>

        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAll}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Empty State */}
      {notifications.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No notifications yet.</Text>
        </View>
      )}

      {/* List */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.item,
              !item.isRead && styles.unreadItem,
            ]}
            onPress={() => markRead(item.id)}
          >
            <View style={styles.dotContainer}>
              {!item.isRead && <View style={styles.dot} />}
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[styles.itemTitle, !item.isRead && styles.bold]}>
                {item.title}
              </Text>
              <Text style={styles.itemBody}>{item.body}</Text>
              <Text style={styles.time}>
                {timeAgo(item.timestamp)}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);

  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  return `${day}d ago`;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.background,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  markAll: {
    color: AppTheme.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: AppTheme.textSecondary,
    fontSize: 16,
  },
  item: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    backgroundColor: AppTheme.surface,
    marginBottom: 12,
  },
  unreadItem: {
    backgroundColor: AppTheme.primaryContainer,
  },
  dotContainer: {
    width: 20,
    alignItems: 'center',
    marginRight: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppTheme.primary,
  },
  itemTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  bold: {
    fontWeight: '700',
  },
  itemBody: {
    color: AppTheme.textSecondary,
    marginBottom: 6,
  },
  time: {
    color: AppTheme.textSecondary,
    fontSize: 12,
  },
});
