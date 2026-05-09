import { createClient } from "@supabase/supabase-js";

// ✅ Expo uses process.env with EXPO_PUBLIC_ prefix
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL) {
  throw new Error("EXPO_PUBLIC_SUPABASE_URL missing from .env");
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);