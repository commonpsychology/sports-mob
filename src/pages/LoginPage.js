import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator,
} from "react-native";
import { DARK_BLUE, RED, MUTED, LIGHT } from "../token";
import { useAuthStore } from "../store/useAuthStore";

const USER_TYPES = [
  { id: "player", icon: "⚽", label: "खेलाडी" },
  { id: "fan",    icon: "📣", label: "प्रशंसक" },
  { id: "staff",  icon: "🏟️", label: "स्टाफ"  },
  { id: "coach",  icon: "🎽", label: "प्रशिक्षक" },
];

export default function LoginPage({ onNavigate }) {
  const login = useAuthStore((s) => s.login);

  const [userType, setUserType] = useState("player");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPwd,  setShowPwd]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("सबै फिल्डहरू भर्नुहोस्।"); return; }
    setLoading(true); setError("");
    try {
      // login() checks password, sends OTP, returns pendingToken
      const data = await login({ email, password });
      // Navigate to OTP screen for 2FA verification
      onNavigate("verify-otp", {
        pendingToken: data.pendingToken,
        email,
        purpose: "login",
      });
    } catch (err) {
      setError(err.message || "लगइन असफल। पुनः प्रयास गर्नुहोस्।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={s.root} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.header}>
        <TouchableOpacity onPress={() => onNavigate("home")}>
          <Text style={s.back}>← गृहपृष्ठमा फर्कनुहोस्</Text>
        </TouchableOpacity>
      </View>

      <View style={s.card}>
        <Text style={s.greeting}>स्वागत छ! 🙏</Text>
        <Text style={s.sub}>आफ्नो खाता प्रयोग गरेर लगइन गर्नुहोस्</Text>

        {/* User type tabs */}
        <View style={s.tabs}>
          {USER_TYPES.map((t) => (
            <TouchableOpacity key={t.id}
              style={[s.tab, userType === t.id && s.tabActive]}
              onPress={() => setUserType(t.id)}>
              <Text style={s.tabIcon}>{t.icon}</Text>
              <Text style={[s.tabLabel, userType === t.id && s.tabLabelActive]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Email */}
        <View style={s.field}>
          <Text style={s.label}>इमेल ठेगाना</Text>
          <View style={[s.inputWrap, error && s.inputError]}>
            <Text style={s.fieldIcon}>✉️</Text>
            <TextInput style={s.input} placeholder="your@email.com"
              placeholderTextColor={MUTED} value={email}
              onChangeText={(v) => { setEmail(v); setError(""); }}
              keyboardType="email-address" autoCapitalize="none" />
          </View>
        </View>

        {/* Password */}
        <View style={s.field}>
          <Text style={s.label}>पासवर्ड</Text>
          <View style={[s.inputWrap, error && s.inputError]}>
            <Text style={s.fieldIcon}>🔒</Text>
            <TextInput style={[s.input, { flex: 1 }]} placeholder="••••••••"
              placeholderTextColor={MUTED} value={password}
              onChangeText={(v) => { setPassword(v); setError(""); }}
              secureTextEntry={!showPwd} />
            <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={{ padding: 4 }}>
              <Text>{showPwd ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Forgot password */}
        <TouchableOpacity onPress={() => onNavigate("reset-password")}
          style={{ alignSelf: "flex-end", marginBottom: 12 }}>
          <Text style={{ color: RED, fontSize: 13 }}>पासवर्ड बिर्सनुभयो?</Text>
        </TouchableOpacity>

        {error ? <Text style={s.error}>⚠️ {error}</Text> : null}

        <TouchableOpacity style={[s.submitBtn, loading && { opacity: 0.7 }]}
          onPress={handleLogin} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={s.submitTxt}>🔑 लगइन गर्नुहोस्</Text>}
        </TouchableOpacity>

        <View style={s.switchRow}>
          <Text style={{ color: MUTED, fontSize: 14 }}>खाता छैन? </Text>
          <TouchableOpacity onPress={() => onNavigate("register")}>
            <Text style={{ color: RED, fontWeight: "700", fontSize: 14 }}>अहिले दर्ता गर्नुहोस् →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root:       { flex: 1, backgroundColor: DARK_BLUE },
  content:    { flexGrow: 1, paddingBottom: 40 },
  header:     { padding: 20, paddingTop: 60 },
  back:       { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  card:       { backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, flex: 1, padding: 24, marginTop: 8 },
  greeting:   { fontSize: 26, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  sub:        { fontSize: 14, color: MUTED, marginBottom: 24 },
  tabs:       { flexDirection: "row", gap: 8, marginBottom: 24 },
  tab:        { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, backgroundColor: LIGHT, borderWidth: 1.5, borderColor: "transparent" },
  tabActive:  { backgroundColor: "#FFF0EE", borderColor: RED },
  tabIcon:    { fontSize: 18, marginBottom: 2 },
  tabLabel:   { fontSize: 11, color: MUTED, fontWeight: "600" },
  tabLabelActive: { color: RED },
  field:      { marginBottom: 16 },
  label:      { fontSize: 13, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  inputWrap:  { flexDirection: "row", alignItems: "center", backgroundColor: LIGHT, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1.5, borderColor: "#E5E7EB" },
  inputError: { borderColor: RED },
  fieldIcon:  { fontSize: 16, marginRight: 8 },
  input:      { flex: 1, paddingVertical: 13, fontSize: 14, color: DARK_BLUE },
  error:      { color: RED, fontSize: 13, marginBottom: 12 },
  submitBtn:  { backgroundColor: RED, borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 20 },
  submitTxt:  { color: "#fff", fontWeight: "800", fontSize: 16 },
  switchRow:  { flexDirection: "row", justifyContent: "center" },
});