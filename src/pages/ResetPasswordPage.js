import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator
} from "react-native";
import { DARK_BLUE, RED, MUTED, LIGHT } from "../token";

export default function ResetPasswordPage({ onNavigate }) {
  const [step, setStep]       = useState(1);
  const [email, setEmail]     = useState("");
  const [otp, setOtp]         = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handleStep1 = async () => {
    if (!email.includes("@")) { setError("मान्य इमेल राख्नुहोस्"); return; }
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setStep(2);
  };

  const handleStep2 = async () => {
    if (otp.length < 4) { setError("OTP भर्नुहोस्"); return; }
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setStep(3);
  };

  const handleStep3 = async () => {
    if (password.length < 8) { setError("कम्तीमा ८ अक्षर चाहिन्छ"); return; }
    setLoading(true); setError("");
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setStep(4);
  };

  return (
    <ScrollView style={s.root} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.header}>
        <TouchableOpacity onPress={() => step === 1 ? onNavigate("login") : setStep(step - 1)}>
          <Text style={s.back}>← {step === 1 ? "लगइनमा फर्कनुहोस्" : "पछाडि"}</Text>
        </TouchableOpacity>
      </View>

      {/* Step indicators */}
      <View style={s.steps}>
        {[1, 2, 3].map(n => (
          <View key={n} style={s.stepRow}>
            <View style={[s.stepDot, step >= n && s.stepDotActive]}>
              <Text style={[s.stepNum, step >= n && s.stepNumActive]}>
                {step > n ? "✓" : n}
              </Text>
            </View>
            {n < 3 && <View style={[s.stepLine, step > n && s.stepLineActive]} />}
          </View>
        ))}
      </View>

      <View style={s.card}>
        {step === 4 ? (
          <View style={s.successBox}>
            <Text style={{ fontSize: 64 }}>🎉</Text>
            <Text style={s.greeting}>सफल!</Text>
            <Text style={s.sub}>पासवर्ड सफलतापूर्वक परिवर्तन भयो!</Text>
            <TouchableOpacity style={s.submitBtn} onPress={() => onNavigate("login")}>
              <Text style={s.submitTxt}>🔑 लगइन गर्नुहोस्</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={s.greeting}>
              {step === 1 ? "🔑 पासवर्ड रिसेट" : step === 2 ? "📱 OTP प्रमाणीकरण" : "🔒 नयाँ पासवर्ड"}
            </Text>
            <Text style={s.sub}>
              {step === 1 ? "दर्ता गरिएको इमेल राख्नुहोस्" : step === 2 ? `${email} मा OTP पठाइयो` : "नयाँ पासवर्ड बनाउनुहोस्"}
            </Text>

            {step === 1 && (
              <View style={s.field}>
                <Text style={s.label}>इमेल ठेगाना</Text>
                <View style={s.inputWrap}>
                  <Text style={s.fieldIcon}>✉️</Text>
                  <TextInput style={s.input} placeholder="your@email.com" placeholderTextColor={MUTED}
                    value={email} onChangeText={v => { setEmail(v); setError(""); }}
                    keyboardType="email-address" autoCapitalize="none" />
                </View>
              </View>
            )}

            {step === 2 && (
              <View style={s.field}>
                <Text style={s.label}>OTP कोड</Text>
                <View style={s.inputWrap}>
                  <Text style={s.fieldIcon}>🔢</Text>
                  <TextInput style={s.input} placeholder="6-अंकको OTP" placeholderTextColor={MUTED}
                    value={otp} onChangeText={v => { setOtp(v); setError(""); }}
                    keyboardType="number-pad" maxLength={6} />
                </View>
              </View>
            )}

            {step === 3 && (
              <View style={s.field}>
                <Text style={s.label}>नयाँ पासवर्ड</Text>
                <View style={s.inputWrap}>
                  <Text style={s.fieldIcon}>🔒</Text>
                  <TextInput style={s.input} placeholder="••••••••" placeholderTextColor={MUTED}
                    value={password} onChangeText={v => { setPassword(v); setError(""); }}
                    secureTextEntry />
                </View>
              </View>
            )}

            {error ? <Text style={s.error}>⚠️ {error}</Text> : null}

            <TouchableOpacity style={s.submitBtn}
              onPress={step === 1 ? handleStep1 : step === 2 ? handleStep2 : handleStep3}
              disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> :
                <Text style={s.submitTxt}>
                  {step === 1 ? "📨 OTP पठाउनुहोस्" : step === 2 ? "✓ प्रमाणित गर्नुहोस्" : "🔐 पासवर्ड परिवर्तन गर्नुहोस्"}
                </Text>
              }
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root:            { flex: 1, backgroundColor: DARK_BLUE },
  content:         { flexGrow: 1, paddingBottom: 40 },
  header:          { padding: 20, paddingTop: 60 },
  back:            { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  steps:           { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 60, marginBottom: 24 },
  stepRow:         { flexDirection: "row", alignItems: "center", flex: 1 },
  stepDot:         { width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  stepDotActive:   { backgroundColor: "#fff" },
  stepNum:         { color: "rgba(255,255,255,0.6)", fontWeight: "700", fontSize: 15 },
  stepNumActive:   { color: DARK_BLUE },
  stepLine:        { flex: 1, height: 2, backgroundColor: "rgba(255,255,255,0.2)" },
  stepLineActive:  { backgroundColor: "#27AE60" },
  card:            { backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, flex: 1, padding: 24 },
  successBox:      { alignItems: "center", paddingTop: 40 },
  greeting:        { fontSize: 24, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  sub:             { fontSize: 14, color: MUTED, marginBottom: 24 },
  field:           { marginBottom: 16 },
  label:           { fontSize: 13, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  inputWrap:       { flexDirection: "row", alignItems: "center", backgroundColor: LIGHT, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1.5, borderColor: "#E5E7EB" },
  fieldIcon:       { fontSize: 16, marginRight: 8 },
  input:           { flex: 1, paddingVertical: 13, fontSize: 14, color: DARK_BLUE },
  error:           { color: RED, fontSize: 13, marginBottom: 12 },
  submitBtn:       { backgroundColor: RED, borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 20 },
  submitTxt:       { color: "#fff", fontWeight: "800", fontSize: 16 },
});