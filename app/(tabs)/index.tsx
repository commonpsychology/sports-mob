import { useState, useEffect } from "react";
import { View, Image, StyleSheet, Animated, Dimensions } from "react-native";
import { useAuthStore } from "../../src/store/useAuthStore";

import Homepage         from "../../src/pages/Homepage";
import RegisterPage     from "../../src/pages/RegisterPage";
import LoginPage        from "../../src/pages/LoginPage";
import VerifyOtpPage    from "../../src/pages/VerifyOtpPage";
import ResetPasswordPage from "../../src/pages/ResetPasswordPage";
import ProfilePage      from "../../src/pages/ProfilePage";

// Cast for any page that isn't typed yet (e.g. Homepage)
const HomePageAny = Homepage as any;

const { width } = Dimensions.get("window");

// ── Splash loader ─────────────────────────────────────────────────────────────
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
    inputRange:  [0, 1],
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

// ── Types ─────────────────────────────────────────────────────────────────────
type Screen =
  | "splash"
  | "home"
  | "register"
  | "login"
  | "verify-otp"
  | "reset-password"
  | "profile";

type Params = {
  pendingToken?: string;
  email?: string;
  purpose?: string;
};

// ── Root screen — owns ALL navigation ────────────────────────────────────────
export default function HomeScreen() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const loading = useAuthStore((s) => s.loading);

  const [screen, setScreen] = useState<Screen>("splash");
  const [params, setParams] = useState<Params>({});

  // Hydrate auth from SecureStore on first mount
  useEffect(() => {
    hydrate();
  }, []);

  // After splash animation, go to home
  useEffect(() => {
    const t = setTimeout(() => setScreen("home"), 2800);
    return () => clearTimeout(t);
  }, []);

  const navigate = (name: Screen, newParams: Params = {}) => {
    setParams(newParams);
    setScreen(name);
  };

  // Still loading saved session — keep showing splash
  if (loading || screen === "splash") return <SportsLoader />;

  if (screen === "register")
    return <RegisterPage onNavigate={navigate} />;

  if (screen === "login")
    return <LoginPage onNavigate={navigate} />;

  if (screen === "verify-otp")
    return <VerifyOtpPage onNavigate={navigate} params={params} />;

  if (screen === "reset-password")
    return <ResetPasswordPage onNavigate={navigate} />;

  if (screen === "profile")
    return <ProfilePage onNavigate={navigate} />;

  // "home" and anything else
  return <HomePageAny onNavigate={navigate} />;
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
    width:  Math.min(280, width * 0.72),
    height: Math.min(280, width * 0.72),
  },
  track: {
    width:           width * 0.65,
    height:          3,
    backgroundColor: "rgba(26,42,94,0.1)",
    borderRadius:    99,
    overflow:        "hidden",
  },
  fill: {
    height:          "100%",
    backgroundColor: "#1a2a5e",
    borderRadius:    99,
  },
});