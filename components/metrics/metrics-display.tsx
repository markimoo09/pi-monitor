"use client"

import { useEffect, useState } from "react"
import { ChartRadialText } from "@/components/ui/radial-chart"

type Metrics = {
  cpuTemp: number
  cpuUsage: number
  totalRam: number
  usedRam: number
}

export function MetricsDisplay() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    
    const loadMetrics = async() => {
      try {
        const res = await fetch("/api/metrics")
        if (!res.ok) throw new Error("Metric Fetching Failed")
        
        const metricData = await res.json()
        if(active) {
          const formattedData = {
            cpuTemp: Math.round(metricData.data.cpuTemp),
            cpuUsage: Math.round(metricData.data.cpuUsage),
            totalRam: Math.round(metricData.data.totalRam / 1024 / 1024),
            usedRam: Math.round(metricData.data.usedRam / 1024 / 1024),
          }
          setMetrics(formattedData)
        }
      }
      catch(error) {
        if(active) {
          setError("Failed to load metrics")
        }
      }
    }

    loadMetrics()
    const id = setInterval(loadMetrics, 2000)
    return() => {
      active = false
      clearInterval(id)
    }
  }, [])

  if (!metrics) return <div>Loading metrics...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div className="grid w-full gap-4 md:grid-cols-3 auto-rows-[minmax(250px,1fr)]">
      <ChartRadialText
        value={metrics.cpuTemp}
        label="CPU °C"
        title="CPU Temperature"
        description="The temperature of the CPU"
      />

      <ChartRadialText
        value={metrics.cpuUsage}
        label="CPU Usage"
        title="CPU Usage"
        description="The utilization of the CPU"
      />

      <ChartRadialText
        value={metrics.usedRam}
        maxValue={metrics.totalRam}
        label="GB Used"
        title="RAM Usage"
        description="The total RAM usage"
      />


  </div>
  )
}