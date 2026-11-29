import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AdminAccess {
  user: User | null;
  isAdmin: boolean;
  error: string | null;
}

export async function getAdminAccess(): Promise<AdminAccess> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { user: null, isAdmin: false, error: userError?.message ?? null };
  }

  const { data: role, error: roleError } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  return {
    user,
    isAdmin: role?.role === "admin",
    error: roleError?.message ?? null,
  };
}
