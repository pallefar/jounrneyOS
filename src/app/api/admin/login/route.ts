import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const password = String(form.get("password") || "");
  const url = new URL("/admin", req.url);
  const res = NextResponse.redirect(url, 303);
  if (password && password === process.env.ADMIN_PASSWORD) {
    res.cookies.set("admin_key", password, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/"
    });
  }
  return res;
}
