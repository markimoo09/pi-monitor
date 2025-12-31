import si from "systeminformation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const temp = await si.cpuTemperature()
    const usage = await si.currentLoad()
    const ram = await si.mem()
    return Response.json({ status: "success", data: {cpuTemp: temp, cpuUsage: usage, ram: ram}}, { status: 200 })
  }
  catch(error) {
    return Response.json({ status: "error", message: "Failed to fetch metrics" }, { status: 500 })
  }
}