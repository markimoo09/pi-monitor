import { cookies } from "next/headers";
import { loginAndGetSid } from "./auth";

type RequestResponse = {
  response: Response;
  sid: string;
  refreshed: boolean;
}

export async function authenticatedRequest(path: string, init: RequestInit) {
  const cookiesStore = cookies()
  let sid = (await cookiesStore).get("sid")?.value;

  const authenticatedFetch = (sidValue?: string) =>
    fetch(path, {
      ...init,
      headers: {
        ...(init.headers ?? {}),
        ...(sidValue ? { "X-FTL-SID": sidValue } : {}),
      },
      cache: "no-store",
    });

  let response = await authenticatedFetch(sid);

  if(response.status == 401) {
    sid = await loginAndGetSid();
    response = await authenticatedFetch(sid);
    return {response, sid, refreshed: true};
  }
  return {response, sid, refreshed: false};
}
