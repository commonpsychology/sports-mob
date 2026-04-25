// components/ProgramsSection.js
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { DARK_BLUE, RED, GREEN, GOLD, ORANGE, MUTED } from "../token";

const PROGRAMS = [
  {
    emoji: "🌟",
    grad: [DARK_BLUE, "#4A90D9"],
    title: "युवा खेल अकादेमी",
    desc: "१२–१८ वर्षका प्रतिभाशाली युवाहरूका लागि व्यावसायिक तालिम।",
    tag: "भर्ना खुला", tagC: GREEN,
  },
  {
    emoji: "💪",
    grad: [RED, ORANGE],
    title: "सामुदायिक खेल केन्द्र",
    desc: "सबै उमेरका नागरिकका लागि नजिकै रहेको खेल सुविधा र फिटनेस।",
    tag: "निःशुल्क", tagC: RED,
  },
  {
    emoji: "🏅",
    grad: [GOLD, ORANGE],
    title: "राष्ट्रिय खेलकुद महोत्सव",
    desc: "वार्षिक राष्ट्रिय खेलकुद महोत्सव — उत्कृष्ट खेलाडीहरूको प्रतिस्पर्धा।",
    tag: "२०८२ मा हुँदैछ", tagC: GOLD,
  },
];

export default function ProgramsSection({ onNavigate }) {
  return (
    <View style={s.section}>
      <View style={s.header}>
        <View style={s.tag}>
          <Text style={s.tagTxt}>📋 हाम्रा कार्यक्रम</Text>
        </View>
        <Text style={s.title}>विशेष <Text style={s.titleRed}>खेलकुद कार्यक्रमहरू</Text></Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.row}>
        {PROGRAMS.map((p, i) => (
          <TouchableOpacity key={i} style={s.card} activeOpacity={0.85}>
            <View style={[s.cardTop, { backgroundColor: p.grad[0] }]}>
              <Text style={s.emoji}>{p.emoji}</Text>
            </View>
            <View style={s.cardBody}>
              <Text style={s.cardTitle}>{p.title}</Text>
              <Text style={s.cardDesc}>{p.desc}</Text>
              <View style={[s.pill, { backgroundColor: p.tagC + "18" }]}>
                <Text style={[s.pillTxt, { color: p.tagC }]}>● {p.tag}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  section: { backgroundColor: "#fff", paddingVertical: 24 },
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
  row: { paddingHorizontal: 16, gap: 14, paddingBottom: 4 },
  card: {
    width: 220,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTop: {
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 44 },
  cardBody: { backgroundColor: "#fff", padding: 16 },
  cardTitle: { fontSize: 15, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  cardDesc: { fontSize: 12, color: MUTED, lineHeight: 18, marginBottom: 12 },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  pillTxt: { fontSize: 11, fontWeight: "600" },
});