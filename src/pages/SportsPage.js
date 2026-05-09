// components/SportsPage.js
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { DARK_BLUE, RED } from "../token";

const SPORTS = [
  { id: "cricket",    emoji: "🏏", name: "क्रिकेट",      nameEn: "Cricket",      color: "#1E3A5F", sub: "राष्ट्रिय र अन्तर्राष्ट्रिय" },
  { id: "football",   emoji: "⚽", name: "फुटबल",        nameEn: "Football",     color: "#15803D", sub: "लिग र कप" },
  { id: "basketball", emoji: "🏀", name: "बास्केटबल",    nameEn: "Basketball",   color: "#C2410C", sub: "राष्ट्रिय लिग" },
  { id: "volleyball", emoji: "🏐", name: "भलिबल",        nameEn: "Volleyball",   color: "#7C3AED", sub: "क्लब र विद्यालय" },
  { id: "badminton",  emoji: "🏸", name: "ब्याडमिन्टन",  nameEn: "Badminton",    color: "#0369A1", sub: "एकल र युगल" },
  { id: "athletics",  emoji: "🏃", name: "एथ्लेटिक्स",   nameEn: "Athletics",    color: "#B45309", sub: "दौड र मैदान" },
  { id: "swimming",   emoji: "🏊", name: "पौडी",         nameEn: "Swimming",     color: "#0891B2", sub: "राष्ट्रिय च्याम्पियनसिप" },
  { id: "taekwondo",  emoji: "🥋", name: "ताइक्वान्डो",  nameEn: "Taekwondo",    color: "#BE185D", sub: "बेल्ट र टूर्नामेन्ट" },
  { id: "boxing",     emoji: "🥊", name: "बक्सिङ",       nameEn: "Boxing",       color: "#DC2626", sub: "राष्ट्रिय च्याम्पियनसिप" },
  { id: "chess",      emoji: "♟️", name: "चेस",          nameEn: "Chess",        color: "#374151", sub: "खुला र बन्द" },
];

const FEATURED_MATCH = {
  home:  { name: "नेपाल", flag: "🇳🇵" },
  away:  { name: "भारत",  flag: "🇮🇳" },
  time:  "आज ०३:०० PM",
  sport: "क्रिकेट • ODI",
  live:  true,
};

export default function SportsPage({ onNavigate }) {
  return (
    <ScrollView style={s.page} showsVerticalScrollIndicator={false}>

      {/* Featured Live Match Banner */}
      <View style={s.featuredCard}>
        <View style={s.featuredTop}>
          <View style={s.liveBadge}>
            <View style={s.liveDot} />
            <Text style={s.liveTxt}>LIVE</Text>
          </View>
          <Text style={s.featuredSport}>{FEATURED_MATCH.sport}</Text>
        </View>
        <View style={s.matchRow}>
          <View style={s.teamBox}>
            <Text style={s.teamFlag}>{FEATURED_MATCH.home.flag}</Text>
            <Text style={s.teamName}>{FEATURED_MATCH.home.name}</Text>
          </View>
          <View style={s.vsBox}>
            <Text style={s.vsText}>VS</Text>
            <Text style={s.matchTime}>{FEATURED_MATCH.time}</Text>
          </View>
          <View style={s.teamBox}>
            <Text style={s.teamFlag}>{FEATURED_MATCH.away.flag}</Text>
            <Text style={s.teamName}>{FEATURED_MATCH.away.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={s.watchBtn}>
          <Text style={s.watchTxt}>▶  हेर्नुहोस्</Text>
        </TouchableOpacity>
      </View>

      {/* Section Header */}
      <View style={s.sectionHeader}>
        <Text style={s.sectionTitle}>खेलकुद विधाहरू</Text>
        <Text style={s.sectionSub}>Sports Categories</Text>
      </View>

      {/* Sports Grid */}
      <View style={s.grid}>
        {SPORTS.map((sport) => (
          <TouchableOpacity
            key={sport.id}
            style={[s.card, { borderTopColor: sport.color }]}
            onPress={() => onNavigate("sport-detail", { sport })}
            activeOpacity={0.75}
          >
            <View style={[s.cardIconBg, { backgroundColor: sport.color + "18" }]}>
              <Text style={s.cardEmoji}>{sport.emoji}</Text>
            </View>
            <Text style={[s.cardName, { color: sport.color }]}>{sport.name}</Text>
            <Text style={s.cardNameEn}>{sport.nameEn}</Text>
            <Text style={s.cardSub} numberOfLines={1}>{sport.sub}</Text>
            <View style={[s.cardBtn, { backgroundColor: sport.color }]}>
              <Text style={s.cardBtnTxt}>हेर्नुहोस् →</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Stats Row */}
      <View style={s.statsRow}>
        {[
          { label: "खेल विधा",    value: "२४+",  emoji: "🏅" },
          { label: "खेलाडी",     value: "५०K+", emoji: "👤" },
          { label: "प्रतियोगिता", value: "१२०+", emoji: "🏆" },
        ].map((stat, i) => (
          <View key={i} style={s.statCard}>
            <Text style={s.statEmoji}>{stat.emoji}</Text>
            <Text style={s.statValue}>{stat.value}</Text>
            <Text style={s.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F6FB" },

  /* Featured card */
  featuredCard: {
    margin: 16,
    borderRadius: 16,
    backgroundColor: DARK_BLUE,
    padding: 18,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  featuredTop: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: RED,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    gap: 5,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#fff" },
  liveTxt: { color: "#fff", fontSize: 11, fontWeight: "800", letterSpacing: 1 },
  featuredSport: { color: "rgba(255,255,255,0.65)", fontSize: 13, fontWeight: "600" },
  matchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  teamBox: { alignItems: "center", flex: 1 },
  teamFlag: { fontSize: 40, marginBottom: 4 },
  teamName: { color: "#fff", fontWeight: "800", fontSize: 16 },
  vsBox: { alignItems: "center" },
  vsText: { color: "rgba(255,255,255,0.4)", fontSize: 20, fontWeight: "900" },
  matchTime: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 },
  watchBtn: {
    backgroundColor: RED,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  watchTxt: { color: "#fff", fontWeight: "700", fontSize: 14 },

  /* Section header */
  sectionHeader: { paddingHorizontal: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: DARK_BLUE },
  sectionSub: { fontSize: 12, color: "#7F8C8D", marginTop: 2 },

  /* Grid */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 10,
  },
  card: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    borderTopWidth: 4,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  cardIconBg: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  cardEmoji: { fontSize: 28 },
  cardName: { fontSize: 15, fontWeight: "800" },
  cardNameEn: { fontSize: 10, color: "#9CA3AF", fontWeight: "500", marginBottom: 4 },
  cardSub: { fontSize: 11, color: "#6B7280", marginBottom: 12 },
  cardBtn: {
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: "center",
  },
  cardBtnTxt: { color: "#fff", fontSize: 12, fontWeight: "700" },

  /* Stats */
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  statEmoji: { fontSize: 22, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: "800", color: DARK_BLUE },
  statLabel: { fontSize: 10, color: "#6B7280", marginTop: 2, textAlign: "center" },
});