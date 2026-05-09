// screens/ResetPasswordPage.jsx  — complete file, fully wired
import { useState, useRef, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, ActivityIndicator
} from "react-native";
import { DARK_BLUE, RED, MUTED, LIGHT } from "../token";
import { useAuthStore } from "../store/useAuthStore";

const OTP_LEN = 6;

function pwdStrength(pwd) {
  let s = 0;
  if (pwd.length >= 8)          s++;
  if (/[A-Z]/.test(pwd))        s++;
  if (/[0-9]/.test(pwd))        s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  return s;
}
const STR_LABEL = ["","कमजोर","ठीकठाक","राम्रो","उत्कृष्ट"];
const STR_COLOR  = ["","#C0392B","#E67E22","#F39C12","#27AE60"];

export default function ResetPasswordPage({ onNavigate }) {
  // ✅ all hooks inside component
  const forgotPassword  = useAuthStore(s => s.forgotPassword);
  const verifyResetOTP  = useAuthStore(s => s.verifyResetOTP);
  const resetPassword   = useAuthStore(s => s.resetPassword);

  const [step,       setStep]       = useState(1);   // 1 | 2 | 3 | 4
  const [email,      setEmail]      = useState("");
  const [otp,        setOtp]        = useState(Array(OTP_LEN).fill(""));
  const [resetToken, setResetToken] = useState("");
  const [password,   setPassword]   = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd,    setShowPwd]    = useState(false);
  const [showCPwd,   setShowCPwd]   = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState("");
  const [countdown,  setCountdown]  = useState(0);

  const otpRefs = useRef([]);

  // countdown timer for OTP resend
  useEffect(() => {
    if (countdown <= 0) return;
    const id = setInterval(() => setCountdown(c => c - 1), 1000);
    return () => clearInterval(id);
  }, [countdown]);

  // ── step 1: send OTP ───────────────────────────────────────────────────────
  const handleSendOTP = async () => {
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("मान्य इमेल राख्नुहोस्"); return;
    }
    setLoading(true); setError("");
    try {
      await forgotPassword(email);
      setCountdown(59);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── step 2: verify OTP ─────────────────────────────────────────────────────
  const handleOTPChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[idx] = val; setOtp(next); setError("");
    if (val && idx < OTP_LEN - 1) otpRefs.current[idx + 1]?.focus();
  };

  const handleOTPKey = (idx, e) => {
    if (e.nativeEvent.key === "Backspace" && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerifyOTP = async () => {
    const code = otp.join("");
    if (code.length < OTP_LEN) { setError("सबै अंकहरू भर्नुहोस्"); return; }
    setLoading(true); setError("");
    try {
      const data = await verifyResetOTP(email, code);
      setResetToken(data.resetToken);
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setOtp(Array(OTP_LEN).fill(""));
    setError("");
    setCountdown(59);
    otpRefs.current[0]?.focus();
    try { await forgotPassword(email); } catch (_) {}
  };

  // ── step 3: new password ───────────────────────────────────────────────────
  const handleNewPassword = async () => {
    if (password.length < 8) { setError("कम्तीमा ८ अक्षर चाहिन्छ"); return; }
    if (password !== confirmPwd) { setError("पासवर्ड मिलेन"); return; }
    setLoading(true); setError("");
    try {
      await resetPassword(resetToken, password);
      setStep(4);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const strength = pwdStrength(password);

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* back button */}
      <View style={s.header}>
        <TouchableOpacity
          onPress={() => step === 1 ? onNavigate("login") : setStep(step - 1)}
        >
          <Text style={s.back}>
            ← {step === 1 ? "लगइनमा फर्कनुहोस्" : "पछाडि"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* step indicators */}
      {step < 4 && (
        <View style={s.steps}>
          {[1, 2, 3].map(n => (
            <View key={n} style={s.stepRow}>
              <View style={[s.stepDot, step >= n && s.stepDotActive]}>
                <Text style={[s.stepNum, step >= n && s.stepNumActive]}>
                  {step > n ? "✓" : n}
                </Text>
              </View>
              {n < 3 && (
                <View style={[s.stepLine, step > n && s.stepLineActive]} />
              )}
            </View>
          ))}
        </View>
      )}

      <View style={s.card}>

        {/* ── step 4: success ── */}
        {step === 4 && (
          <View style={s.successBox}>
            <Text style={{ fontSize: 64, marginBottom: 14 }}>🎉</Text>
            <Text style={s.greeting}>सफल!</Text>
            <Text style={s.sub}>पासवर्ड सफलतापूर्वक परिवर्तन भयो!</Text>
            <TouchableOpacity style={s.submitBtn} onPress={() => onNavigate("login")}>
              <Text style={s.submitTxt}>🔑 लगइन गर्नुहोस्</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ── step 1: email ── */}
        {step === 1 && (
          <>
            <Text style={s.greeting}>🔑 पासवर्ड रिसेट</Text>
            <Text style={s.sub}>दर्ता गरिएको इमेल राख्नुहोस्</Text>
            <View style={s.field}>
              <Text style={s.label}>इमेल ठेगाना</Text>
              <View style={s.inputWrap}>
                <Text style={s.fieldIcon}>✉️</Text>
                <TextInput
                  style={s.input}
                  placeholder="your@email.com"
                  placeholderTextColor={MUTED}
                  value={email}
                  onChangeText={v => { setEmail(v); setError(""); }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoFocus
                />
              </View>
            </View>
            {error ? <Text style={s.error}>⚠️ {error}</Text> : null}
            <TouchableOpacity style={s.submitBtn} onPress={handleSendOTP} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={s.submitTxt}>📨 OTP पठाउनुहोस्</Text>
              }
            </TouchableOpacity>
          </>
        )}

        {/* ── step 2: otp boxes ── */}
        {step === 2 && (
          <>
            <Text style={s.greeting}>📱 OTP प्रमाणीकरण</Text>
            <Text style={s.sub}>
              <Text style={{ fontWeight: "700", color: DARK_BLUE }}>{email}</Text>
              {"\n"}मा पठाइएको कोड राख्नुहोस्
            </Text>

            <View style={s.otpRow}>
              {otp.map((digit, i) => (
                <TextInput
                  key={i}
                  ref={el => otpRefs.current[i] = el}
                  style={[s.otpBox, digit && s.otpBoxFilled]}
                  value={digit}
                  onChangeText={v => handleOTPChange(i, v)}
                  onKeyPress={e => handleOTPKey(i, e)}
                  keyboardType="number-pad"
                  maxLength={1}
                  autoFocus={i === 0}
                  selectTextOnFocus
                />
              ))}
            </View>

            {error ? <Text style={s.error}>⚠️ {error}</Text> : null}

            <TouchableOpacity
              style={[s.submitBtn, otp.join("").length < OTP_LEN && { opacity: 0.5 }]}
              onPress={handleVerifyOTP}
              disabled={loading || otp.join("").length < OTP_LEN}
            >
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={s.submitTxt}>✓ OTP प्रमाणित गर्नुहोस्</Text>
              }
            </TouchableOpacity>

            <Text style={s.resendTxt}>
              {countdown > 0
                ? `पुनः पठाउनुहोस् (${countdown}s)`
                : null
              }
            </Text>
            {countdown === 0 && (
              <TouchableOpacity onPress={handleResend} style={{ alignItems: "center" }}>
                <Text style={{ color: RED, fontWeight: "700", fontSize: 13 }}>
                  पुनः OTP पठाउनुहोस्
                </Text>
              </TouchableOpacity>
            )}
          </>
        )}

        {/* ── step 3: new password ── */}
        {step === 3 && (
          <>
            <Text style={s.greeting}>🔒 नयाँ पासवर्ड</Text>
            <Text style={s.sub}>नयाँ पासवर्ड बनाउनुहोस्</Text>

            <View style={s.field}>
              <Text style={s.label}>नयाँ पासवर्ड</Text>
              <View style={s.inputWrap}>
                <Text style={s.fieldIcon}>🔒</Text>
                <TextInput
                  style={[s.input, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor={MUTED}
                  value={password}
                  onChangeText={v => { setPassword(v); setError(""); }}
                  secureTextEntry={!showPwd}
                />
                <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={{ padding: 4 }}>
                  <Text>{showPwd ? "🙈" : "👁️"}</Text>
                </TouchableOpacity>
              </View>
              {password.length > 0 && (
                <View style={s.strRow}>
                  <View style={s.strBars}>
                    {[1,2,3,4].map(n => (
                      <View key={n} style={[s.strBar,
                        { backgroundColor: strength >= n ? STR_COLOR[strength] : "#E5E7EB" }]}
                      />
                    ))}
                  </View>
                  <Text style={[s.strTxt, { color: STR_COLOR[strength] }]}>
                    {STR_LABEL[strength]}
                  </Text>
                </View>
              )}
            </View>

            <View style={s.field}>
              <Text style={s.label}>पासवर्ड पुन: टाइप गर्नुहोस्</Text>
              <View style={s.inputWrap}>
                <Text style={s.fieldIcon}>🔒</Text>
                <TextInput
                  style={[s.input, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor={MUTED}
                  value={confirmPwd}
                  onChangeText={v => { setConfirmPwd(v); setError(""); }}
                  secureTextEntry={!showCPwd}
                />
                <TouchableOpacity onPress={() => setShowCPwd(!showCPwd)} style={{ padding: 4 }}>
                  <Text>{showCPwd ? "🙈" : "👁️"}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {error ? <Text style={s.error}>⚠️ {error}</Text> : null}

            <TouchableOpacity style={s.submitBtn} onPress={handleNewPassword} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={s.submitTxt}>🔐 पासवर्ड परिवर्तन गर्नुहोस्</Text>
              }
            </TouchableOpacity>
          </>
        )}

      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root:          { flex: 1, backgroundColor: DARK_BLUE },
  content:       { flexGrow: 1, paddingBottom: 40 },
  header:        { padding: 20, paddingTop: 60 },
  back:          { color: "rgba(255,255,255,0.8)", fontSize: 14 },

  // step indicators
  steps:         { flexDirection: "row", alignItems: "center",
                   justifyContent: "center", paddingHorizontal: 60, marginBottom: 24 },
  stepRow:       { flexDirection: "row", alignItems: "center", flex: 1 },
  stepDot:       { width: 36, height: 36, borderRadius: 18,
                   backgroundColor: "rgba(255,255,255,0.2)",
                   alignItems: "center", justifyContent: "center" },
  stepDotActive: { backgroundColor: "#fff" },
  stepNum:       { color: "rgba(255,255,255,0.6)", fontWeight: "700", fontSize: 15 },
  stepNumActive: { color: DARK_BLUE },
  stepLine:      { flex: 1, height: 2, backgroundColor: "rgba(255,255,255,0.2)" },
  stepLineActive:{ backgroundColor: "#27AE60" },

  // card
  card:          { backgroundColor: "#fff", borderTopLeftRadius: 28,
                   borderTopRightRadius: 28, flex: 1, padding: 24 },
  successBox:    { alignItems: "center", paddingTop: 40 },
  greeting:      { fontSize: 24, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  sub:           { fontSize: 14, color: MUTED, marginBottom: 24, lineHeight: 22 },

  // fields
  field:         { marginBottom: 16 },
  label:         { fontSize: 13, fontWeight: "700", color: DARK_BLUE, marginBottom: 6 },
  inputWrap:     { flexDirection: "row", alignItems: "center", backgroundColor: LIGHT,
                   borderRadius: 12, paddingHorizontal: 12,
                   borderWidth: 1.5, borderColor: "#E5E7EB" },
  fieldIcon:     { fontSize: 16, marginRight: 8 },
  input:         { flex: 1, paddingVertical: 13, fontSize: 14, color: DARK_BLUE },
  error:         { color: RED, fontSize: 13, marginBottom: 12 },

  // OTP boxes
  otpRow:        { flexDirection: "row", gap: 10, marginBottom: 20, justifyContent: "center" },
  otpBox:        { width: 46, height: 56, borderRadius: 12, borderWidth: 2,
                   borderColor: "#E5E7EB", backgroundColor: LIGHT,
                   textAlign: "center", fontSize: 24, fontWeight: "800", color: DARK_BLUE },
  otpBoxFilled:  { borderColor: RED, backgroundColor: "#FFF0EE" },
  resendTxt:     { textAlign: "center", color: MUTED, fontSize: 13, marginBottom: 8 },

  // password strength
  strRow:        { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  strBars:       { flexDirection: "row", gap: 4, flex: 1 },
  strBar:        { flex: 1, height: 4, borderRadius: 2 },
  strTxt:        { fontSize: 11, fontWeight: "700", minWidth: 56, textAlign: "right" },

  // submit
  submitBtn:     { backgroundColor: RED, borderRadius: 14, paddingVertical: 15,
                   alignItems: "center", marginBottom: 20 },
  submitTxt:     { color: "#fff", fontWeight: "800", fontSize: 16 },
});