"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type Profile = {
  id: string;
  name: string;
  role: "owner" | "admin" | "manager" | "cashier" | "chef" | "waiter";
  outlet_id: string;
};

export function useProfile() {
  const supabase = createClient();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("id, name, role, outlet_id")
        .eq("id", user.id)
        .single();
      setProfile(data as Profile);
      setLoading(false);
    }
    load();
  }, [supabase]);

  return { profile, loading };
}
