// components/SportsGrid.js
import { View, Text, TouchableOpacity, StyleSheet,  } from "react-native";
import { DARK_BLUE,RED,  } from "../token";

const SPORTS = [
  { icon: "⚽", name: "फुटबल"      },
  { icon: "🏏", name: "क्रिकेट"    },
  { icon: "🏀", name: "बास्केटबल"  },
  { icon: "🏸", name: "ब्याडमिन्टन"},
  { icon: "🎾", name: "टेनिस"      },
  { icon: "🏊", name: "पौडी"       },
  { icon: "🚴", name: "साइकलिङ"    },
  { icon: "🏋️", name: "भारोत्तोलन" },
  { icon: "🤼", name: "कुस्ती"     },
  { icon: "🥊", name: "मुक्केबाजी" },
  { icon: "🏃", name: "दौड"        },
  { icon: "♟️", name: "शतरञ्ज"    },
];

export default function SportsGrid({ onNavigate }) {
  return (
    <View style={s.section}>
      <View style={s.header}>
        <View style={s.tag}>
          <Text style={s.tagTxt}>🏅 खेलकुद विविधता</Text>
        </View>
        <Text style={s.title}>नेपालका <Text style={s.titleRed}>प्रमुख खेलहरू</Text></Text>
      </View>
      <View style={s.grid}>
        {SPORTS.map((sp, i) => (
          <TouchableOpacity key={i} style={s.card} activeOpacity={0.75}>
            <Text style={s.cardIcon}>{sp.icon}</Text>
            <Text style={s.cardName}>{sp.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  section: { backgroundColor: "#fff", paddingHorizontal: 16, paddingVertical: 24 },
  header: { alignItems: "center", marginBottom: 20 },
  tag: {
    backgroundColor: RED,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  tagTxt: { color: "#fff", fontSize: 11, fontWeight: "700", letterSpacing: 0.8 },
  title: { fontSize: 20, fontWeight: "800", color: DARK_BLUE, textAlign: "center" },
  titleRed: { color: RED },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
  },
  card: {
    width: "22%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  cardIcon: { fontSize: 26, marginBottom: 6 },
  cardName: { fontSize: 10, fontWeight: "600", color: DARK_BLUE, textAlign: "center" },
});