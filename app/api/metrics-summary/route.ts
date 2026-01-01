import { authenticatedRequest } from "@/app/lib/request-interceptor";
import { NextResponse } from "next/server";

const baseApiPath = process.env.PI_BASE_API_ENDPOINT;
const apiEndpoint = `${baseApiPath}stats/summary`;

export async function GET() {
  try {
    const { response, sid, refreshed } = await authenticatedRequest(apiEndpoint, {})
    if (!response.ok) {
      return Response.json({ status: "error", message: "Pi-hole response error" }, { status: response.status })
    }
    const summary = await response.json()
    if (refreshed && sid) {
      const response = NextResponse.json({ status: "success", data: summary }, { status: 200 })
      response.cookies.set({
        name: "sid",
        value: sid,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24,
        path: "/",

      })
      return response
    }

    const { total, blocked, percent_blocked } = summary.queries;


    return Response.json({
       status: "success", data: {
        totalQueries: total,
        blockedQueries: blocked,
        percentBlocked: Math.round(percent_blocked),
    } }, { status: 200 })

  } catch(error) {
    return Response.json({ status: "error", message: "Failed to fetch metrics summary" }, { status: 500 })
  }
}