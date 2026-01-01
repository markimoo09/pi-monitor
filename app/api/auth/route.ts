const password = process.env.PI_HOLE_PASSWORD;
const baseApiPath = process.env.PI_BASE_API_ENDPOINT;
const authEndpoint = `${baseApiPath}auth`;

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const res = await fetch(authEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password: password }),
    });
  
    if (!res.ok) {
      return Response.json({ status: "error", message: "Invalid password" }, { status: 401 });
    }
  
    const data = await res.json();
    const sid = data.session.sid;
    return Response.json({ status: "success", data: { sid: sid } }, { status: 200 });
   
  } catch(error) {
    return Response.json({ status: "error", message: "Failed to authenticate" }, { status: 500 });
  }
}