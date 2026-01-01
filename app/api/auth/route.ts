import { NextResponse } from "next/server";

const password = process.env.PI_HOLE_PASSWORD;
const baseApiPath = process.env.PI_BASE_API_ENDPOINT;
const authEndpoint = `${baseApiPath}auth`;

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const res = await fetch(authEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password: password }),
    });
  
    if (!res.ok) {
      return NextResponse.json({ status: "error", message: "Invalid password" }, { status: 401 });
    }
  
    const data = await res.json();
    const sid = data.session.sid;
    const response = NextResponse.json({ status: "success", data: { sid: sid } }, { status: 200 });

    response.cookies.set({
      name: "sid",
      value: sid,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
    
    return response;

   
  } catch(error) {
    return NextResponse.json({ status: "error", message: "Failed to authenticate" }, { status: 500 });
  }
}