"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart"

type PiHoleHistoryEntry = {
  timestamp: number
  cached?: number
  blocked?: number
  forwarded?: number
  total?: number
}

const chartConfig = {
  cached: {
    label: "Cached",
    color: "var(--chart-1)",
  },
  blocked: {
    label: "Blocked",
    color: "var(--chart-2)",
  },
  forwarded: {
    label: "Forwarded",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

type PiHoleChartProps = {
  data: PiHoleHistoryEntry[]
}

const formatHour = (timestamp: number) =>
  new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })

export function PiHoleChart({ data }: PiHoleChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) =>
            typeof value === "number" ? formatHour(value) : value
          }
        />

        <Bar
          dataKey="cached"
          fill="var(--color-cached)"
          radius={4}
          stackId="queries"
        />
        <Bar
          dataKey="blocked"
          fill="var(--color-blocked)"
          radius={4}
          stackId="queries"
        />
        <Bar
          dataKey="forwarded"
          fill="var(--color-forwarded)"
          radius={4}
          stackId="queries"
        />
      </BarChart>
    </ChartContainer>
  )
}
