import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import type { NextRequest } from "next/server";
import { env } from "~/env";
import { appRouter } from "~/server/api/root";
import { createTRPCContext } from "~/server/api/trpc";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a HTTP request (e.g. when you make requests from Client Components).
 */
const createContext = async (req: NextRequest) =>
  createTRPCContext({
    headers: req.headers,
  });

/**
 * Configure basic CORS headers
 * Ensure the preflight allows the headers the client sends (e.g. `Content-Type`,
 * `x-trpc-source`, etc.). Without this the browser will only perform the
 * preflight and never send the actual POST/GET.
 */
const setCorsHeaders = (res: Response) => {
  // Allow any origin (adjust for production as needed)
  res.headers.set("Access-Control-Allow-Origin", "*");
  // Allow the methods we expect
  res.headers.set("Access-Control-Allow-Methods", "OPTIONS, GET, POST");
  // Allow common headers used by tRPC + fetch
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, X-Requested-With, trpc-accept, x-trpc-source, Authorization"
  );
  // Optional: allow credentials if you use cookies/auth
  // res.headers.set("Access-Control-Allow-Credentials", "true");
  // Let caches vary by origin
  res.headers.set("Vary", "Origin");
};

const handler = async (req: NextRequest) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createContext(req),
    onError:
      env.NODE_ENV === "development"
        ? ({ path, error }) => {
            // biome-ignore lint/suspicious/noConsole: // TODO: logging
            console.error(
              `❌ tRPC failed on ${path ?? "<no-path>"}: ${error.message}`
            );
          }
        : undefined,
  });

  // Make sure we always attach CORS headers to the response
  try {
    setCorsHeaders(response);
  } catch {
    // ignore if headers are immutable in some environments
  }

  return response;
};

const OPTIONS = () => {
  const response = new Response(null, {
    status: 204,
  });
  setCorsHeaders(response);
  return response;
};

export { handler as GET, handler as POST, OPTIONS };
