import { ChartRadialText } from "@/components/ui/radial-chart";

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
    <div className="grid w-full gap-4 md:grid-cols-3 auto-rows-[minmax(250px,1fr)]">
      <ChartRadialText
        value={45}
        label="CPU °C"
        title="CPU Temperature"
        description="The temperature of the CPU"
      />

      <ChartRadialText
        value={45}
        label="CPU Usage"
        title="CPU Usage"
        description="The utilization of the CPU"
      />

      <ChartRadialText
        value={2}
        label="GB Used"
        title="RAM Usage"
        description="The total RAM usage"
      />

  
    </div>
   </div>
  );
}
