// screens/SplashScreen.js
import { useState, useEffect } from "react";
import {
  View, Image, StyleSheet, Animated, Dimensions, Text
} from "react-native";
import { DARK_BLUE, GOLD } from "../token";

const { width } = Dimensions.get("window");

export default function SplashScreen({ onDone }) {
  const barAnim  = new Animated.Value(0);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(barAnim,  { toValue: 1, duration: 2400, useNativeDriver: false }),
    ]).start();
    const t = setTimeout(() => onDone && onDone(), 2800);
    return () => clearTimeout(t);
  }, []);

  const barWidth = barAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width * 0.6],
  });

  return (
    <Animated.View style={[s.root, { opacity: fadeAnim }]}>
      <View style={s.logoWrap}>
        <Image
          source={require("../../assets/images/mainpagelogoentrance.png")}
          style={s.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={s.title}>खेलौँ नेपाल</Text>
      <Text style={s.sub}>Khelaun NEPAL</Text>
      <View style={s.track}>
        <Animated.View style={[s.fill, { width: barWidth }]} />
      </View>
      <Text style={s.tagline}>नेपालको खेलकुद क्रान्ति</Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: DARK_BLUE,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  logoWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  sub: {
    fontSize: 11,
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 32,
  },
  track: {
    width: width * 0.6,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 99,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: GOLD,
    borderRadius: 99,
  },
  tagline: {
    marginTop: 16,
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
  },
});