import {
    defaultShouldDehydrateQuery,
    QueryClient,
} from "@tanstack/react-query";
import { type inferRouterInputs, type inferRouterOutputs } from "@trpc/server";
import superjson, { deserialize, serialize } from "superjson";

import { env } from "@/env.mjs";
import { type AppRouter } from "@/server/api/root";

/** Serializer of the tRPC data. It keeps types such as `Date`. */
export const transformer = superjson;

function getBaseUrl() {
  if (typeof window !== "undefined") return "";
  if (env.VERCEL_URL) return `${env.VERCEL_URL}`;
  return env.BASE_URL;
}

/**
 * Returns the URL of the tRPC endpoint. In the browser, the URL is relative.
 */
export function getTrpcUrl() {
  return getBaseUrl() + "/api/trpc";
}

// for react server components
/**
 * Creates a query client with a stale time of 30 seconds. It also passes
 * pending queries from the server to the browser.
 */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * 1000,
      },
      dehydrate: {
        serializeData: serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: {
        deserializeData: deserialize,
      },
    },
  });
}

/** Input types of all procedures, by router and procedure name. */
export type RouterInputs = inferRouterInputs<AppRouter>;
/** Output types of all procedures, by router and procedure name. */
export type RouterOutputs = inferRouterOutputs<AppRouter>;
