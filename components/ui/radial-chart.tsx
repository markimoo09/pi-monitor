// components/charts/chart-radial-text.tsx
"use client"

import { TrendingUp } from "lucide-react"
import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

type ChartRadialTextProps = {
  value: number
  maxValue?: number
  startAngle?: number
  endAngle?: number
  label?: string
  title?: string
  description?: string
}

export function ChartRadialText({
  value,
  maxValue = 100,
  startAngle = 180,
  endAngle = -70,
  label = "Value",
  title = "Radial Chart",
  description = "",
}: ChartRadialTextProps) {
  const chartData = [
    { key: "series", value, fill: "var(--chart-2)" },
  ]

  const chartConfig = {
    value: { label },
    series: { label, color: "var(--chart-2)" },
  } satisfies ChartConfig

  return (
    <Card className="flex flex-col gap-4 py-4">
      <CardHeader className="items-center px-4 pb-0">
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto h-[180px] w-full max-h-[180px] aspect-square"
        >
          <RadialBarChart
            data={chartData}
            startAngle={startAngle}
            endAngle={endAngle}
            innerRadius={60}
            outerRadius={90}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, maxValue]}
              tick={false}
              axisLine={false}
            />
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-muted last:fill-background"
              polarRadius={[66, 54]}
            />
            <RadialBar dataKey="value" background cornerRadius={10} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {value.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          {label}
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
