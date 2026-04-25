// components/FeaturesSection.js
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { DARK_BLUE, RED, BLUE, GREEN, GOLD, MUTED, LIGHT } from "../token";

const FEATURES = [
  { icon: "🏟️", title: "खेल पूर्वाधार विकास",  desc: "देशभरका खेल मैदान र स्टेडियमको आधुनिकीकरण।",         color: RED   },
  { icon: "📚", title: "खेलकुद शिक्षा",         desc: "विद्यालय तहमा खेलकुद पाठ्यक्रम र छात्रवृत्ति।",    color: BLUE  },
  { icon: "🌿", title: "स्वास्थ्य र पोषण",      desc: "वैज्ञानिक आहार योजना र मानसिक स्वास्थ्य सेवा।",    color: GREEN },
  { icon: "🏆", title: "प्रतियोगिता व्यवस्थापन", desc: "जिल्ला, प्रदेश र राष्ट्रिय प्रतियोगिताको सञ्चालन।", color: GOLD  },
  { icon: "💻", title: "डिजिटल खेलकुद",         desc: "अनलाइन दर्ता, लाइभ स्कोरिङ र खेलाडी प्रोफाइल।",   color: RED   },
  { icon: "🤝", title: "समुदाय र साझेदारी",      desc: "अन्तर्राष्ट्रिय संस्था र स्थानीय सरकारसँग साझेदारी।", color: BLUE },
];

export default function FeaturesSection() {
  return (
    <View style={s.section}>
      <View style={s.header}>
        <View style={s.tag}>
          <Text style={s.tagTxt}>⚡ हाम्रा सेवाहरू</Text>
        </View>
        <Text style={s.title}><Text style={s.titleRed}>खेलौँ नेपाल</Text> ले के गर्दछ?</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
        {FEATURES.map((f, i) => (
          <View key={i} style={[s.card, { borderTopColor: f.color }]}>
            <View style={[s.iconBox, { backgroundColor: f.color + "18" }]}>
              <Text style={s.icon}>{f.icon}</Text>
            </View>
            <Text style={s.cardTitle}>{f.title}</Text>
            <Text style={s.cardDesc}>{f.desc}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  section: { backgroundColor: LIGHT, paddingVertical: 24 },
  header: { alignItems: "center", marginBottom: 16, paddingHorizontal: 16 },
  tag: {
    backgroundColor: RED,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  tagTxt: { color: "#fff", fontSize: 11, fontWeight: "700" },
  title: { fontSize: 18, fontWeight: "800", color: DARK_BLUE, textAlign: "center" },
  titleRed: { color: RED },
  row: { paddingHorizontal: 16, gap: 12, paddingBottom: 4 },
  card: {
    width: 180,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    borderTopWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  icon: { fontSize: 22 },
  cardTitle: { fontSize: 14, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  cardDesc: { fontSize: 12, color: MUTED, lineHeight: 18 },
});