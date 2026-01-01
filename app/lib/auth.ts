const password = process.env.PI_HOLE_PASSWORD!;
const baseApiPath = process.env.PI_BASE_API_ENDPOINT!;
const authEndpoint = `${baseApiPath}auth`;

  export async function loginAndGetSid(): Promise<string> {
    const res = await fetch(authEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Auth failed");
    const data = await res.json();
    return data.session.sid as string;
  }