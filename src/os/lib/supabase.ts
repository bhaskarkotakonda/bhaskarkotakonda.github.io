import { createClient } from "@supabase/supabase-js";

// Connection values injected from Vercel/Process env
// Fall back to a placeholder host when env is absent (e.g. the static
// GitHub Pages build) so importing this module never crashes the build.
// Queries against the placeholder simply fail and pages render empty.
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

// Standard unprivileged client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client strictly for Secure API Routes (Cron, Webhooks, Protected SSR endpoints)
// Bypasses Row Level Security (RLS). Never expose this client to the browser window.
export const getSupabaseAdmin = () => {
  const serviceKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    console.warn("⚠️ Missing SUPABASE_SERVICE_ROLE_KEY. Database admin rights will fail.");
    return createClient(supabaseUrl, supabaseAnonKey);
  }
  return createClient(supabaseUrl, serviceKey);
};
