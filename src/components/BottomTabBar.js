// components/BottomTabBar.js
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {  RED, MUTED } from "../token";

const TABS = [
  { key: "home",    icon: "🏠", label: "गृह"      },
  { key: "sports",  icon: "🏅", label: "खेल"      },
  { key: "news",    icon: "📰", label: "समाचार"   },
  { key: "profile", icon: "👤", label: "प्रोफाइल" },
];

export default function BottomTabBar({ active, onPress }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <TouchableOpacity
            key={tab.key}
            style={s.tab}
            onPress={() => onPress(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={s.icon}>{tab.icon}</Text>
            <Text style={[s.label, isActive && s.labelActive]}>
              {tab.label}
            </Text>
            {isActive && <View style={s.dot} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderTopColor: "rgba(0,0,0,0.08)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 4,
    gap: 2,
  },
  icon: { fontSize: 20 },
  label: {
    fontSize: 10,
    color: MUTED,
    fontWeight: "500",
  },
  labelActive: {
    color: RED,
    fontWeight: "700",
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: RED,
    marginTop: 2,
  },
});