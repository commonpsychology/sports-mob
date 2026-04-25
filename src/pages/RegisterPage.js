import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator
} from "react-native";
import { DARK_BLUE, RED, MUTED, LIGHT, GREEN } from "../token";

const USER_TYPES = [
  { id: "player", icon: "⚽", label: "खेलाडी" },
  { id: "fan",    icon: "📣", label: "प्रशंसक" },
  { id: "staff",  icon: "🏟️", label: "स्टाफ" },
  { id: "coach",  icon: "🎽", label: "प्रशिक्षक" },
];

export default function RegisterPage({ onNavigate }) {
  const [userType, setUserType] = useState("player");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const handleRegister = async () => {
    if (!form.fullName || !form.email || !form.phone || !form.password) {
      setError("सबै फिल्डहरू भर्नुहोस्।"); return;
    }
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    onNavigate("home");
  };

  return (
    <ScrollView style={s.root} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.header}>
        <TouchableOpacity onPress={() => onNavigate("home")}>
          <Text style={s.back}>← गृहपृष्ठमा फर्कनुहोस्</Text>
        </TouchableOpacity>
      </View>

      <View style={s.card}>
        <Text style={s.greeting}>नयाँ खाता बनाउनुहोस् 🚀</Text>
        <Text style={s.sub}>तपाईं को हुनुहुन्छ छान्नुहोस्</Text>

        <View style={s.tabs}>
          {USER_TYPES.map(t => (
            <TouchableOpacity
              key={t.id}
              style={[s.tab, userType === t.id && s.tabActive]}
              onPress={() => setUserType(t.id)}
            >
              <Text style={s.tabIcon}>{t.icon}</Text>
              <Text style={[s.tabLabel, userType === t.id && s.tabLabelActive]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {[
          { key: "fullName", label: "पूरा नाम", icon: "👤", placeholder: "Ram Bahadur Thapa", type: "default" },
          { key: "email",    label: "इमेल",     icon: "✉️", placeholder: "your@email.com",    type: "email-address" },
          { key: "phone",    label: "फोन",      icon: "📞", placeholder: "98XXXXXXXX",         type: "phone-pad" },
        ].map(f => (
          <View key={f.key} style={s.field}>
            <Text style={s.label}>{f.label}</Text>
            <View style={s.inputWrap}>
              <Text style={s.fieldIcon}>{f.icon}</Text>
              <TextInput
                style={s.input}
                placeholder={f.placeholder}
                placeholderTextColor={MUTED}
                value={form[f.key]}
                onChangeText={set(f.key)}
                keyboardType={f.type}
                autoCapitalize="none"
              />
            </View>
          </View>
        ))}

        <View style={s.field}>
          <Text style={s.label}>पासवर्ड</Text>
          <View style={s.inputWrap}>
            <Text style={s.fieldIcon}>🔒</Text>
            <TextInput
              style={[s.input, { flex: 1 }]}
              placeholder="••••••••"
              placeholderTextColor={MUTED}
              value={form.password}
              onChangeText={set("password")}
              secureTextEntry={!showPwd}
            />
            <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={{ padding: 4 }}>
              <Text>{showPwd ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {error ? <Text style={s.error}>⚠️ {error}</Text> : null}

        <TouchableOpacity style={s.submitBtn} onPress={handleRegister} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={s.submitTxt}>🚀 खाता बनाउनुहोस्</Text>
          }
        </TouchableOpacity>

        <View style={s.switchRow}>
          <Text style={{ color: MUTED, fontSize: 14 }}>पहिले नै खाता छ? </Text>
          <TouchableOpacity onPress={() => onNavigate("login")}>
            <Text style={{ color: RED, fontWeight: "700", fontSize: 14 }}>लगइन गर्नुहोस् →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root:           { flex: 1, backgroundColor: DARK_BLUE },
  content:        { flexGrow: 1, paddingBottom: 40 },
  header:         { padding: 20, paddingTop: 60 },
  back:           { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  card:           { backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, flex: 1, padding: 24, marginTop: 8 },
  greeting:       { fontSize: 24, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  sub:            { fontSize: 14, color: MUTED, marginBottom: 24 },
  tabs:           { flexDirection: "row", gap: 8, marginBottom: 24 },
  tab:            { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, backgroundColor: LIGHT, borderWidth: 1.5, borderColor: "transparent" },
  tabActive:      { backgroundColor: "#FFF0EE", borderColor: RED },
  tabIcon:        { fontSize: 18, marginBottom: 2 },
  tabLabel:       { fontSize: 11, color: MUTED, fontWeight: "600" },
  tabLabelActive: { color: RED },
  field:          { marginBottom: 16 },
  label:          { fontSize: 13, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  inputWrap:      { flexDirection: "row", alignItems: "center", backgroundColor: LIGHT, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1.5, borderColor: "#E5E7EB" },
  fieldIcon:      { fontSize: 16, marginRight: 8 },
  input:          { flex: 1, paddingVertical: 13, fontSize: 14, color: DARK_BLUE },
  error:          { color: RED, fontSize: 13, marginBottom: 12 },
  submitBtn:      { backgroundColor: RED, borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 20 },
  submitTxt:      { color: "#fff", fontWeight: "800", fontSize: 16 },
  switchRow:      { flexDirection: "row", justifyContent: "center" },
});