import { prismaAdmin } from "../db";
import { transformer } from "./shared";

import { initTRPC, TRPCError } from "@trpc/server";
import { Session } from "next-auth";
import { ZodError } from "zod";

/**
 * Creates the context of a procedure from the request headers and the session.
 */
export const createTRPCContext = (
  opt: { headers: Headers; session?: Session | null },
) => {
  return {
    ...opt,
    prismaAdmin,
  };
};

/** Context of a procedure that needs a session. */
export type TRPCContextWithSession =
  & Omit<ReturnType<typeof createTRPCContext>, "session">
  & {
    session: Session;
  };

const t = initTRPC.context<typeof createTRPCContext>().create({
  // migrate to v11: transformers moved to here
  transformer,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError
          ? error.cause.flatten()
          : null,
      },
    };
  },
});

/** Creates a tRPC router. */
export const createTRPCRouter = t.router;

/** Procedure that needs no session. Any visitor can call it. */
export const publicProcedure = t.procedure;

/**
 * Procedure that needs a signed-in user. Without a session, it fails with
 * `UNAUTHORIZED`.
 */
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session || !ctx.session.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      // infers the `session` as non-nullable
      session: { ...ctx.session, user: ctx.session.user },
    },
  });
});

/** Creates a function that calls the procedures of a router on the server. */
export const createCallerFactory = t.createCallerFactory;
