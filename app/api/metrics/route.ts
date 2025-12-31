import si from "systeminformation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const cpuTemp = await si.cpuTemperature()
    const cpuUsage = await si.currentLoad()
    const ram = await si.mem()

    const totalRam = ram.total
    const usedRam = ram.total - ram.available

    return Response.json({ status: "success", data: {cpuTemp: cpuTemp.main, cpuUsage: cpuUsage.currentLoad, totalRam: totalRam, usedRam: usedRam}}, { status: 200 })
  }
  catch(error) {
    return Response.json({ status: "error", message: "Failed to fetch metrics" }, { status: 500 })
  }
}