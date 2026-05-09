// store/useNotificationStore.js
// Supabase-backed notification store — replaces the old REST API version
import { create } from "zustand";
import { supabase } from "../lib/supabase";

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount:   0,
  loading:       false,
  error:         null,
  lastFetched:   null,
 
  // Local dismissed ids (since there is no `read` column in the DB)
  // We track read/dismissed in memory only.
  _readIds:      new Set(),
  _dismissedIds: new Set(),
  _realtimeChannel: null,

  // ── Fetch all notifications for the current user ───────────────────────
  fetch: async (user) => {
    if (!user) {
      set({ notifications: [], unreadCount: 0, loading: false });
      return;
    }

    set({ loading: true, error: null });

    const { data, error } = await supabase
      .from("notifications")
      .select("id, type, title, body, emoji, color, action_page, action_data, created_at")
      .or(
        [
          "target_all.eq.true",
          `target_user_ids.cs.{${user.id}}`,
          `target_user_types.cs.{${user.userType}}`,
        ].join(",")
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("useNotificationStore fetch error:", error.message);
      set({ loading: false, error: error.message });
      return;
    }

    const dismissed = get()._dismissedIds;
    const readIds   = get()._readIds;
    const visible   = (data ?? []).filter((n) => !dismissed.has(n.id));
    const unread    = visible.filter((n) => !readIds.has(n.id)).length;

    set({
      notifications: visible,
      unreadCount:   unread,
      loading:       false,
      lastFetched:   Date.now(),
    });
  },

  // ── Subscribe to realtime inserts ──────────────────────────────────────
  startRealtime: (user) => {
    get().stopRealtime();
    if (!user) return;

    const channel = supabase
      .channel("notification-store-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        (payload) => {
          const n = payload.new;
          const targetsAll      = n.target_all === true;
          const targetsUserId   = Array.isArray(n.target_user_ids)   && n.target_user_ids.includes(user.id);
          const targetsUserType = Array.isArray(n.target_user_types) && n.target_user_types.includes(user.userType);

          if (targetsAll || targetsUserId || targetsUserType) {
            set((s) => ({
              notifications: [n, ...s.notifications],
              unreadCount:   s.unreadCount + 1,
            }));
          }
        }
      )
      .subscribe();

    set({ _realtimeChannel: channel });
  },

  stopRealtime: () => {
    const ch = get()._realtimeChannel;
    if (ch) {
      supabase.removeChannel(ch);
      set({ _realtimeChannel: null });
    }
  },

  // ── Mark one as read ───────────────────────────────────────────────────
  markRead: (notifId) => {
    const s       = get();
    const wasUnread = s.notifications.find((n) => n.id === notifId && !s._readIds.has(n.id));
    const readIds = new Set(s._readIds);
    readIds.add(notifId);

    set({
      _readIds:    readIds,
      unreadCount: Math.max(0, s.unreadCount - (wasUnread ? 1 : 0)),
    });
  },

  // ── Mark all as read ───────────────────────────────────────────────────
  markAllRead: () => {
    const s       = get();
    const readIds = new Set(s._readIds);
    s.notifications.forEach((n) => readIds.add(n.id));
    set({ _readIds: readIds, unreadCount: 0 });
  },

  // ── Dismiss (hide) one notification ───────────────────────────────────
  dismiss: (notifId) => {
    const s           = get();
    const wasUnread   = s.notifications.find((n) => n.id === notifId && !s._readIds.has(n.id));
    const dismissed   = new Set(s._dismissedIds);
    dismissed.add(notifId);

    set({
      _dismissedIds: dismissed,
      notifications: s.notifications.filter((n) => n.id !== notifId),
      unreadCount:   Math.max(0, s.unreadCount - (wasUnread ? 1 : 0)),
    });
  },

  // ── Clear all local state (call on logout) ────────────────────────────
  clear: () => {
    get().stopRealtime();
    set({
      notifications: [],
      unreadCount:   0,
      loading:       false,
      error:         null,
      lastFetched:   null,
      _readIds:      new Set(),
      _dismissedIds: new Set(),
    });
  },
}));