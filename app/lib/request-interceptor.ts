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

  const authenticatedFetch = async(sidValue?: string): Promise<RequestResponse> => {
    fetch(path, {
      ...init,
      headers: {
        ...(init.headers ?? {}),
        ...(sidValue ? { "X-FTL-SID": sidValue } : {}),
      },
      cache: "no-store",
    });

    let response: RequestResponse = await authenticatedFetch(sidValue);

    if(response.response.status == 401) {
      sid = await loginAndGetSid();
      const refreshedResponse = await authenticatedFetch(sid);
      return {response: refreshedResponse.response, sid: refreshedResponse.sid, refreshed: true};
    }
    return response;
  }
}
