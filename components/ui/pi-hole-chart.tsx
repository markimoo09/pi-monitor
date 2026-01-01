"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartLegend,
  type ChartConfig,
} from "@/components/ui/chart"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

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
    hour12: false,
  })

export function PiHoleChart({ data }: PiHoleChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>DNS Query Statistics</CardTitle>
        <CardDescription>This chart shows the DNS query statistics for the last 24 hours.</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="min-h-[200px] w-full max-h-[60vh] h-[320px] aspect-auto"
        >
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
            <ChartTooltip />
            <ChartLegend />
            <Bar
              dataKey="cached"
              fill="var(--color-cached)"
              radius={0}
              stackId="queries"
            />
            <Bar
              dataKey="blocked"
              fill="var(--color-blocked)"
              radius={0}
              stackId="queries"
            />
            <Bar
              dataKey="forwarded"
              fill="var(--color-forwarded)"
              radius={0}
              stackId="queries"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
   
    </Card>

  )
}
