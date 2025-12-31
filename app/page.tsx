import { ChartRadialText } from "@/components/ui/radial-chart";
import {MetricsDisplay} from "@/components/metrics/metrics-display"
import {PiHoleChart} from "@/components/ui/pi-hole-chart"

export default function Home() {
  return (
   <div className="flex flex-col h-screen w-screen py-12 px-16 space-y-6">
    {/* Header */}
    <div className="flex flex-row space-x-4 items-center">
      <h1 className="text-4xl font-bold">Pi Monitor Dashboard</h1>
      <div className="w-8 h-8 bg-green-500 rounded-full">
      </div>
    </div>

    {/* Main Body */}
    <MetricsDisplay />
    <PiHoleChart />
   </div>
  );
}
