import { MetricsDisplay } from "@/components/metrics/metrics-display"
import { PiHoleMetricsDisplay } from "@/components/metrics/pihole-metrics-display"
import { MetricsSummary } from "@/components/metrics/metrics-summary"

export default function Home() {
  return (
   <div className="mx-auto flex h-screen w-full max-w-screen-2xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 xl:px-12 2xl:px-16">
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
