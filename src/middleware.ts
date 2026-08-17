import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Captures ?ref=CODE on any page and stores it for 30 days,
// so attribution survives navigation all the way to checkout.
export function middleware(req: NextRequest) {
  const ref = req.nextUrl.searchParams.get("ref");
  const res = NextResponse.next();
  if (ref) {
    res.cookies.set("jref", ref.slice(0, 24), {
      maxAge: 60 * 60 * 24 * 30,
      path: "/"
    });
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"]
};
