// components/TopHeader.js
import {
  View, Text, TouchableOpacity, Image, StyleSheet, Modal, Pressable, ScrollView,
} from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DARK_BLUE, RED } from "../token";

const GREEN = "#16A34A";

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    emoji: "🏏",
    title: "म्याच सुरु भयो!",
    body: "नेपाल vs भारत ODI अहिले सुरु भएको छ।",
    time: "२ मिनेट पहिले",
    read: false,
    color: "#1E3A5F",
  },
  {
    id: 2,
    emoji: "⚽",
    title: "फाइनलको टिकट उपलब्ध",
    body: "मार्टिनो कप फाइनलको टिकट बुकिङ खुलेको छ।",
    time: "१ घण्टा पहिले",
    read: false,
    color: "#15803D",
  },
  {
    id: 3,
    emoji: "🏆",
    title: "नतिजा घोषणा",
    body: "SAG छनौटको नतिजा प्रकाशित भएको छ।",
    time: "३ घण्टा पहिले",
    read: true,
    color: "#7C3AED",
  },
  {
    id: 4,
    emoji: "📰",
    title: "ब्रेकिङ न्यूज",
    body: "रोहित पौडेलले T20 मा शतक बनाए।",
    time: "१ दिन पहिले",
    read: true,
    color: "#B45309",
  },
];

export default function TopHeader({ onNavigate, showBack, title }) {
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [showNotif, setShowNotif] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const markOneRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  const deleteNotif = (id) =>
    setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <>
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        {showBack ? (
          <TouchableOpacity style={s.backBtn} onPress={() => onNavigate("home")}>
            <Text style={s.backIcon}>←</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={s.logoRow} onPress={() => onNavigate("home")}>
            <Image
              source={require("../../assets/images/mainpagelogoentrance.png")}
              style={s.logo}
              resizeMode="contain"
            />
            <View>
              <Text style={s.logoText}>खेलौँ नेपाल</Text>
              <Text style={s.logoSub}>Khelaun NEPAL</Text>
            </View>
          </TouchableOpacity>
        )}

        {title ? <Text style={s.title}>{title}</Text> : null}

        <View style={s.actions}>
          {/* Notification Bell */}
          <TouchableOpacity
            style={s.notifBtn}
            onPress={() => setShowNotif(true)}
          >
            <Text style={{ fontSize: 20 }}>🔔</Text>
            {unreadCount > 0 && (
              <View style={s.badge}>
                <Text style={s.badgeTxt}>
                  {unreadCount > 9 ? "9+" : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={s.registerBtn}
            onPress={() => onNavigate("register")}
          >
            <Text style={s.registerTxt}>दर्ता</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={s.loginBtn}
            onPress={() => onNavigate("login")}
          >
            <Text style={s.loginTxt}>लगइन</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notification Modal */}
      <Modal
        visible={showNotif}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNotif(false)}
      >
        <Pressable style={s.overlay} onPress={() => setShowNotif(false)}>
          <Pressable style={s.drawer} onPress={() => {}}>
            {/* Drawer Header */}
            <View style={s.drawerHeader}>
              <View>
                <Text style={s.drawerTitle}>सूचनाहरू</Text>
                <Text style={s.drawerSub}>Notifications</Text>
              </View>
              <View style={s.drawerActions}>
                {unreadCount > 0 && (
                  <TouchableOpacity style={s.markAllBtn} onPress={markAllRead}>
                    <Text style={s.markAllTxt}>सबै पढ्नुस्</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={s.closeBtn}
                  onPress={() => setShowNotif(false)}
                >
                  <Text style={s.closeTxt}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Notification List */}
            <ScrollView
              style={s.notifList}
              showsVerticalScrollIndicator={false}
            >
              {notifications.length === 0 ? (
                <View style={s.emptyNotif}>
                  <Text style={s.emptyEmoji}>🔕</Text>
                  <Text style={s.emptyTxt}>कुनै सूचना छैन</Text>
                </View>
              ) : (
                notifications.map((notif) => (
                  <TouchableOpacity
                    key={notif.id}
                    style={[s.notifItem, !notif.read && s.notifUnread]}
                    onPress={() => markOneRead(notif.id)}
                    activeOpacity={0.75}
                  >
                    <View
                      style={[
                        s.notifIconBg,
                        { backgroundColor: notif.color + "18" },
                      ]}
                    >
                      <Text style={s.notifEmoji}>{notif.emoji}</Text>
                    </View>
                    <View style={s.notifBody}>
                      <View style={s.notifTitleRow}>
                        <Text style={s.notifTitle}>{notif.title}</Text>
                        {!notif.read && <View style={s.unreadDot} />}
                      </View>
                      <Text style={s.notifText} numberOfLines={2}>
                        {notif.body}
                      </Text>
                      <Text style={s.notifTime}>{notif.time}</Text>
                    </View>
                    <TouchableOpacity
                      style={s.deleteBtn}
                      onPress={() => deleteNotif(notif.id)}
                    >
                      <Text style={s.deleteTxt}>✕</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DARK_BLUE,
    paddingHorizontal: 16,
    paddingBottom: 12,
    justifyContent: "space-between",
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: { width: 36, height: 36, borderRadius: 18 },
  logoText: { fontSize: 16, fontWeight: "800", color: "#fff", letterSpacing: 0.3 },
  logoSub: { fontSize: 8, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase" },
  backBtn: { padding: 4 },
  backIcon: { fontSize: 22, color: "#fff" },
  title: { fontSize: 17, fontWeight: "700", color: "#fff", flex: 1, textAlign: "center" },

  actions: { flexDirection: "row", alignItems: "center", gap: 8 },

  notifBtn: { padding: 4, position: "relative" },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: RED,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: DARK_BLUE,
  },
  badgeTxt: { color: "#fff", fontSize: 9, fontWeight: "800" },

  registerBtn: { backgroundColor: GREEN, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  registerTxt: { color: "#fff", fontSize: 13, fontWeight: "700" },
  loginBtn: { backgroundColor: RED, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  loginTxt: { color: "#fff", fontSize: 13, fontWeight: "700" },

  /* Modal */
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  drawer: {
    width: "88%",
    maxHeight: "75%",
    backgroundColor: "#fff",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: "hidden",
    marginTop: 0,
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: -2, height: 4 },
  },
  drawerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: DARK_BLUE,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  drawerTitle: { fontSize: 17, fontWeight: "800", color: "#fff" },
  drawerSub: { fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 1 },
  drawerActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  markAllBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  markAllTxt: { color: "#fff", fontSize: 11, fontWeight: "600" },
  closeBtn: { padding: 4 },
  closeTxt: { color: "rgba(255,255,255,0.7)", fontSize: 16, fontWeight: "700" },

  notifList: { maxHeight: 480 },
  emptyNotif: { alignItems: "center", paddingVertical: 48 },
  emptyEmoji: { fontSize: 40, marginBottom: 10 },
  emptyTxt: { fontSize: 14, color: "#9CA3AF" },

  notifItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#fff",
  },
  notifUnread: { backgroundColor: "#EFF6FF" },
  notifIconBg: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  notifEmoji: { fontSize: 22 },
  notifBody: { flex: 1 },
  notifTitleRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 2 },
  notifTitle: { fontSize: 13, fontWeight: "700", color: DARK_BLUE },
  unreadDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: RED },
  notifText: { fontSize: 12, color: "#4B5563", lineHeight: 17 },
  notifTime: { fontSize: 10, color: "#9CA3AF", marginTop: 4 },
  deleteBtn: { padding: 6 },
  deleteTxt: { color: "#D1D5DB", fontSize: 13, fontWeight: "700" },
});