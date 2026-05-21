import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ofbmvryqbapyurbbfxri.supabase.co";

const supabaseKey = "sb_publishable_Pmf1x8EeIbZAsFbl5icXRw_xLN7GO_q";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);