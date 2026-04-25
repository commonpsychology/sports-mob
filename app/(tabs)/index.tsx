import { useState, useEffect } from "react";
import { View, Image, StyleSheet, Animated, Dimensions } from "react-native";
import Homepage from "../../src/pages/Homepage";

const { width } = Dimensions.get("window");

function SportsLoader() {
  const barAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(barAnim, {
      toValue: 1,
      duration: 2600,
      useNativeDriver: false,
    }).start();
  }, []);

  const barWidth = barAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width * 0.65],
  });

  return (
    <View style={styles.root}>
      <Image
        source={require("../../assets/images/mainpagelogoentrance.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: barWidth }]} />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <SportsLoader />;
  return <Homepage />;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    gap: 40,
  },
  logo: {
    width: Math.min(280, width * 0.72),
    height: Math.min(280, width * 0.72),
  },
  track: {
    width: width * 0.65,
    height: 3,
    backgroundColor: "rgba(26,42,94,0.1)",
    borderRadius: 99,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: "#1a2a5e",
    borderRadius: 99,
  },
});