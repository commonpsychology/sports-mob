import { useState, useEffect, useRef } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform,
} from "react-native";
import { DARK_BLUE, RED, MUTED, LIGHT } from "../token";
import { useAuthStore } from "../store/useAuthStore";

const OTP_LEN        = 6;
const RESEND_SECONDS = 60;
const API            = process.env.EXPO_PUBLIC_API_URL || "http://localhost:4000/api";

export default function VerifyOtpPage({ onNavigate, params = {} }) {
  const { pendingToken, email, purpose = "login" } = params;

  const verifyLoginOTP = useAuthStore((s) => s.verifyLoginOTP);

  const [otp,       setOtp]       = useState(["", "", "", "", "", ""]);
  const [loading,   setLoading]   = useState(false);
  const [resending, setResending] = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState("");
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef([]);
  const timerRef  = useRef(null);

  useEffect(() => {
    startCountdown();
    return () => clearInterval(timerRef.current);
  }, []);

  function startCountdown() {
    setCountdown(RESEND_SECONDS);
    setCanResend(false);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) { clearInterval(timerRef.current); setCanResend(true); return 0; }
        return prev - 1;
      });
    }, 1000);
  }

  const handleDigit = (text, index) => {
    const digit   = text.replace(/[^0-9]/g, "").slice(-1);
    const newOtp  = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    setError("");
    if (digit && index < OTP_LEN - 1) inputRefs.current[index + 1]?.focus();
    if (digit && index === OTP_LEN - 1) {
      const full = newOtp.join("");
      if (full.length === OTP_LEN) submitOtp(full);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleChange = (text, index) => {
    if (text.length === OTP_LEN) {
      const digits = text.replace(/[^0-9]/g, "").slice(0, OTP_LEN).split("");
      setOtp(digits);
      inputRefs.current[OTP_LEN - 1]?.focus();
      submitOtp(digits.join(""));
    } else {
      handleDigit(text, index);
    }
  };

  const submitOtp = async (otpString) => {
    if (!pendingToken) {
      setError("Session म्याद सकियो। पुनः लगइन गर्नुहोस्।"); return;
    }
    setLoading(true); setError("");
    try {
      // Always login OTP now — registration no longer uses OTP
      await verifyLoginOTP(otpString, pendingToken);
      setSuccess("लगइन सफल! स्वागत छ! 🎉");
      setTimeout(() => onNavigate("home"), 900);
    } catch (err) {
      setError(err.message);
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPress = () => {
    const str = otp.join("");
    if (str.length !== OTP_LEN) { setError("६ अंकको OTP राख्नुहोस्।"); return; }
    submitOtp(str);
  };

  const handleResend = async () => {
    if (!canResend || !email) return;
    setResending(true); setError("");
    try {
      const res  = await fetch(`${API}/auth/resend-otp`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email, pendingToken, purpose }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setSuccess("नयाँ OTP पठाइयो!");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      startCountdown();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  const maskedEmail = email
    ? email.replace(/(.{2})(.*)(@.*)/, (_, a, b, c) => a + "*".repeat(b.length) + c)
    : "";

  const otpFilled = otp.join("").length === OTP_LEN;

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>

      <View style={s.topBar}>
        {/* Back to login since OTP only happens after login now */}
        <TouchableOpacity onPress={() => onNavigate("login")}>
          <Text style={s.backTxt}>← फिर्ता जानुहोस्</Text>
        </TouchableOpacity>
      </View>

      <View style={s.body}>
        <View style={s.iconCircle}>
          <Text style={s.iconEmoji}>📨</Text>
        </View>

        <Text style={s.title}>इमेल प्रमाणीकरण</Text>
        <Text style={s.sub}>
          हामीले <Text style={s.emailHighlight}>{maskedEmail}</Text> मा{"\n"}
          ६-अंकको OTP कोड पठाएका छौं।
        </Text>

        {/* 6 OTP boxes */}
        <View style={s.otpRow}>
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(r) => (inputRefs.current[i] = r)}
              style={[s.otpBox, digit && s.otpBoxFilled, error && s.otpBoxError]}
              value={digit}
              onChangeText={(text) => handleChange(text, i)}
              onKeyPress={(e) => handleKeyPress(e, i)}
              keyboardType="number-pad"
              maxLength={OTP_LEN}
              selectTextOnFocus
              textAlign="center"
              caretHidden
            />
          ))}
        </View>

        {error   ? <Text style={s.errorTxt}>⚠️ {error}</Text>   : null}
        {success ? <Text style={s.successTxt}>✅ {success}</Text> : null}

        <TouchableOpacity
          style={[s.verifyBtn, (!otpFilled || loading) && s.verifyBtnDisabled]}
          onPress={handleVerifyPress}
          disabled={!otpFilled || loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={s.verifyTxt}>✅ प्रमाणीकरण गर्नुहोस्</Text>}
        </TouchableOpacity>

        <View style={s.resendRow}>
          {canResend ? (
            <TouchableOpacity onPress={handleResend} disabled={resending}>
              {resending
                ? <ActivityIndicator color={DARK_BLUE} size="small" />
                : <Text style={s.resendActive}>OTP पुनः पठाउनुहोस् 🔄</Text>}
            </TouchableOpacity>
          ) : (
            <Text style={s.resendCooldown}>
              पुनः पठाउन: <Text style={{ fontWeight: "800" }}>{countdown}s</Text>
            </Text>
          )}
        </View>

        <View style={s.helpBox}>
          <Text style={s.helpTitle}>📌 निर्देशन:</Text>
          <Text style={s.helpText}>• इमेल inbox जाँच गर्नुहोस्</Text>
          <Text style={s.helpText}>• Spam / Junk folder पनि हेर्नुहोस्</Text>
          <Text style={s.helpText}>• कोड १० मिनेटमा म्याद सकिन्छ</Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root:              { flex: 1, backgroundColor: DARK_BLUE },
  topBar:            { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 12 },
  backTxt:           { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  body:              { flex: 1, backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 28, alignItems: "center" },
  iconCircle:        { width: 80, height: 80, borderRadius: 40, backgroundColor: "#EFF6FF", alignItems: "center", justifyContent: "center", marginBottom: 20, marginTop: 8 },
  iconEmoji:         { fontSize: 40 },
  title:             { fontSize: 24, fontWeight: "800", color: DARK_BLUE, marginBottom: 10, textAlign: "center" },
  sub:               { fontSize: 14, color: MUTED, textAlign: "center", lineHeight: 22, marginBottom: 32 },
  emailHighlight:    { color: DARK_BLUE, fontWeight: "700" },
  otpRow:            { flexDirection: "row", gap: 10, marginBottom: 20 },
  otpBox:            { width: 46, height: 56, borderRadius: 12, borderWidth: 2, borderColor: "#E5E7EB", backgroundColor: LIGHT, fontSize: 24, fontWeight: "800", color: DARK_BLUE, textAlign: "center" },
  otpBoxFilled:      { borderColor: DARK_BLUE, backgroundColor: "#EFF6FF" },
  otpBoxError:       { borderColor: RED, backgroundColor: "#FFF0EE" },
  errorTxt:          { color: RED, fontSize: 13, marginBottom: 12, textAlign: "center" },
  successTxt:        { color: "#16A34A", fontSize: 13, marginBottom: 12, textAlign: "center", fontWeight: "700" },
  verifyBtn:         { width: "100%", backgroundColor: RED, borderRadius: 14, paddingVertical: 15, alignItems: "center", marginBottom: 16 },
  verifyBtnDisabled: { opacity: 0.45 },
  verifyTxt:         { color: "#fff", fontWeight: "800", fontSize: 16 },
  resendRow:         { marginBottom: 24, height: 28, justifyContent: "center" },
  resendActive:      { color: DARK_BLUE, fontSize: 14, fontWeight: "700", textDecorationLine: "underline" },
  resendCooldown:    { color: MUTED, fontSize: 13 },
  helpBox:           { width: "100%", backgroundColor: "#FFFBF0", borderLeftWidth: 4, borderLeftColor: "#F59E0B", borderRadius: 8, padding: 16 },
  helpTitle:         { fontSize: 13, fontWeight: "700", color: "#92400E", marginBottom: 6 },
  helpText:          { fontSize: 12, color: "#78350F", lineHeight: 20 },
});