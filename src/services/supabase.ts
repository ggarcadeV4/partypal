import { createClient, SupabaseClient } from '@supabase/supabase-js';

// ================================================================
// 🔑 REPLACE THESE WITH YOUR REAL SUPABASE CREDENTIALS
// Get them from: https://supabase.com/dashboard → Settings → API
// ================================================================
const SUPABASE_URL = 'https://pqnnkbtzvykfqomxsagg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_1LrAbfqlBTpfIbE1GWd6YQ_9m-l1dNj';

// Lazily initialise the Supabase client so that AsyncStorage (which
// references `window`) is never imported during Expo's Node SSR pass.
let _supabase: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (_supabase) return _supabase;

  // Only require AsyncStorage at runtime (not during SSR)
  let storage: any = undefined;
  if (typeof window !== 'undefined') {
    try {
      storage =
        require('@react-native-async-storage/async-storage').default;
    } catch {
      // fallback: no persistent storage
    }
  }

  _supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      ...(storage ? { storage } : {}),
      autoRefreshToken: true,
      persistSession: typeof window !== 'undefined',
      detectSessionInUrl: false, // Important for React Native
    },
  });

  return _supabase;
}

// Keep a convenience export for call-sites that already use `supabase`
// This getter is safe because it only runs when the property is accessed.
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as any)[prop];
  },
});
