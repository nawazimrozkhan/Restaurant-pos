"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useProfile } from "@/lib/hooks/useProfile";

const NAV = [
  { href: "/dashboard", label: "Reports", roles: ["owner", "admin", "manager"] },
  { href: "/pos", label: "Billing", roles: null },
  { href: "/kds", label: "Kitchen", roles: null },
  { href: "/admin/menu", label: "Menu", roles: ["owner", "admin", "manager"] },
  { href: "/admin/bills", label: "Bills", roles: ["owner", "admin", "manager"] },
];

// Wraps every real screen (POS, KDS, menu admin, dashboard) with one
// consistent sidebar so staff never have to type a URL to get somewhere —
// this is what "everything in one place" means in practice.
export function AppShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const { profile } = useProfile();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  const visibleNav = NAV.filter(
    (item) => !item.roles || (profile && item.roles.includes(profile.role))
  );

  return (
    <div className="min-h-screen bg-stone flex">
      <aside className="w-56 bg-ink text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10">
          <p className="font-display text-lg leading-tight">Poorna Curry</p>
          <p className="text-xs text-white/40">Point &amp; Restaurant</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {visibleNav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 rounded-ticket text-sm transition-colors ${
                  active
                    ? "bg-marigold text-white"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <p className="text-xs text-white/50 px-3 mb-1">
            {profile?.name ?? "…"}
          </p>
          <p className="text-[11px] text-white/30 px-3 mb-3 capitalize">
            {profile?.role ?? ""}
          </p>
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 rounded-ticket text-sm text-white/60 hover:bg-white/5 hover:text-white"
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-x-auto">
        <h1 className="font-display text-xl text-ink mb-6">{title}</h1>
        {children}
      </main>
    </div>
  );
}
