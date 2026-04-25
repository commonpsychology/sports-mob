// components/StatsBar.js
import { View, Text, StyleSheet } from "react-native";
import { DARK_BLUE,  GOLD } from "../token";

const STATS = [
  { n: "७५+",     l: "जिल्ला केन्द्र"  },
  { n: "५०,०००+", l: "दर्ता खेलाडी"    },
  { n: "२५०+",    l: "राष्ट्रिय पदक"   },
  { n: "३२+",     l: "अन्तर्राष्ट्रिय" },
];

export default function StatsBar() {
  return (
    <View style={s.bar}>
      {STATS.map((st, i) => (
        <View key={i} style={[s.item, i < STATS.length - 1 && s.border]}>
          <Text style={s.num}>{st.n}</Text>
          <Text style={s.lbl}>{st.l}</Text>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: DARK_BLUE,
    paddingVertical: 14,
  },
  item: {
    flex: 1,
    alignItems: "center",
  },
  border: {
    borderRightWidth: 1,
    borderRightColor: "rgba(255,255,255,0.13)",
  },
  num: {
    fontSize: 18,
    fontWeight: "800",
    color: GOLD,
  },
  lbl: {
    fontSize: 9,
    color: "rgba(255,255,255,0.65)",
    marginTop: 2,
    textAlign: "center",
  },
});