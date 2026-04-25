import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";

// Sports Loading Page — Khelo Nepal (React Native / Expo)
// Place this file at: mobile/src/components/loaders/SportsLoader.js
//
// Usage in App.js:
//   const [loading, setLoading] = useState(true);
//   useEffect(() => { const t = setTimeout(() => setLoading(false), 2800); return () => clearTimeout(t); }, []);
//   if (loading) return <SportsLoader />;
//
// Put your logo image at: mobile/src/assets/mainpagelogoentrance.png

const { width } = Dimensions.get("window");

export default function SportsLoader() {
  const [progress, setProgress] = useState(0);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2600,
      useNativeDriver: false,
    }).start();

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1.4;
      });
    }, 28);
    return () => clearInterval(interval);
  }, []);

  const barWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width - 64],
  });

  const loadingMsg =
    progress < 40 ? "लोड हुँदैछ…" : progress < 80 ? "तयारी गर्दैछ…" : "सुरु गर्दैछ…";

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f8f6" />

      {/* Top color bar */}
      <View style={styles.topBar}>
        {["#c8102e", "#1a2a5e", "#2d7a3a", "#e86c1a"].map((c, i) => (
          <View key={i} style={[styles.topSegment, { backgroundColor: c }]} />
        ))}
      </View>

      {/* Center content */}
      <View style={styles.center}>
        {/* Logo */}
        <Image
          source={require("../../assets/mainpagelogoentrance.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Tagline */}
        <Text style={styles.tagline}>
          खेलबाट जोडिदै, सबल बन्दै, समृद्ध नेपाल बनाउँदै
        </Text>

        {/* Color dots */}
        <View style={styles.dotsRow}>
          {["#c8102e", "#1a2a5e", "#2d7a3a", "#e86c1a"].map((c, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: c }]} />
          ))}
        </View>

        {/* Sports strip */}
        <View style={styles.sportsStrip}>
          {SPORT_ITEMS.map(({ icon, label }, i) => (
            <View key={i} style={styles.sportItem}>
              <Text style={styles.sportIcon}>{icon}</Text>
              <Text style={styles.sportLabel}>{label}</Text>
            </View>
          ))}
        </View>

        {/* Progress bar */}
        <View style={styles.barTrack}>
          <Animated.View style={[styles.barFill, { width: barWidth }]} />
        </View>

        <Text style={styles.loadingText}>{loadingMsg}</Text>
      </View>

      {/* Bottom */}
      <View style={styles.bottomBar}>
        <Text style={styles.bottomText}>
          खेल · शिक्षा · स्वास्थ्य · एकता · सम्मान
        </Text>
      </View>
    </View>
  );
}

const SPORT_ITEMS = [
  { icon: "⚽", label: "फुटबल" },
  { icon: "🏀", label: "बास्केट" },
  { icon: "🏐", label: "भलिबल" },
  { icon: "🏸", label: "ब्याड" },
  { icon: "🏃", label: "धावन" },
];

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f8f8f6",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topBar: {
    width: "100%",
    height: 5,
    flexDirection: "row",
  },
  topSegment: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
    width: "100%",
  },
  logo: {
    width: Math.min(260, width * 0.68),
    height: Math.min(260, width * 0.68),
    marginBottom: 4,
  },
  tagline: {
    fontSize: 12,
    color: "#1a2a5e",
    textAlign: "center",
    opacity: 0.7,
    letterSpacing: 0.3,
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  sportsStrip: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(26,42,94,0.04)",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "rgba(26,42,94,0.08)",
    width: "100%",
    marginVertical: 4,
  },
  sportItem: {
    alignItems: "center",
    gap: 4,
  },
  sportIcon: {
    fontSize: 22,
  },
  sportLabel: {
    fontSize: 9,
    color: "#1a2a5e",
    opacity: 0.65,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  barTrack: {
    width: "100%",
    height: 3,
    backgroundColor: "rgba(26,42,94,0.1)",
    borderRadius: 99,
    overflow: "hidden",
    marginTop: 8,
  },
  barFill: {
    height: "100%",
    backgroundColor: "#1a2a5e",
    borderRadius: 99,
  },
  loadingText: {
    fontSize: 11,
    color: "#1a2a5e",
    opacity: 0.45,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  bottomBar: {
    width: "100%",
    paddingVertical: 16,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(26,42,94,0.08)",
  },
  bottomText: {
    fontSize: 10,
    color: "#1a2a5e",
    opacity: 0.45,
    letterSpacing: 0.8,
  },
});