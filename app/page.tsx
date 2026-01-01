import { MetricsDisplay } from "@/components/metrics/metrics-display"
import { PiHoleMetricsDisplay } from "@/components/metrics/pihole-metrics-display"
import { MetricsSummary } from "@/components/metrics/metrics-summary"

export default function Home() {
  return (
   <div className="flex flex-col h-screen py-12 px-16 lg:px-40 gap-6">
    {/* Header */}
    <div className="flex flex-row space-x-4 items-center">
      <h1 className="text-4xl font-bold">Pi Monitor Dashboard</h1>
      <div className="w-8 h-8 bg-green-500 rounded-full">
      </div>
    </div>

    {/* Main Body */}
    <MetricsDisplay />
    <MetricsSummary />
    <PiHoleMetricsDisplay />
   </div>
  );
}
