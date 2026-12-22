import { createTRPCReact } from "@trpc/react-query";

import type { AppRouter } from "../api/root";

/** tRPC hooks for client components. */
export const trpc = createTRPCReact<AppRouter>();
