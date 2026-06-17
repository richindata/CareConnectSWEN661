import { create } from 'zustand';

//
// Types
//
type User = {
  name: string;
  initials: string;
};

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  timestamp: number; // Date.now()
  isRead: boolean;
};

type AppState = {
  // User / Auth
  currentUser: User | null;
  login: (email: string, password: string) => Promise<boolean>;

  // Accessibility
  highContrast: boolean;
  largeTargets: boolean;
  leftHandMode: boolean;

  // Feature toggles
  enabledFeatures: Record<string, boolean>;
  toggleFeature: (id: string) => void;

  // Notifications
  notifications: NotificationItem[];
  unreadCount: number;
  addNotification: (title: string, body: string) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
};

//
// Store
//
export const useAppState = create<AppState>((set, get) => ({
  // ────────────────────────────────────────────────
  // User / Authentication
  // ────────────────────────────────────────────────
  currentUser: null,

  login: async (email: string, password: string) => {
    // Demo logic: any email + password >= 6 chars
    if (password.length >= 6) {
      const name = email.split('@')[0];
      set({
        currentUser: {
          name,
          initials: name[0]?.toUpperCase() ?? 'U',
        },
      });
      return true;
    }
    return false;
  },

  // ────────────────────────────────────────────────
  // Accessibility Toggles
  // ────────────────────────────────────────────────
  highContrast: false,
  largeTargets: false,
  leftHandMode: false,

  // ────────────────────────────────────────────────
  // Feature Toggles
  // ────────────────────────────────────────────────
  enabledFeatures: {},

  toggleFeature: (id: string) =>
    set((state) => ({
      enabledFeatures: {
        ...state.enabledFeatures,
        [id]: !state.enabledFeatures[id],
      },
    })),

  // ────────────────────────────────────────────────
  // Notifications
  // ────────────────────────────────────────────────
  notifications: [],
  unreadCount: 0,

  addNotification: (title: string, body: string) =>
    set((state) => {
      const newNote: NotificationItem = {
        id: Math.random().toString(36).slice(2),
        title,
        body,
        timestamp: Date.now(),
        isRead: false,
      };

      return {
        notifications: [newNote, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      };
    }),

  markRead: (id: string) =>
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      );

      return {
        notifications: updated,
        unreadCount: updated.filter((n) => !n.isRead).length,
      };
    }),

  markAllRead: () =>
    set((state) => {
      const updated = state.notifications.map((n) => ({
        ...n,
        isRead: true,
      }));

      return {
        notifications: updated,
        unreadCount: 0,
      };
    }),
}));
