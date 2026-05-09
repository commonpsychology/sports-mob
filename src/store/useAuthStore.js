import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

const API       = process.env.EXPO_PUBLIC_API_URL || "http://192.168.18.14:4000/api";
const TOKEN_KEY = "kn_token";
const USER_KEY  = "kn_user";

// ── SecureStore helpers (compatible with all Expo SDK versions) ──
const storage = {
  async get(key) {
    try { return await SecureStore.getItemAsync(key); }
    catch { return null; }
  },
  async set(key, value) {
    try { await SecureStore.setItemAsync(key, value); }
    catch (e) { console.error("SecureStore.set failed:", e); }
  },
  async del(key) {
    try { await SecureStore.deleteItemAsync(key); }
    catch { /* ignore */ }
  },
};

export const useAuthStore = create((set, get) => ({
  user:    null,
  token:   null,
  loading: true,

  hydrate: async () => {
    try {
      const token = await storage.get(TOKEN_KEY);
      const raw   = await storage.get(USER_KEY);
      if (token && raw) {
        set({ user: JSON.parse(raw), token, loading: false });
      } else {
        set({ loading: false });
      }
    } catch {
      set({ loading: false });
    }
  },

  _save: async (token, user) => {
    await storage.set(TOKEN_KEY, token);
    await storage.set(USER_KEY, JSON.stringify(user));
    set({ token, user });
  },

  _clear: async () => {
    await storage.del(TOKEN_KEY);
    await storage.del(USER_KEY);
    set({ token: null, user: null });
  },

  register: async (formData) => {
    const res  = await fetch(`${API}/auth/register`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(formData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  login: async ({ email, password }) => {
    const res  = await fetch(`${API}/auth/login`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    // { pendingToken, message }
    return data;
  },

  verifyLoginOTP: async (otp, pendingToken) => {
    console.log("📤 verifyLoginOTP →", { otp, pendingToken: pendingToken?.slice(0, 20) + "..." });

    if (!otp || !pendingToken) {
      throw new Error("OTP वा session token छैन।");
    }

    const res = await fetch(`${API}/auth/verify-login-otp`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({
        otp:          otp.toString().trim(),
        pendingToken: pendingToken.trim(),
      }),
    });

    const data = await res.json();
    console.log("📥 verify response →", res.status, data);

    if (!res.ok) throw new Error(data.message);

    await get()._save(data.token, data.user);
    return data;
  },

  forgotPassword: async (email) => {
    const res  = await fetch(`${API}/auth/forgot-password`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  verifyResetOTP: async (email, otp) => {
    const res  = await fetch(`${API}/auth/verify-reset-otp`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ email, otp }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  resetPassword: async (resetToken, newPassword) => {
    const res  = await fetch(`${API}/auth/reset-password`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ resetToken, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  logout: async () => { await get()._clear(); },
}));