import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid email or password format" },
        { status: 400 }
      );
    }

    const expectedEmail =
      process.env.ADMIN_EMAIL || "admin@webteamservices.example";
    const expectedPassword =
      process.env.ADMIN_PASSWORD || "ChangeMeWebTeam2026!";

    const emailMatches =
      parsed.data.email.toLowerCase() === expectedEmail.toLowerCase();

    let passwordMatches = false;
    if (expectedPassword.startsWith("$2")) {
      passwordMatches = await bcrypt.compare(
        parsed.data.password,
        expectedPassword
      );
    } else {
      passwordMatches = parsed.data.password === expectedPassword;
    }

    if (!emailMatches || !passwordMatches) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = await signAdminToken(expectedEmail);
    const res = NextResponse.json({
      ok: true,
      user: { email: expectedEmail, role: "admin" },
    });

    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      req.url.startsWith("https://");

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process login" },
      { status: 500 }
    );
  }
}
