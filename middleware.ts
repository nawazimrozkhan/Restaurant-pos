import { NextResponse, type NextRequest } from "next/server";
import { createMiddlewareClient } from "@/lib/supabase/middleware";

const PROTECTED = ["/pos", "/kds", "/admin", "/orders", "/dashboard"];
// Menu admin is the one screen that isn't for every cashier — everything
// else on the floor (POS, KDS) is open to any active staff login.
const ADMIN_ONLY = ["/admin", "/dashboard"];

export async function middleware(request: NextRequest) {
  const { supabase, response } = createMiddlewareClient(request);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const needsAuth = PROTECTED.some((p) => path.startsWith(p));

  if (needsAuth && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (ADMIN_ONLY.some((p) => path.startsWith(p)) && user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    if (profile && !["owner", "admin", "manager"].includes(profile.role)) {
      const url = request.nextUrl.clone();
      url.pathname = "/pos";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ["/pos/:path*", "/kds/:path*", "/admin/:path*", "/orders/:path*", "/dashboard/:path*"],
};
