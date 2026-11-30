
const SUPABASE_URL = "https://nsizlqqtufhuwnuyldny.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_fraG6qtWDduBTeed-SxBZQ_rvKCKdCH";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// Make the client available to other pages
window.supabaseClient = supabaseClient;
