"use client"

import { useEffect, useState } from "react"
import { PiHoleChart } from "@/components/ui/pi-hole-chart"

type HistoryEntry = {
  timestamp: number
  total: number
  cached: number
  blocked: number
  forwarded: number
}

type PiHoleMetricsResponse = {
  status: "success" | "error"
  data?: {
    interval: number
    history: HistoryEntry[]
  }
}

export function PiHoleMetricsDisplay() {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    const loadMetrics = async () => {
      try {
        const res = await fetch("/api/pihole-metrics", { cache: "no-store" })
        if (!res.ok) throw new Error("Pi-hole metrics fetch failed")

        const payload: PiHoleMetricsResponse = await res.json()
        if (payload.status !== "success") {
          throw new Error("Pi-hole metrics response error")
        }

        const nextHistory = payload.data?.history ?? []
        if (active) setHistory(nextHistory)
      } catch (err) {
        if (active) setError("Failed to load Pi-hole metrics")
      }
    }

    loadMetrics()
    const id = setInterval(loadMetrics, 2000)
    return () => {
      active = false
      clearInterval(id)
    }
  }, [])

  if (error) return <div>Error: {error}</div>
  if (!history.length) return <div>Loading Pi-hole metrics...</div>

  return <PiHoleChart data={history} />
}
