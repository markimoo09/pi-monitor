import { NextResponse } from "next/server";
import { authenticatedRequest } from "@/app/lib/request-interceptor";

const baseApiPath = process.env.PI_BASE_API_ENDPOINT;
const apiEndpoint = `${baseApiPath}history`;

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type HistoryEntry = {
  timestamp: number
  total?: number
  cached?: number
  blocked?: number
  forwarded?: number
}

type HistoryBucket = {
  timestamp: number
  total: number
  cached: number
  blocked: number
  forwarded: number
}

export async function GET() {
  try {
    const { response, sid, refreshed } = await authenticatedRequest(apiEndpoint, {})

    if (!response.ok) {
      return Response.json({ status: "error", message: "Pi-hole response error" }, { status: response.status })
    }

    const queryHistory = await response.json()
    const history: HistoryEntry[] = Array.isArray(queryHistory?.history)
      ? queryHistory.history
      : []

    if (history.length === 0) {
      const payload = {
        status: "success",
        data: { interval: 3600, history: [] },
      }

      if (refreshed && sid) {
        const response = NextResponse.json(payload)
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

      return Response.json(payload)
    }

    const timestamps = history
      .map((entry) => entry.timestamp)
      .filter((timestamp): timestamp is number => Number.isFinite(timestamp))

    const maxTimestamp = Math.max(...timestamps)
    const endHour = Math.floor(maxTimestamp / 3600) * 3600
    const startHour = endHour - 23 * 3600

    const buckets = new Map<number, HistoryBucket>()

    for (let t = startHour; t <= endHour; t += 3600) {
      buckets.set(t, {
        timestamp: t,
        total: 0,
        cached: 0,
        blocked: 0,
        forwarded: 0,
      })
    }

    for (const entry of history) {
      const timestamp = entry.timestamp
      if (!Number.isFinite(timestamp)) continue

      const bucketTime = Math.floor(timestamp / 3600) * 3600
      const bucket = buckets.get(bucketTime)
      if (!bucket) continue

      bucket.total += entry.total ?? 0
      bucket.cached += entry.cached ?? 0
      bucket.blocked += entry.blocked ?? 0
      bucket.forwarded += entry.forwarded ?? 0
    }

    const payload = {
      status: "success",
      data: {
        interval: 3600,
        history: Array.from(buckets.values()),
      },
    }

    if (refreshed && sid) {
      const response = NextResponse.json(payload)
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

    return Response.json(payload)

  } catch(error) {
    return Response.json({ status: "error", message: "Failed to fetch Pi-hole metrics" }, { status: 500 })
  }
}
