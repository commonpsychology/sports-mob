// components/ProfilePage.js
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch,
} from "react-native";
import { useState } from "react";
import { DARK_BLUE, RED } from "../token";
import { useAuthStore } from "../store/useAuthStore";

const GREEN = "#16A34A";

const SPORT_PREFERENCES = [
  { id: "cricket",    label: "क्रिकेट",     emoji: "🏏" },
  { id: "football",   label: "फुटबल",       emoji: "⚽" },
  { id: "basketball", label: "बास्केटबल",   emoji: "🏀" },
  { id: "badminton",  label: "ब्याडमिन्टन", emoji: "🏸" },
  { id: "volleyball", label: "भलिबल",       emoji: "🏐" },
  { id: "athletics",  label: "एथ्लेटिक्स",  emoji: "🏃" },
];

export default function ProfilePage({ onNavigate }) {
  const user   = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    await logout();
    onNavigate("home");
  };

  if (!user) {
    return <GuestProfile onNavigate={onNavigate} />;
  }

  return (
    <LoggedInProfile
      user={user}
      onNavigate={onNavigate}
      onLogout={handleLogout}
    />
  );
}

/* ─────────────────────────────────────────
   GUEST VIEW
───────────────────────────────────────── */
function GuestProfile({ onNavigate }) {
  const [favSports, setFavSports] = useState(["cricket", "football"]);

  const toggleSport = (id) =>
    setFavSports((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );

  return (
    <ScrollView style={s.page} showsVerticalScrollIndicator={false}>

      {/* Hero */}
      <View style={s.guestHero}>
        <View style={s.avatarCircle}>
          <Text style={s.avatarEmoji}>👤</Text>
        </View>
        <Text style={s.guestTitle}>नमस्ते!</Text>
        <Text style={s.guestSub}>
          आफ्नो खेलकुद अनुभव व्यक्तिगत बनाउन लगइन गर्नुहोस्।
        </Text>
        <View style={s.authRow}>
          <TouchableOpacity style={s.loginBtn} onPress={() => onNavigate("login")}>
            <Text style={s.loginTxt}>🔑  लगइन गर्नुहोस्</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.registerBtn} onPress={() => onNavigate("register")}>
            <Text style={s.registerTxt}>🚀  दर्ता गर्नुहोस्</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Benefits */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>दर्ता गर्नाले के पाइन्छ?</Text>
        {[
          { emoji: "🔔", title: "ब्रेकिङ अलर्ट",       sub: "मनपर्ने खेलको सूचना तुरुन्त पाउनुहोस्" },
          { emoji: "⭐", title: "पसन्दीदा सेभ गर्नुस्", sub: "समाचार र खेलाडी बुकमार्क गर्नुहोस्" },
          { emoji: "💬", title: "टिप्पणी गर्नुहोस्",    sub: "समुदायमा आफ्नो विचार राख्नुहोस्" },
          { emoji: "🏆", title: "लिडरबोर्ड",            sub: "क्विजमा भाग लिई अंक कमाउनुहोस्" },
        ].map((b, i) => (
          <View key={i} style={s.benefitCard}>
            <View style={s.benefitIconBg}>
              <Text style={s.benefitEmoji}>{b.emoji}</Text>
            </View>
            <View style={s.benefitBody}>
              <Text style={s.benefitTitle}>{b.title}</Text>
              <Text style={s.benefitSub}>{b.sub}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Sport preferences preview */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>मनपर्ने खेल छान्नुहोस्</Text>
        <Text style={s.sectionHint}>दर्ता पछि यी अनुसार सामग्री देखाइनेछ</Text>
        <View style={s.sportGrid}>
          {SPORT_PREFERENCES.map((sp) => {
            const active = favSports.includes(sp.id);
            return (
              <TouchableOpacity
                key={sp.id}
                style={[s.sportChip, active && s.sportChipActive]}
                onPress={() => toggleSport(sp.id)}
              >
                <Text style={s.sportChipEmoji}>{sp.emoji}</Text>
                <Text style={[s.sportChipTxt, active && s.sportChipTxtActive]}>
                  {sp.label}
                </Text>
                {active && <Text style={s.checkmark}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

/* ─────────────────────────────────────────
   LOGGED-IN VIEW
───────────────────────────────────────── */
function LoggedInProfile({ user, onNavigate, onLogout }) {
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode,     setDarkMode]     = useState(false);
  const [nepaliLang,   setNepaliLang]   = useState(true);

  const fullName = user.fullName || user.name || "User";
  const initials = fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const roleLabel = {
    player: "खेलाडी ⚽",
    fan:    "प्रशंसक 📣",
    staff:  "स्टाफ 🏟️",
    coach:  "प्रशिक्षक 🎽",
  }[user.userType] || user.userType || "सदस्य";

  const MENU_SECTIONS = [
    {
      title: "खाता",
      items: [
        { emoji: "🔒", label: "पासवर्ड परिवर्तन", action: () => onNavigate("reset-password") },
      ],
    },
    {
      title: "मेरो गतिविधि",
      items: [
        { emoji: "⭐", label: "बुकमार्क गरिएका",  action: () => {} },
        { emoji: "💬", label: "मेरा टिप्पणीहरू", action: () => {} },
        { emoji: "🏆", label: "मेरो स्कोर",       action: () => {} },
      ],
    },
    {
      title: "सेटिङ",
      items: [
        { emoji: "🔔", label: "सूचना",        toggle: true, value: notifEnabled, onToggle: setNotifEnabled },
        { emoji: "🌙", label: "डार्क मोड",    toggle: true, value: darkMode,     onToggle: setDarkMode },
        { emoji: "🇳🇵", label: "नेपाली भाषा", toggle: true, value: nepaliLang,   onToggle: setNepaliLang },
      ],
    },
    {
      title: "अन्य",
      items: [
        { emoji: "❓", label: "सहायता",        action: () => {} },
        { emoji: "📄", label: "गोपनीयता नीति", action: () => {} },
        { emoji: "ℹ️", label: "एपबारे",        action: () => {} },
      ],
    },
  ];

  return (
    <ScrollView style={s.page} showsVerticalScrollIndicator={false}>

      {/* Profile hero */}
      <View style={s.profileHero}>
        <View style={s.userAvatarCircle}>
          <Text style={s.userAvatarInitials}>{initials}</Text>
        </View>
        <Text style={s.userName}>{fullName}</Text>
        <Text style={s.userMeta}>📧 {user.email}</Text>
        {user.phone ? (
          <Text style={s.userMeta}>📱 {user.phone}</Text>
        ) : null}
        <View style={s.infoRow}>
          {user.province ? (
            <View style={s.infoPill}>
              <Text style={s.infoPillTxt}>📍 {user.province}</Text>
            </View>
          ) : null}
          {user.sport ? (
            <View style={s.infoPill}>
              <Text style={s.infoPillTxt}>🏅 {user.sport}</Text>
            </View>
          ) : null}
        </View>
        <View style={s.roleBadge}>
          <Text style={s.roleBadgeTxt}>{roleLabel}</Text>
        </View>
        <View style={[s.roleBadge, { backgroundColor: "rgba(22,163,74,0.25)", marginTop: 6 }]}>
          <Text style={[s.roleBadgeTxt, { color: "#86efac" }]}>🔐 OTP प्रमाणित</Text>
        </View>
      </View>

      {/* Stats strip */}
      <View style={s.statsStrip}>
        {[
          { label: "बुकमार्क",   value: "0", emoji: "⭐" },
          { label: "टिप्पणी",   value: "0", emoji: "💬" },
          { label: "क्विज अंक", value: "0", emoji: "🏆" },
        ].map((stat, i) => (
          <TouchableOpacity key={i} style={s.statBox}>
            <Text style={s.statEmoji}>{stat.emoji}</Text>
            <Text style={s.statValue}>{stat.value}</Text>
            <Text style={s.statLabel}>{stat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Account info section */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>खाता विवरण</Text>
        <View style={s.menuCard}>
          {[
            { label: "पूरा नाम",   value: fullName },
            { label: "इमेल",       value: user.email },
            { label: "फोन",        value: user.phone || "—" },
            { label: "प्रदेश",    value: user.province || "—" },
            { label: "मुख्य खेल", value: user.sport || "—" },
            { label: "भूमिका",    value: roleLabel },
          ].map((row, i, arr) => (
            <View
              key={i}
              style={[s.infoDetailRow, i < arr.length - 1 && s.menuBorder]}
            >
              <Text style={s.infoDetailKey}>{row.label}</Text>
              <Text style={s.infoDetailVal}>{row.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Menu sections */}
      {MENU_SECTIONS.map((sec, si) => (
        <View key={si} style={s.section}>
          <Text style={s.sectionTitle}>{sec.title}</Text>
          <View style={s.menuCard}>
            {sec.items.map((item, ii) => (
              <View key={ii}>
                {item.toggle ? (
                  <View style={[s.menuItem, ii < sec.items.length - 1 && s.menuBorder]}>
                    <Text style={s.menuEmoji}>{item.emoji}</Text>
                    <Text style={s.menuLabel}>{item.label}</Text>
                    <Switch
                      value={item.value}
                      onValueChange={item.onToggle}
                      trackColor={{ false: "#D1D5DB", true: DARK_BLUE + "99" }}
                      thumbColor={item.value ? DARK_BLUE : "#9CA3AF"}
                    />
                  </View>
                ) : (
                  <TouchableOpacity
                    style={[s.menuItem, ii < sec.items.length - 1 && s.menuBorder]}
                    onPress={item.action}
                  >
                    <Text style={s.menuEmoji}>{item.emoji}</Text>
                    <Text style={s.menuLabel}>{item.label}</Text>
                    <Text style={s.menuArrow}>›</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* Logout */}
      <View style={s.logoutSection}>
        <TouchableOpacity style={s.logoutBtn} onPress={onLogout}>
          <Text style={s.logoutTxt}>🚪  लगआउट गर्नुहोस्</Text>
        </TouchableOpacity>
        <Text style={s.versionTxt}>Khelaun Nepal v1.0.0</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F6FB" },

  /* Guest hero */
  guestHero: {
    alignItems: "center",
    backgroundColor: DARK_BLUE,
    paddingTop: 40,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  avatarCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center", justifyContent: "center", marginBottom: 14,
  },
  avatarEmoji:   { fontSize: 44 },
  guestTitle:    { fontSize: 26, fontWeight: "800", color: "#fff", marginBottom: 6 },
  guestSub: {
    fontSize: 13, color: "rgba(255,255,255,0.65)",
    textAlign: "center", lineHeight: 19, marginBottom: 24,
  },
  authRow:     { flexDirection: "row", gap: 12, width: "100%" },
  loginBtn:    { flex: 1, backgroundColor: RED, paddingVertical: 13, borderRadius: 14, alignItems: "center" },
  loginTxt:    { color: "#fff", fontWeight: "700", fontSize: 14 },
  registerBtn: { flex: 1, backgroundColor: GREEN, paddingVertical: 13, borderRadius: 14, alignItems: "center" },
  registerTxt: { color: "#fff", fontWeight: "700", fontSize: 14 },

  /* Benefits */
  section:      { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: DARK_BLUE, marginBottom: 4 },
  sectionHint:  { fontSize: 11, color: "#9CA3AF", marginBottom: 10 },

  benefitCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fff", borderRadius: 12,
    padding: 14, marginBottom: 8, gap: 14,
    elevation: 1, shadowColor: "#000",
    shadowOpacity: 0.05, shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  benefitIconBg: {
    width: 46, height: 46, borderRadius: 12,
    backgroundColor: "#EFF6FF", alignItems: "center", justifyContent: "center",
  },
  benefitEmoji:  { fontSize: 22 },
  benefitBody:   { flex: 1 },
  benefitTitle:  { fontSize: 14, fontWeight: "700", color: DARK_BLUE },
  benefitSub:    { fontSize: 12, color: "#6B7280", marginTop: 2 },

  /* Sport chips */
  sportGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 4 },
  sportChip: {
    flexDirection: "row", alignItems: "center", gap: 6,
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20,
    backgroundColor: "#fff", borderWidth: 1.5, borderColor: "#E5E7EB",
  },
  sportChipActive:    { backgroundColor: DARK_BLUE, borderColor: DARK_BLUE },
  sportChipEmoji:     { fontSize: 16 },
  sportChipTxt:       { fontSize: 13, fontWeight: "600", color: "#4B5563" },
  sportChipTxtActive: { color: "#fff" },
  checkmark:          { color: "#fff", fontSize: 12, fontWeight: "800" },

  /* Logged-in hero */
  profileHero: {
    alignItems: "center",
    backgroundColor: DARK_BLUE,
    paddingTop: 36,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  userAvatarCircle: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: "#f39c12",
    alignItems: "center", justifyContent: "center",
    marginBottom: 12,
    borderWidth: 3, borderColor: "rgba(255,255,255,0.3)",
  },
  userAvatarInitials: { color: "#fff", fontWeight: "800", fontSize: 30 },
  userName:    { fontSize: 22, fontWeight: "800", color: "#fff", marginBottom: 4 },
  userMeta:    { fontSize: 12, color: "rgba(255,255,255,0.65)", marginBottom: 2 },
  infoRow:     { flexDirection: "row", gap: 8, marginTop: 10, marginBottom: 6, flexWrap: "wrap", justifyContent: "center" },
  infoPill: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5,
  },
  infoPillTxt: { color: "#fff", fontSize: 12 },
  roleBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6,
    marginTop: 8,
  },
  roleBadgeTxt: { color: "#fff", fontSize: 13, fontWeight: "700" },

  /* Stats strip */
  statsStrip: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    overflow: "hidden",
  },
  statBox: {
    flex: 1, alignItems: "center", paddingVertical: 14,
    borderRightWidth: 1, borderRightColor: "#F3F4F6",
  },
  statEmoji:  { fontSize: 20, marginBottom: 3 },
  statValue:  { fontSize: 18, fontWeight: "800", color: DARK_BLUE },
  statLabel:  { fontSize: 10, color: "#9CA3AF", marginTop: 2 },

  /* Account detail rows */
  infoDetailRow: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", paddingHorizontal: 16, paddingVertical: 12,
  },
  infoDetailKey: { fontSize: 13, color: "#6B7280" },
  infoDetailVal: { fontSize: 13, fontWeight: "700", color: DARK_BLUE, maxWidth: "60%", textAlign: "right" },

  /* Menu */
  menuCard: {
    backgroundColor: "#fff", borderRadius: 14, overflow: "hidden",
    elevation: 1, shadowColor: "#000",
    shadowOpacity: 0.05, shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, paddingVertical: 14, gap: 12,
  },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: "#F3F4F6" },
  menuEmoji:  { fontSize: 20, width: 28 },
  menuLabel:  { flex: 1, fontSize: 14, fontWeight: "600", color: DARK_BLUE },
  menuArrow:  { fontSize: 20, color: "#D1D5DB", fontWeight: "300" },

  /* Logout */
  logoutSection: { alignItems: "center", marginTop: 28, paddingHorizontal: 16 },
  logoutBtn: {
    width: "100%", backgroundColor: "#FEE2E2",
    borderRadius: 14, paddingVertical: 14,
    alignItems: "center", marginBottom: 16,
  },
  logoutTxt:  { color: RED, fontSize: 15, fontWeight: "700" },
  versionTxt: { fontSize: 11, color: "#D1D5DB" },
});