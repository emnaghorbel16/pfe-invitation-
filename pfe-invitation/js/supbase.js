const SUPABASE_URL = "https://cfabtyugcrqdkoeeuxiw.supabase.co";

const SUPABASE_KEY = "sb_publishable_aoSKO-PAA9jQC5VWe7Fp6g_g18HCKgn";

if (window.supabase && typeof window.supabase.createClient === "function") {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
} else {
  console.error("SDK Supabase introuvable : vérifiez le chargement du script CDN.");
}
