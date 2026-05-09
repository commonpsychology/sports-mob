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

const PROVINCES = ["कोशी","मधेश","बागमती","गण्डकी","लुम्बिनी","कर्णाली","सुदूरपश्चिम"];
const SPORTS    = ["फुटबल","क्रिकेट","बास्केटबल","ब्याडमिन्टन","टेनिस","पौडी","कुस्ती","मुक्केबाजी","अन्य"];

function passwordStrength(pwd) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
}

const strengthLabel = ["", "कमजोर", "ठीकठाक", "राम्रो", "उत्कृष्ट"];
const strengthColor = ["", "#C0392B", "#E67E22", "#F39C12", "#27AE60"];

export default function RegisterPage({ onNavigate }) {
  const register = useAuthStore((s) => s.register);

  const [userType, setUserType] = useState("player");
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", password: "",
    confirmPassword: "", province: "", sport: "", agreeTerms: false,
  });
  const [showPwd,  setShowPwd]  = useState(false);
  const [showCPwd, setShowCPwd] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const [success,  setSuccess]  = useState("");

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "नाम आवश्यक छ";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "मान्य इमेल राख्नुहोस्";
    if (!form.phone.match(/^\d{10}$/)) e.phone = "१० अंकको फोन नम्बर राख्नुहोस्";
    if (!form.province) e.province = "प्रदेश छान्नुहोस्";
    if ((userType === "player" || userType === "coach") && !form.sport) e.sport = "खेल छान्नुहोस्";
    if (form.password.length < 8) e.password = "कम्तीमा ८ अक्षर चाहिन्छ";
    if (form.password !== form.confirmPassword) e.confirmPassword = "पासवर्ड मिलेन";
    if (!form.agreeTerms) e.agreeTerms = "सर्तहरूमा सहमत हुनुहोस्";
    return e;
  };

  const handleRegister = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true); setErrors({});
    try {
      await register({ ...form, userType });
      // ✅ User saved to user_profiles — go to login
      setSuccess("दर्ता सफल! अब लगइन गर्नुहोस्।");
      setTimeout(() => onNavigate("login"), 1500);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  };

  const pwd = passwordStrength(form.password);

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

        {/* Full Name */}
        <View style={s.field}>
          <Text style={s.label}>पूरा नाम</Text>
          <View style={[s.inputWrap, errors.fullName && s.inputError]}>
            <Text style={s.fieldIcon}>👤</Text>
            <TextInput style={s.input} placeholder="Ram Bahadur Thapa"
              placeholderTextColor={MUTED} value={form.fullName}
              onChangeText={set("fullName")} autoCapitalize="words" />
          </View>
          {errors.fullName && <Text style={s.err}>{errors.fullName}</Text>}
        </View>

        {/* Email */}
        <View style={s.field}>
          <Text style={s.label}>इमेल</Text>
          <View style={[s.inputWrap, errors.email && s.inputError]}>
            <Text style={s.fieldIcon}>✉️</Text>
            <TextInput style={s.input} placeholder="your@email.com"
              placeholderTextColor={MUTED} value={form.email}
              onChangeText={set("email")} keyboardType="email-address" autoCapitalize="none" />
          </View>
          {errors.email && <Text style={s.err}>{errors.email}</Text>}
        </View>

        {/* Phone */}
        <View style={s.field}>
          <Text style={s.label}>फोन नम्बर</Text>
          <View style={[s.inputWrap, errors.phone && s.inputError]}>
            <Text style={s.fieldIcon}>📞</Text>
            <TextInput style={s.input} placeholder="98XXXXXXXX"
              placeholderTextColor={MUTED} value={form.phone}
              onChangeText={set("phone")} keyboardType="phone-pad" />
          </View>
          {errors.phone && <Text style={s.err}>{errors.phone}</Text>}
        </View>

        {/* Province */}
        <View style={s.field}>
          <Text style={s.label}>प्रदेश</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.chipRow}>
            {PROVINCES.map((p) => (
              <TouchableOpacity key={p}
                style={[s.chip, form.province === p && s.chipActive]}
                onPress={() => set("province")(p)}>
                <Text style={[s.chipText, form.province === p && s.chipTextActive]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          {errors.province && <Text style={s.err}>{errors.province}</Text>}
        </View>

        {/* Sport — only for player/coach */}
        {(userType === "player" || userType === "coach") && (
          <View style={s.field}>
            <Text style={s.label}>मुख्य खेल</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={s.chipRow}>
              {SPORTS.map((sp) => (
                <TouchableOpacity key={sp}
                  style={[s.chip, form.sport === sp && s.chipActive]}
                  onPress={() => set("sport")(sp)}>
                  <Text style={[s.chipText, form.sport === sp && s.chipTextActive]}>{sp}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {errors.sport && <Text style={s.err}>{errors.sport}</Text>}
          </View>
        )}

        {/* Password */}
        <View style={s.field}>
          <Text style={s.label}>पासवर्ड</Text>
          <View style={[s.inputWrap, errors.password && s.inputError]}>
            <Text style={s.fieldIcon}>🔒</Text>
            <TextInput style={[s.input, { flex: 1 }]} placeholder="••••••••"
              placeholderTextColor={MUTED} value={form.password}
              onChangeText={set("password")} secureTextEntry={!showPwd} />
            <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={{ padding: 4 }}>
              <Text>{showPwd ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
          {form.password.length > 0 && (
            <View style={s.strengthRow}>
              {[1,2,3,4].map((n) => (
                <View key={n} style={[s.strengthBar,
                  pwd >= n && { backgroundColor: strengthColor[pwd] }]} />
              ))}
              <Text style={[s.strengthLabel, { color: strengthColor[pwd] }]}>
                {strengthLabel[pwd]}
              </Text>
            </View>
          )}
          {errors.password && <Text style={s.err}>{errors.password}</Text>}
        </View>

        {/* Confirm Password */}
        <View style={s.field}>
          <Text style={s.label}>पासवर्ड पुन: टाइप गर्नुहोस्</Text>
          <View style={[s.inputWrap, errors.confirmPassword && s.inputError]}>
            <Text style={s.fieldIcon}>🔒</Text>
            <TextInput style={[s.input, { flex: 1 }]} placeholder="••••••••"
              placeholderTextColor={MUTED} value={form.confirmPassword}
              onChangeText={set("confirmPassword")} secureTextEntry={!showCPwd} />
            <TouchableOpacity onPress={() => setShowCPwd(!showCPwd)} style={{ padding: 4 }}>
              <Text>{showCPwd ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
          {errors.confirmPassword && <Text style={s.err}>{errors.confirmPassword}</Text>}
        </View>

        {/* Terms */}
        <TouchableOpacity style={s.checkRow} onPress={() => set("agreeTerms")(!form.agreeTerms)}>
          <View style={[s.checkbox, form.agreeTerms && s.checkboxActive]}>
            {form.agreeTerms && <Text style={{ color: "#fff", fontSize: 11 }}>✓</Text>}
          </View>
          <Text style={s.checkLabel}>सेवा सर्तहरू र गोपनीयता नीति पढेर सहमत छु</Text>
        </TouchableOpacity>
        {errors.agreeTerms && <Text style={s.err}>{errors.agreeTerms}</Text>}

        {errors.submit && <Text style={s.err}>⚠️ {errors.submit}</Text>}
        {success ? <Text style={s.successTxt}>✅ {success}</Text> : null}

        <TouchableOpacity style={[s.submitBtn, loading && { opacity: 0.7 }]}
          onPress={handleRegister} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={s.submitTxt}>🚀 खाता बनाउनुहोस्</Text>}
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
  root:            { flex: 1, backgroundColor: DARK_BLUE },
  content:         { flexGrow: 1, paddingBottom: 40 },
  header:          { padding: 20, paddingTop: 60 },
  back:            { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  card:            { backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, flex: 1, padding: 24, marginTop: 8 },
  greeting:        { fontSize: 24, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  sub:             { fontSize: 14, color: MUTED, marginBottom: 24 },
  tabs:            { flexDirection: "row", gap: 8, marginBottom: 24 },
  tab:             { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 12, backgroundColor: LIGHT, borderWidth: 1.5, borderColor: "transparent" },
  tabActive:       { backgroundColor: "#FFF0EE", borderColor: RED },
  tabIcon:         { fontSize: 18, marginBottom: 2 },
  tabLabel:        { fontSize: 11, color: MUTED, fontWeight: "600" },
  tabLabelActive:  { color: RED },
  field:           { marginBottom: 16 },
  label:           { fontSize: 13, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  inputWrap:       { flexDirection: "row", alignItems: "center", backgroundColor: LIGHT, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1.5, borderColor: "#E5E7EB" },
  inputError:      { borderColor: RED },
  fieldIcon:       { fontSize: 16, marginRight: 8 },
  input:           { flex: 1, paddingVertical: 13, fontSize: 14, color: DARK_BLUE },
  chipRow:         { flexDirection: "row", gap: 8, paddingVertical: 4 },
  chip:            { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: LIGHT, borderWidth: 1.5, borderColor: "#E5E7EB" },
  chipActive:      { backgroundColor: "#FFF0EE", borderColor: RED },
  chipText:        { fontSize: 12, fontWeight: "600", color: MUTED },
  chipTextActive:  { color: RED },
  strengthRow:     { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 },
  strengthBar:     { flex: 1, height: 4, borderRadius: 2, backgroundColor: "#E5E7EB" },
  strengthLabel:   { fontSize: 11, fontWeight: "700", marginLeft: 4 },
  checkRow:        { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 },
  checkbox:        { width: 20, height: 20, borderRadius: 5, borderWidth: 2, borderColor: "#E5E7EB", alignItems: "center", justifyContent: "center" },
  checkboxActive:  { backgroundColor: RED, borderColor: RED },
  checkLabel:      { flex: 1, fontSize: 13, color: MUTED },
  err:             { color: RED, fontSize: 12, marginTop: 4 },
  successTxt:      { color: "#16A34A", fontSize: 13, marginBottom: 12, fontWeight: "700", textAlign: "center" },
  submitBtn:       { backgroundColor: RED, borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 20, marginTop: 12 },
  submitTxt:       { color: "#fff", fontWeight: "800", fontSize: 16 },
  switchRow:       { flexDirection: "row", justifyContent: "center" },
});