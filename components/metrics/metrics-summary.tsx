"use client"

import { useEffect, useState } from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Summary = {
  totalQueries: number
  blockedQueries: number
  percentBlocked: number
}

export function MetricsSummary() {
  const [summary, setSummary] = useState<Summary | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    
    const loadSummary = async() => {
      try {
        const res = await fetch("/api/metrics-summary")
        if (!res.ok) throw new Error("Metrics summary fetch failed")
        
        const summaryData = await res.json()
        if(active) {
          setSummary(summaryData.data)
        }
      }
      catch(error) {
        if(active) {
          setError("Failed to load metrics summary")
        }
      }
    }

    loadSummary()
    const id = setInterval(loadSummary, 2000)
    return() => {
      active = false
      clearInterval(id)
    }
  }, [])

  if (!summary) return <div>Loading metrics summary...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div className="flex flex-row space-x-4 ">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Total Queries</CardTitle>
          <CardDescription>The total number of queries</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">
            {summary.totalQueries.toLocaleString()}
          </p>
        </CardContent>
      </Card>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Blocked Queries</CardTitle>
          <CardDescription>The number of blocked queries</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">
            {summary.blockedQueries.toLocaleString()}
          </p>
        </CardContent>
      </Card>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Percent Blocked</CardTitle>
          <CardDescription>The percentage of blocked queries</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">
            {summary.percentBlocked.toFixed(1)}
            <span className="text-muted-foreground text-base font-medium">
              %
            </span>
          </p>
        </CardContent>
      </Card>
    </div>

  )
}
