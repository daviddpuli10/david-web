import { defineEventHandler, toWebRequest } from "@tanstack/react-start/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./root";

export default defineEventHandler(async (event) => {
  const request = toWebRequest(event);
  if (!request) {
    return new Response("No request", { status: 400 });
  }

  const response = await fetchRequestHandler({
    endpoint: "/trpc",
    req: request,
    router: appRouter,
    createContext() {
      return { req: request };
    },
    onError({ error, path }) {
      console.error(`tRPC error on '${path}':`, error);
    },
  });

  // Check if we need to set cookies from the response body
  // This handles the case where procedures return { headers: { "Set-Cookie": ... } }
  try {
    const clonedResponse = response.clone();
    const contentType = clonedResponse.headers.get("content-type");
    
    if (contentType?.includes("application/json")) {
      const data = await clonedResponse.json() as unknown;
      
      // Handle both single results and batch results
      const results = Array.isArray(data) ? data : [data];
      
      for (const result of results) {
        if (
          result &&
          typeof result === "object" &&
          "result" in result &&
          result.result &&
          typeof result.result === "object" &&
          "data" in result.result &&
          result.result.data &&
          typeof result.result.data === "object" &&
          "headers" in result.result.data &&
          result.result.data.headers &&
          typeof result.result.data.headers === "object" &&
          "Set-Cookie" in result.result.data.headers
        ) {
          // Create new response with the cookie header
          const newResponse = new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
          });
          
          newResponse.headers.set(
            "Set-Cookie",
            result.result.data.headers["Set-Cookie"] as string
          );
          
          return newResponse;
        }
      }
    }
  } catch (error) {
    // If parsing fails, just return the original response
    console.error("Failed to parse response for cookie setting:", error);
  }

  return response;
});
