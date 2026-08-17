import { createClient } from "@supabase/supabase-js";

// Server-only client using the service role key. Never import this
// in a client component.
export function db() {
  return createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_SERVICE_ROLE_KEY as string,
    { auth: { persistSession: false } }
  );
}
